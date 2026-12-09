"""不服来 Say · Say It Back personal trial. Run: python3 local_service.py [--lan]."""
import argparse
import json
import os
import re
import secrets
import threading
import time
from functools import partial
from http.cookies import SimpleCookie
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlsplit
import scene_engine
from local_config import read_api_key

ROOT = Path(__file__).resolve().parent
PAIR = os.environ.get('SAYIT_PAIR') or secrets.token_urlsafe(24)
JOBS = {}
LOCK = threading.Lock()


def valid_url(value):
    match = re.search(r'https://[^\s<>]+', value)
    if not match:
        raise ValueError('请粘贴完整的小红书 HTTPS 分享链接')
    url = match.group().rstrip('。，！）,')
    parsed = urlsplit(url)
    if parsed.hostname not in {'www.xiaohongshu.com', 'xiaohongshu.com', 'xhslink.com', 'www.xhslink.com'} or parsed.port not in (None, 443) or parsed.username:
        raise ValueError('只支持小红书笔记或分享短链接')
    return url


def collect(job, url):
    from playwright.sync_api import sync_playwright
    context = None
    try:
        with sync_playwright() as pw:
            profile = ROOT / '.local' / 'chrome-profile'
            profile.mkdir(parents=True, exist_ok=True)
            context = pw.chromium.launch_persistent_context(str(profile), channel='chrome', headless=False, viewport={'width': 1280, 'height': 900})
            # The collector only visits the selected platform; never follow outside redirects.
            def route_request(route):
                request = route.request
                host = urlsplit(request.url).hostname or ''
                allowed = host == 'xiaohongshu.com' or host.endswith('.xiaohongshu.com') or host == 'xhslink.com' or host.endswith('.xhslink.com')
                if request.is_navigation_request() and request.frame == page.main_frame and not allowed:
                    return route.abort()
                route.continue_()
            page = context.pages[0] if context.pages else context.new_page()
            page.route('**/*', route_request)
            job.update(status='loading', message='正在电脑 Chrome 中打开帖子…')
            page.goto(url, wait_until='domcontentloaded', timeout=60000)
            deadline = time.monotonic() + 240
            seen = {}
            idle = 0
            while time.monotonic() < deadline:
                if page.is_closed():
                    raise ValueError('浏览器已关闭，请重新读取')
                login = page.locator('.login-container, .login-modal, [class*="login-modal"]').filter(visible=True).count() > 0
                blocked = page.get_by_text(re.compile('安全验证|访问频繁|验证码')).filter(visible=True).count() > 0
                if login or blocked:
                    job.update(status='waiting_login', message='请在电脑弹出的 Chrome 中完成扫码登录或页面验证，完成后会继续读取')
                    page.wait_for_timeout(2000)
                    continue
                job.update(status='reading', message=f'已读取 {len(seen)} 条评论，继续加载…')
                data = page.evaluate('''() => {
                  const text = s => document.querySelector(s)?.innerText?.trim() || '';
                  const comments = [...document.querySelectorAll('.comment-item')].map(el => {
                    const own = el.querySelector('.content, .note-text');
                    return {text: own?.innerText?.trim() || '', likes: el.querySelector('.like .count')?.innerText || ''};
                  }).filter(x => x.text);
                  return {title: text('#detail-title, .note-detail-mask .title'), body: text('#detail-desc, .note-detail-mask .desc'), comments};
                }''')
                before = len(seen)
                for comment in data['comments']:
                    # Don't export usernames, profile links, avatars or session data.
                    clean = re.sub(r'回复\s*[^:：\n]{1,40}[:：]', '', comment['text']).strip()
                    if clean and clean not in seen and len(seen) < 60:
                        seen[clean] = {'text': clean[:2000], 'likes': comment['likes'][:20]}
                job.update(title=data['title'], body=data['body'][:10000], comments=list(seen.values()), count=len(seen))
                idle = idle + 1 if before == len(seen) else 0
                if len(seen) >= 60 or idle >= 8:
                    break
                # Expand at most one visible reply group per cycle; stop at 60 comments.
                more = page.locator('.show-more').filter(visible=True)
                if more.count():
                    more.first.click(timeout=3000)
                page.evaluate('''() => {
                    const el = document.querySelector('.comments-container');
                    let node = el;
                    while (node && node !== document.body) {
                      if(node.scrollHeight > node.clientHeight + 10 && /auto|scroll/.test(getComputedStyle(node).overflowY)) {
                        node.scrollTop += node.clientHeight * .8; return;
                      }
                      node = node.parentElement;
                    }
                    window.scrollBy(0, 600);
                }''')
                page.wait_for_timeout(1800)
            if not seen:
                raise ValueError('未读到评论。请确认电脑上的帖子可打开、已登录且评论区可见，再重试。')
            job.update(status='done', message=f'读取完成：{len(seen)} 条评论（当前加载的样本，并非全部评论）')
            context.close()
    except Exception as exc:
        job.update(status='error', message=str(exc) if isinstance(exc, ValueError) else '读取中断，请检查电脑 Chrome 的登录状态后重试。')
        if context:
            try:
                context.close()
            except Exception:
                pass


class Handler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

    def log_message(self, *args):
        pass

    def paired(self):
        # Local computer requests need no manual pairing link. Keep LAN devices paired.
        host = urlsplit('http://' + self.headers.get('Host', '')).hostname
        if self.client_address[0] in ('127.0.0.1', '::1') and host in ('127.0.0.1', 'localhost', '::1'):
            return True
        cookies = SimpleCookie(self.headers.get('Cookie', ''))
        return 'sayit_pair' in cookies and secrets.compare_digest(cookies['sayit_pair'].value, PAIR)

    def reply(self, data, status=200):
        payload = json.dumps(data, ensure_ascii=False).encode()
        self.send_response(status)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Cache-Control', 'no-store')
        self.send_header('Content-Length', str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)

    def do_GET(self):
        path = urlsplit(self.path)
        if path.path == '/api/health':
            scene_engine.API_KEY = read_api_key()
            return self.reply({'local': True, 'paired': self.paired(), 'ai_ready': bool(scene_engine.API_KEY)})
        if path.path.startswith('/api/jobs/'):
            if not self.paired():
                return self.reply({'message': '请从电脑提供的配对链接打开'}, 403)
            with LOCK:
                return self.reply(JOBS.get(path.path.rsplit('/', 1)[-1], {'status': 'error', 'message': '任务已过期，请重试'}).copy())
        pairing = parse_qs(path.query).get('pair', [''])[0]
        if pairing and secrets.compare_digest(pairing, PAIR):
            self.send_response(303)
            self.send_header('Set-Cookie', f'sayit_pair={PAIR}; HttpOnly; SameSite=Strict; Path=/')
            self.send_header('Location', '/')
            self.end_headers()
            return
        return super().do_GET()

    def do_POST(self):
        origin = self.headers.get('Origin')
        if not self.paired() or (origin and origin != 'http://' + self.headers.get('Host', '')):
            return self.reply({'message': '请从配对链接打开此页面'}, 403)
        if self.path in ('/api/model', '/api/scenes', '/api/reply', '/api/coach', '/api/phrase'):
            try:
                limit = 36_000_000 if self.path == '/api/scenes' else 12000
                length = int(self.headers.get('Content-Length', 0))
                if not 0 < length <= limit:
                    raise ValueError('内容过大，请减少图片数量后重试')
                payload = json.loads(self.rfile.read(length))
                if not isinstance(payload, dict):
                    raise ValueError('请求格式不正确')
                if self.path == '/api/model':
                    # Only the local computer can change credentials. Never return the key.
                    if self.client_address[0] not in ('127.0.0.1', '::1'):
                        raise ValueError('请在电脑本机设置密钥')
                    key = str(payload.get('key', '')).strip() or read_api_key()
                    if not key or len(key) > 500 or '\n' in key:
                        raise ValueError('请填写 API Key，或先在本机 .env 中填写 DEEPSEEK_API_KEY 后再连接')
                    previous = scene_engine.API_KEY
                    scene_engine.API_KEY = key
                    try:
                        scene_engine.complete('Return JSON only.', 'Return {"ok":true}')
                    except Exception:
                        scene_engine.API_KEY = previous
                        raise
                    return self.reply({'ready': True})
                if self.path == '/api/phrase':
                    result = scene_engine.suggest_phrase(payload)
                elif self.path == '/api/coach':
                    result = scene_engine.ask_coach(payload)
                else:
                    result = scene_engine.new_scene(payload) if self.path == '/api/scenes' else scene_engine.reply_scene(payload)
                return self.reply(result)
            except ValueError as exc:
                return self.reply({'message': str(exc)}, 400)
            except Exception:
                return self.reply({'message': '生成遇到问题，请稍后重试'}, 502)
        if self.path != '/api/jobs':
            return self.reply({'message': '不存在的接口'}, 404)
        try:
            length = int(self.headers.get('Content-Length', 0))
            if not 0 < length <= 10000:
                raise ValueError('输入过长或为空')
            url = valid_url(json.loads(self.rfile.read(length)).get('url', ''))
            with LOCK:
                if any(j['status'] not in ('done', 'error') for j in JOBS.values()):
                    return self.reply({'message': '已有读取任务，请等待它完成'}, 409)
                JOBS.clear()
                key = secrets.token_urlsafe(16)
                job = {'status': 'queued', 'message': '正在启动浏览器…', 'comments': [], 'count': 0}
                JOBS[key] = job
            threading.Thread(target=collect, args=(job, url), daemon=True).start()
            self.reply({'id': key}, 202)
        except (ValueError, TypeError):
            self.reply({'message': '请粘贴有效的小红书 HTTPS 链接'}, 400)


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--lan', action='store_true', help='Allow paired devices on the same Wi-Fi')
    parser.add_argument('--port', type=int, default=4173, help='Local preview port')
    args = parser.parse_args()
    server = ThreadingHTTPServer(('0.0.0.0' if args.lan else '127.0.0.1', args.port), partial(Handler, directory=str(ROOT / 'dist')))
    print(f'电脑试用入口：http://127.0.0.1:{args.port}/?pair={PAIR}', flush=True)
    print('手机同 Wi-Fi：将上面地址的 127.0.0.1 换成本机局域网 IP；请勿公开配对链接。', flush=True)
    server.serve_forever()
