# 不服来 Say · Say It Back

从模拟社交媒体帖子出发，用英语表达观点的手机端网页原型。

## 功能

- 双列瀑布流发现页：粉圈、游戏、综艺争议话题
- 根据帖子生成英语评论区，支持点赞和楼层回复
- 私人英语 Coach：表达分析、改写、独立问答
- 新表达提示，手动插入草稿；浏览器语音听写
- 导入文字、链接或截图（粘贴、拖入、上传）

## 本机启动

需要 Python 3.10+。

```sh
python3 -m pip install -r requirements-local.txt
cp .env.example .env
# 在本机编辑 .env，填写模型 API Key，不要提交或分享密钥。
python3 local_service.py --port 4174
```

打开 http://127.0.0.1:4174/ 。链接采集依赖额外的浏览器环境，详见 [试用说明](TRY_IT.md)。

## 隐私与边界

模型由 DeepSeek 提供，输入的帖子、截图和发言会发送给该服务并产生调用费用。
帖子和评论为模拟练习，不会发布到原平台，也不代表真实用户或已核实事实。
照片为练习角色示意头像，来源见 `dist/assets/avatars/SOURCES.md`。

`.env`、`.local/`、缓存和打包文件已由 `.gitignore` 排除。不要将密钥放进前端代码。
当前 AI 服务在本机 Python 进程中运行，不能只部署静态文件就获得完整功能。
