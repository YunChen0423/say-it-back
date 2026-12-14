'use strict';
const $=(selector,root=document)=>root.querySelector(selector);
const $$=(selector,root=document)=>[...root.querySelectorAll(selector)];
const page=$('#page'), overlay=$('#overlay');
const esc=value=>String(value??'').replace(/[&<>"']/g,v=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[v]));
const paths={
  back:'<path d="m15.5 3-9 9 9 9"/>',
  next:'<path d="m9 5 7 7-7 7"/>',
  down:'<path d="m5 9 7 7 7-7"/>',
  close:'<path d="M6 6l12 12M6 18 18 6"/>',
  search:'<circle cx="10.5" cy="10.5" r="8"/><path d="m17 17 5 5"/>',
  heart:'<path d="M12 21C8.5 18.4 2 13.6 2 8.3A5.3 5.3 0 0 1 12 5.7a5.3 5.3 0 0 1 10 2.6C22 13.6 15.5 18.4 12 21Z"/>',
  star:'<path d="M11.1 2.9q.9-1.6 1.8 0l2.7 5.3 5.8.8q1.7.4.4 1.8l-4.1 4.1 1 5.7q.2 1.6-1.5.8L12 18.7l-5.2 2.7q-1.7.8-1.5-.8l1-5.7-4.1-4.1Q.9 9.4 2.6 9l5.8-.8Z"/>',
  chat:'<path d="M21.7 11.7c0 5-4.3 9-9.7 9-1.8 0-3.3-.3-4.6-1l-4.3 1.1.9-4.2a8.5 8.5 0 0 1-1.6-4.9c0-5 4.3-9 9.6-9s9.7 4 9.7 9Z"/><path d="M8.6 11.7h.1m6.6 0h.1" stroke-width="3.2"/>',
  share:'<path d="M14 3.6c0-.9.8-1 1.5-.4l6 5.7c.7.7.7 1.3 0 2l-6 5.9q-1.5 1.2-1.5-.5v-3C9 13.6 5.5 16.4 3 20.2c-.6.8-1.3.7-1.3-.6C1.9 11.5 6 7 14 6.7Z"/>',
  paste:'<rect x="4.7" y="4.7" width="14.6" height="17" rx="2.6"/><rect x="8.4" y="2.3" width="7.2" height="4.2" rx="1.7" fill="var(--clipbg,white)"/><path d="M9 12h6m-6 4h4"/>',
  edit:'<path d="M3 21h18M4.3 16.8l1-4L16.1 2q1.4-1.4 3.4.6t.6 3.4L9.4 16.5l-5.1.9ZM14.2 4.2l3.9 3.9"/>',
  mic:'<rect x="8.4" y="1.8" width="7.2" height="12.6" rx="3.6"/><path d="M4.5 10.6a7.5 7.5 0 0 0 15 0M12 18v4"/>',
  image:'<rect x="2.2" y="3" width="19.6" height="18" rx="4"/><circle cx="8.5" cy="8.8" r="1.6"/><path d="m3 17.4 4-4 3.6 3.4 5.6-6 5.3 5.5"/>',
  smile:'<circle cx="12" cy="12" r="9.6"/><path d="M8.2 14.5q3.8 5 7.6 0M8.6 9.3h.1m6.6 0h.1" stroke-width="2.1"/>',
  meh:'<circle cx="12" cy="12" r="9.5"/><path d="M8 15h8M6.5 9q1.5 1.4 3 0m5 0q1.5 1.4 3 0"/>',
  fire:'<path fill="currentColor" stroke="none" d="M12 1c0 5.2-8.4 7.8-8.4 14a8.4 8.4 0 0 0 16.8 0c0-3.5-1.2-6.2-3.7-8.2.2 2.2-.2 3-1.2 3.7C16 6.4 14.6 3 12 1Zm0 11c.2 2.4 3.1 3.5 3.1 6a3.1 3.1 0 1 1-6.2 0c0-2.1 2-3.9 3.1-6Z" fill-rule="evenodd"/>',
  sound:'<path d="M3 14V9m4 9V6m5 16V2m5 16V6m4 8V9"/>',
  play:'<path d="M3 9h4l5-4v14l-5-4H3ZM16 8q3 4 0 8m3-11q5 7 0 14"/>',
  voice:'<path d="M6 12h.2M11 8q3 4 0 8M15.5 4q6.3 8 0 16" stroke-width="2.4"/>',
  stop:'<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/>',
  filter:'<path d="M3 6h18M6 12h12m-9 6h6"/>',
  check:'<path d="m4 12 5 5 11-11"/>',
  book:'<path d="M12 6q-5-4-10-2v15q5-2 10 2 5-4 10-2V4q-5-2-10 2Zm0 0v15"/>',
  magic:'<path d="M10 4q.8 7 8 8-7 .8-8 8-.8-7-8-8 7-.8 8-8Zm9-3v6m-3-3h6m-3 13v5m-2.5-2.5h5"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2.5"/><path d="M5 16q-2 0-2-2V5q0-2 2-2h9q2 0 2 2"/>',
  more:'<path stroke-width="3.5" d="M5 12h.1m6.9 0h.1m6.9 0h.1"/>',
  retry:'<path d="M20.5 11A8.5 8.5 0 1 0 19 17M20.5 4v7h-7"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 2v5m8-5v5m-7 8 2.2 2L15 13"/>',
  langs:'<path d="M2 5h12M8 2v3m3.5.3C10.7 11.3 7 15 2.4 17M4.8 9q1.8 4 5.2 6m1 6 5.2-12L21 21m-8.2-4h6.4"/>',
  insert:'<path d="M20 5v8q0 2-2 2H4m5-5-5 5 5 5"/>',
  layers:'<rect x="5.7" y="2.5" width="15.8" height="15.8" rx="3"/><path d="M2.4 6.5v12a3 3 0 0 0 3 3h12"/>'
};
const ico=(name,size=22,fill=false)=>`<svg class="ico" width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="${fill?'currentColor':'none'}" aria-hidden="true">${paths[name]}</svg>`;
function btn(action,html,value='',cls='',label='',extra=''){
  return `<button type="button" data-act="${action}" data-val="${esc(value)}" class="${cls}" ${label?`aria-label="${esc(label)}"`:''} ${extra}>${html}</button>`;
}
function ava(p,size=34){
  return `<img class="avatar" width="${size}" height="${size}" src="assets/faces/${p===38?db.face:p}.jpg" alt="">`;
}
const who=p=>esc(p===38?db.nickname:names[p]);
const cnt=n=>n>=10000?`${+(n/10000).toFixed(1)}万`:String(n);
const selfName='我';
const pic=(key,alt='',cls='')=>`<img class="${cls}" alt="${esc(alt)}" ${key.startsWith("asset-")?`data-file="${esc(key)}"`:`src="${esc(key)}"`}>`;
const empty=(txt,action='home',label='去逛逛')=>`<div class="empty"><p>${esc(txt)}</p>${action?btn(action,label,'','outline'):''}</div>`;
function fillFiles(root){
  $$('img[data-file]',root).forEach(async img=>{
    try{img.src=await mediaURL(img.dataset.file);}catch{img.alt='原图已不在本机';}
  });
}
function elapsed(ts){
  const time=new Date(ts),sec=Math.floor((Date.now()-ts)/1000);
  if(sec<60)return '刚刚';
  if(sec<3600)return Math.floor(sec/60)+'分钟前';
  if(sec<86400)return Math.floor(sec/3600)+'小时前';
  return `${time.getMonth()+1}-${time.getDate()}`;
}
function tick(){ $('#time').textContent=new Date().toTimeString().slice(0,5); }
tick();setInterval(tick,30000);
let toastTimer;
function toast(text,delay=1750) {
  if(!text)return;
  clearTimeout(toastTimer); const n=$('#notice'); n.hidden=false;n.textContent=text;
  toastTimer=setTimeout(()=>n.hidden=true,delay);
}
function save(msg){ if(!persist())toast('设备存储空间不足，本次更改仅当前页面可见');else if(msg)toast(msg); }
const homeRoute=()=>({name:'home',top:'发现',filter:'推荐',scroll:0});
let route=homeRoute(), lastFocus=null, currentModal='', dismissHook=null;
let activeSpeech=null, sound=null, playId=0;
const voiceTimes={airport:7,skin:8,show:6,date:8,cat:7,concert:7,chart:12,office:7};
const englishAudio=new Map();
for(const post of builtins)post.comments.forEach((c,i)=>{
  const path='assets/audio/'+post.id+'-'+i;
  if(c.voice||c.lesson)englishAudio.set(c.en,path+'.mp3');
  if(c.lesson)for(const k of ['copy','counter'])englishAudio.set(c.lesson[k],path+'-'+k+'.mp3');
});
const drafts={},expanded=new Set(),invert=new Set(),positions={},chatLog={};
const current=()=>getPost(route.id);
const unread=()=>db.messages.filter(m=>!m.read).length;
function silence(){
  playId++;
  if(activeSpeech) window.speechSynthesis?.cancel();
  activeSpeech=null;
  if(sound){sound.pause();sound=null;}
  $$('.playing').forEach(x=>{x.classList.remove('playing');x.style.removeProperty('--played');});
}
function dismiss(){
  if(overlay.hidden)return;
  if(dismissHook)dismissHook();
  dismissHook=null;
  silence();
  currentModal=''; overlay.hidden=true; overlay.innerHTML=''; page.inert=false;
  if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true});
  lastFocus=null;
}
function modal(name,title,content,mode='',onHide=null){
  if(!overlay.hidden)dismiss();
  currentModal=name; dismissHook=onHide;
  lastFocus=document.activeElement;page.inert=true;overlay.hidden=false;
  overlay.innerHTML=`<button class="shade" tabindex="-1" aria-label="关闭弹窗" data-act="dismiss"></button>
  <section role="dialog" aria-modal="true" aria-label="${esc(title)}" class="sheet ${mode}">
    <header class="sheet-head">${title}${btn('dismiss',ico('close',20),'','x','关闭')}</header>
    <div class="sheet-body">${content}</div>
  </section>`;
  fillFiles(overlay);
  $('.x',overlay)?.focus({preventScroll:true});
}
function capture(){
  route.scroll=$('#flow')?.scrollTop||0;
  history.replaceState({route},'',location.href);
}
function go(next,replace=false){
  dismiss();silence();
  if(!replace)capture();
  let parent=replace?route.depth||0:(route.depth||0)+1;
  route={scroll:0,...next,depth:parent};
  const hash=route.name==='post'&&!current()?.local?`#post/${route.id}`:'';
  history[replace?'replaceState':'pushState']({route},'',location.pathname+location.search+hash);
  draw();
}
function back(){
  if(!overlay.hidden)return dismiss();
  if(route.depth)history.back();else go(homeRoute(),true);
}
window.addEventListener('popstate',event=>{
  dismiss();silence();
  route=event.state?.route||homeRoute();draw();
});
function nav(){
  const tabs=[['home','首页'],['learn','练习'],['messages','消息'],['me','我']];
  return `<nav class="dock" aria-label="底部导航">${tabs.map(([id,label])=>btn('tab',`<span>${label}${id==='messages'&&unread()?`<i class="badge">${unread()>99?'99+':unread()}</i>`:''}</span>`,id,route.name===id?'on':'',label,route.name===id?'aria-current="page"':'')).join('')}</nav>`;
}
function draw(keep=false){
  if(keep)route.scroll=$('#flow')?.scrollTop||0;
  if(route.id&&!current())route=homeRoute();
  const pages={home:feed,search:searchPage,post:detail,learn:learning,me:profile,messages:inbox,person:userPage};
  page.classList.toggle('english',db.lang==='en');
  page.innerHTML=(pages[route.name]||feed)();
  fillFiles(page);
  const flow=$('#flow');if(flow)flow.scrollTop=route.scroll||0;
  if(route.name==='post')initGallery();
  if(route.name==='home'){
    const tag=$('.tags .on'),bar=$('.tags');
    if(tag&&bar)bar.scrollLeft=Math.max(0,tag.offsetLeft+tag.clientWidth-bar.clientWidth+20);
    attachFloat();
  }
  if(route.name==='search')$('#query')?.focus({preventScroll:true});
}
function attachFloat(){
  const f=$('.floating'), holder=$('#page'),flow=$('#flow');if(!f)return;
  let drag=null,suppressClick=false,timeout;
  const apply=(y,edge)=>{
    f.style.left=edge==='left'?'13px':'auto';f.style.right=edge==='left'?'auto':'13px';
    if(y!=null){f.style.top=`${Math.max(55,Math.min(holder.clientHeight-112,y))}px`;f.style.bottom='auto';}
    f.classList.toggle('left',edge==='left');
  };
  if(db.pastePosition)apply(holder.clientHeight*db.pastePosition.y,db.pastePosition.edge);
  f.addEventListener('pointerdown',event=>{
    if(!event.isPrimary||event.button!==0)return;
    f.setPointerCapture(event.pointerId);
    const r=f.getBoundingClientRect();
    drag={x:event.clientX,y:event.clientY,dx:event.clientX-r.left,dy:event.clientY-r.top};
    f.classList.remove('tucked');
  });
  f.addEventListener('pointermove',e=>{
    if(!drag||!e.isPrimary)return;
    if(!drag.moving&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return;
    drag.moving=true;f.classList.add('moving');
    const box=holder.getBoundingClientRect();
    f.style.left=Math.max(6,Math.min(e.clientX-box.left-drag.dx,box.width-53))+'px';
    f.style.top=Math.max(54,Math.min(e.clientY-box.top-drag.dy,box.height-111))+'px';
    f.style.right='auto';f.style.bottom='auto';
  });
  f.addEventListener('lostpointercapture',()=>{
    if(drag?.moving){
      const edge=f.offsetLeft+24<holder.clientWidth/2?'left':'right',top=f.offsetTop;
      suppressClick=true;setTimeout(()=>suppressClick=false,180);
      db.pastePosition={y:top/holder.clientHeight,edge};save();apply(top,edge);
    }
    f.classList.remove('moving');drag=null;
  });
  f.addEventListener('click',e=>{if(suppressClick)e.stopPropagation();});
  flow.addEventListener('scroll',()=>{
    if(drag)return;
    if(flow.scrollTop===0){f.classList.remove('tucked');return;}
    f.classList.add('tucked');clearTimeout(timeout);
    timeout=setTimeout(()=>f.classList.remove('tucked'),1050);
  },{passive:true});
}
const liveLines={airport:[0,3,6,18], concert:[1,2,13,23], show:[0,6,15,17],skin:[4,2,6,18],cat:[1,4,10,12],chart:[2,3,7,12],office:[1,2,6,8],date:[1,4,8,10]};
function sparks(post){
  if(post.local)return '';
  const on=db.floatingComments&&post.comments.length>=18;
  const n=liveLines[post.id],lines=on?n.map((id,i)=>{
    const c=post.comments[id];
    return btn('locate',ava(c.p,20)+`<span>${esc(c[db.detailLang])}</span>`,id,`talk-bubble lane-${i}`,'定位到评论 '+c.zh);
  }).join(''):'';
  if(post.comments.length<18)return '';
  return `<div class="live-lanes">${lines}</div>${btn('bullets',`${ico('fire',15)}${on?'弹幕开':'弹幕关'}`,'','bullet-toggle',on?'关闭热评弹幕':'开启热评弹幕',`aria-pressed="${on}"`)}`;
}
function simulatedTime(p,c,n){
  if(c.time)return elapsed(c.time);
  if(p.local)return '刚刚';
  const minutes=[46,39,34,29,16,33,28,18,11,24,14,25,17][n]??Math.max(1,27-n);
  if(p.id==='concert')return Math.ceil(minutes*.68)+'分钟前';
  if(p.id==='airport')return minutes+'分钟前';
  if(p.when.startsWith('昨天'))return (n%2?minutes+'分钟前':Math.max(1,Math.floor(minutes/7))+'小时前');
  return (p.p%2===0&&minutes>=28)?'1小时前':Math.max(1,minutes-p.p)+'分钟前';
}
function header(title,aside=''){
  return `<header class="simple">${btn('back',ico('back',23),'','round','返回')}<b>${esc(title)}</b><div>${aside}</div></header>`;
}
function like(post){
  const state=db.favorites.includes(post.id);
  return btn('like',`${ico('heart',18,state)}${cnt(post.likes+(state?1:0))}`,post.id,`card-like ${state?'red':''}`,state?'取消点赞':'赞这篇笔记',`aria-pressed="${state}"`);
}
const tags=['推荐','粉圈','游戏','综艺','生活','现场','职场'];
function cover(post){
  if(!post.pics.length)return `<div class="words">${esc(post.zh)}</div>`;
  const cn=db.lang==='zh';
  const effect={
    airport:`<strong class="airport-line"><em>${cn?'花18块买行程':'Paid ¥18 for his flight'}</em><br>${cn?'也算私生吗？':'Is that stalking?'}</strong>`,
    concert:`<strong class="concert-line">${cn?'我花了1280':'¥1,280 to watch'}<br>${cn?'就为了看这个？':'YOUR SCREEN?'}</strong>`,
    skin:`<strong class="skin-line">${cn?'求求别再投':'Stop voting for'}<br><em>${cn?'限定返场了':'a rerun'}</em>😭</strong>`,
    show:`<strong class="show-line">${cn?'后会友期':'That dinner.'}<br><small>${cn?'那两分钟被锅底煮了？':'What did they cut?'}</small></strong>`,
    office:`<div class="chat-line"><span>${cn?'晚上九点在群里@我':'9 PM in the work chat'}</span><b>${cn?'在吗？改一下文件名':'Hey, rename the file?'}</b><b>${cn?'不用了，已改。':'Nvm. Did it myself.'}</b></div>`
  };
  return `<div class="cover ${post.id}" style="aspect-ratio:${post.aspect}">
    ${pic(post.pics[0],post.alt[0])}${effect[post.id]||''}
    ${post.pics.length>1?`<span class="multi">${ico('layers',16)}</span>`:''}</div>`;
}
function card(post){
  const hot=['concert','show'].includes(post.id)?`<span class="hot-icon">${ico('fire',14)}${db.lang==='en'?'Hot':'热点'}</span>`:'';
  return `<article class="card">${btn('open',`${cover(post)}${hot}<div class="caption">${esc(post[db.lang])}</div>`,post.id,'card-link',post[db.lang])}
  <footer>${btn('person',`${ava(post.p,18)}<span>${who(post.p)}</span>`,post.p,'nick')}${like(post)}</footer></article>`;
}
function grid(posts){
  if(!posts.length)return '';
  if(posts.length===1)return `<div class="grid"><div>${card(posts[0])}</div></div>`;
  const heights=[0,0],cols=['',''];
  for(const post of posts){
    let i=heights[0]<=heights[1]?0:1;
    cols[i]+=card(post);
    const [w,h]=post.aspect.split('/').map(Number);
    heights[i]+=h/w+.41;
  }
  return `<div class="grid">${cols.map(col=>`<div>${col}</div>`).join('')}</div>`;
}
function allPosts(){return order.map(getPost).filter(p=>!db.muted.includes(p.id));}
function feed(){
  const top=route.top;let posts=allPosts();
  if(top==='关注')posts=posts.filter(p=>db.follows.includes(p.p));
  if(route.filter!=='推荐')posts=posts.filter(p=>p.category===route.filter);
  const heading=`<header class="home-bar">
      ${btn('feedLang',`<span>${db.lang==='en'?'中':'EN'}</span>`,'','switch-bubble',db.lang==='en'?'切换中文标题':'切换英文标题')}
      <nav>${['关注','发现','热榜'].map(label=>btn('top',label,label,top===label?'on':'')).join('')}</nav>
      ${btn('search',ico('search',25),'','round','搜索帖子')}
    </header>`;
  let list=`<div class="channels"><div class="tags">${tags.map(tag=>btn('tag',tag,tag,route.filter===tag?'on':'')).join('')}</div>
   ${btn('channels',ico('down',20),'','pick','全部频道')}</div>`;
  if(top==='热榜'){
    list+=`<div class="trending">${posts.sort((a,b)=>b.likes-a.likes).map((p,i)=>btn('open',`<b class="rank">${i+1}</b><span>${esc(p[db.lang])}<small>${ico('fire',15)}${cnt(p.likes)} 赞</small></span>${pic(p.pics[0])}`,p.id)).join('')}</div>`;
  }else list+=grid(posts);
  if(!posts.length){
    if(top==='关注' && !db.follows.length){
      list+=`<article class="suggest"><b>关注感兴趣的人</b>${allPosts().slice(0,5).map(post=>profileRow(post.p,post.zh)).join('')}</article>`;
    }else list+=empty(top==='关注'?'还没有关注这个频道的作者':'这里暂时没有帖子',db.muted.length?'muted':'home',db.muted.length?'管理不感兴趣':'返回推荐');
  }
  return heading+`<div id="flow" class="feed-flow">${list}</div>${btn('import',ico('paste',26),'','floating','粘贴文字或导入截图','title="导入想回的帖子"')}`+nav();
}
function profileRow(p,sub){
  return `<div class="user-line">${btn('person',`${ava(p,40)}<span>${who(p)}<small>${esc(sub)}</small></span>`,p)}${followButton(p)}</div>`;
}
function followButton(p){
  const on=db.follows.includes(p);
  return btn('follow',on?'已关注':'关注',p,'follow '+(on?'active':''),'',`aria-pressed="${on}"`);
}
function results(value){
  let q=value.trim().toLowerCase();
  if(!q)return `<div class="suggest"><b>大家在聊</b><div class="cloud">${['私生','限定返场','后会友期','小卡','演唱会','桌','下班','脱粉'].map(w=>btn('term',w,w)).join('')}</div></div>`;
  const posts=[...db.custom,...order.map(getPost)].filter(p=>[p.zh,p.en,p.bodyZh,p.bodyEn,p.category,names[p.p],...p.tags,...p.comments.flatMap(c=>[c.zh,c.en])].some(s=>s.toLowerCase().includes(q)));
  return grid(posts)||empty('没有找到，试试「接机」或「演唱会」','search','换个词');
}
function searchPage(){
  return `<header class="search-bar"><label>${ico('search',19)}<input type="search" id="query" value="${esc(route.query)}" placeholder="搜帖子、作者、英文表达" aria-label="搜索"></label>${btn('back','取消')}</header><div id="flow" class="feed-flow">${results(route.query||'')}</div>`;
}

function detail(){
  const p=current(), english=db.detailLang==='en', d=drafts[p.id], local=p.local;
  const likeOn=db.favorites.includes(p.id),starOn=db.stars.includes(p.id);
  const total=messagesFor(p).length;
  const tags=p.tags.map(t=>btn('topic','#'+esc(t),t)).join(' ');
  const title=esc(p[db.detailLang]),body=esc(english?p.bodyEn:p.bodyZh);
  return `<header class="post-bar">
    ${btn('back',ico('back',23),'','round','返回')}
    ${btn('person',`${ava(p.p,34)}<span>${local?'仅自己可见':who(p.p)}</span>`,p.p,'author')}
    ${local?'':followButton(p.p)}
    ${btn('language',`<span class="${english?'':'on'}">中</span><span class="${english?'on':''}">EN</span>`,'','choose-language',english?'切成中文':'切成英文')}
    ${btn('share',ico(local?'more':'share',23),'','round',local?'管理':'分享')}
  </header>
  <div id="flow" class="post-flow">
    ${gallery(p)}
    <article class="article">
      <h1>${title}</h1>
      <p>${body} ${tags}</p>
      <div class="metadata">${local?elapsed(p.when)+' · 私人练习':`${p.when} ${places[p.p]}`}
      ${local?btn('removeImport','删除',p.id,'mute'):btn('dislike',ico('meh',15)+'不喜欢',p.id,'mute')}</div>
    </article>
    <section id="discussion">
      <div class="discussion-head">
        ${btn('sort',`共 ${total} 条评论 ${ico('filter',16)}${route.latest?' 最新':''}`,'','sort','切换评论排序')}
        ${btn('coach',`${ico('magic',16)} 私教${db.hints[p.id]?'<i class="dot"></i>':''}`,'','coach-trigger','英语私教')}
      </div>
      <div class="quick">${ava(38)}<div>
        ${btn('compose','留下你的想法吧','','write')}
        ${btn('talk',ico('mic',20),'','round','语音输入')}${btn('attach',ico('image',20),'','round','图片评论')}
      </div></div>
      <div id="comments">${comments(p)}</div>
    </section>
  </div>
  <footer class="post-actions">
    ${btn('compose',ico('edit',19)+`<span>${d?.text||d?.media||d?.meme!=null||d?.audio?'[草稿] 继续写':'说点什么…'}</span>`,'','write')}
    ${btn('postLike',ico('heart',25,likeOn)+cnt(p.likes+Number(likeOn)),p.id,likeOn?'red':'','赞这篇笔记',`aria-pressed="${likeOn}"`)}
    ${btn('postStar',ico('star',25,starOn)+(p.stars+Number(starOn)||'收藏'),p.id,starOn?'gold':'','收藏帖子',`aria-pressed="${starOn}"`)}
    ${btn('jump',ico('chat',25)+total,'','','查看评论')}
  </footer>`;
}
function gallery(p){
  if(!p.pics.length)return '';
  const multi=p.pics.length>1;
  return `<div class="gallery ${p.local?'personal':''}">
    <div class="picture-frame"><div id="slides">${p.pics.map((file,n)=>btn('zoom',pic(file,p.alt[n]),file,'slide','查看大图')).join('')}</div>${sparks(p)}</div>
    ${multi?`<span id="index">1/${p.pics.length}</span><div class="dots">${p.pics.map((_,i)=>btn('slide','',i,'step',`第${i+1}张`)).join('')}</div>`:''}
  </div>`;
}
function initGallery(){
  const slides=$('#slides'), p=current(); if(!slides||p.pics.length<2)return;
  const update=()=>{
    const n=Math.round(slides.scrollLeft/(slides.clientWidth||1));
    positions[p.id]=n;$('#index').textContent=`${n+1}/${p.pics.length}`;
    $$('.step').forEach((b,i)=>b.classList.toggle('on',i===n));
  };
  slides.scrollLeft=(positions[p.id]||0)*slides.clientWidth;
  slides.onscroll=update;update();
}
const memeCaptions=['前排吃瓜','我没事。','啊？？？','哈哈哈哈哈'];
function meme(n,big=false){
  return `<span class="meme ${big?'large':''}">${pic('assets/faces/meme'+n+'.jpg','表情图')}<b>${memeCaptions[n]}</b></span>`;
}
function comments(p){
  const rows=messagesFor(p);
  const groups=new Map();
  rows.forEach((row,n)=>{
    const root=parentRoot(rows,n);
    if(root===n)groups.set(root,[]);
    else groups.get(root).push(n);
  });
  const roots=[...groups.keys()];
  if(route.latest)roots.reverse();
  return roots.map(n=>{
    const children=groups.get(n), key=p.id+':'+n, open=expanded.has(key);
    const show=open?children:children.slice(0,1);
    return `<section class="thread" id="group${n}">${comment(p,rows,n,n)}
     <div class="nest">${show.map(i=>comment(p,rows,i,n)).join('')}
     ${children.length>1?btn('expand',`<i></i>${open?'收起回复':`展开 ${children.length-1} 条回复`}${ico('down',14)}`,n,'expand '+(open?'up':''),'',`aria-expanded="${open}"`):''}</div></section>`;
  }).join('');
}
function comment(p,rows,n,root){
  const c=rows[n], isReply=n!==root;
  const key=p.id+':'+n, liked=db.favorites.includes(key), down=db.down.includes(key);
  const lang=c.own?db.detailLang:invert.has(key)?(db.detailLang==='en'?'zh':'en'):db.detailLang;
  const target=isReply&&c.to!==root?btn('locate',`回复 <span>${who(rows[c.to].p)}</span>`,c.to,'target')+'：':'';
  const when=simulatedTime(p,c,n);
  const text=esc(c[lang]);
  let media='',line='';
  if(c.voice||c.audio){
    const seconds=c.duration||voiceTimes[p.id];
    media=btn('listen',`${ico('voice',21)}${seconds}″${c.voice?'<small>EN</small>':''}`,n,'soundbar',c.voice?'播放英语原声':'播放录音');
  }
  if(c.media)media+=btn('zoom',pic(c.media,'评论配图'),c.media,'inline-image');
  if(c.meme!=null)media+=btn('memeZoom',meme(c.meme),c.meme,'inline-image');
  if(text||target)line=`<div class="line ${c.voice?'transcript':''}">${target}${text}</div>`;
  return `<article id="comment${n}" class="comment ${isReply?'child':''}">
    ${btn('person',ava(c.p,isReply?24:34),c.p,'face',`${who(c.p)}的主页`)}
    <div class="words-col">
      <div class="byline">${btn('person',who(c.p),c.p)}${c.own?'<i>我</i>':c.p===p.p?'<i>作者</i>':''}
       ${c.lesson?btn('lesson',ico('fire',15)+'神评拆招',n,'brilliant','神评拆招'):''}
      </div>
      ${c.voice||c.audio?media+line:line+media}
      <footer class="react">
        <span>${when}${!c.time?' '+places[c.p]:''}</span>
        ${btn('reply','回复',n)}
        ${c.own?'':btn('trans',lang==='en'?'翻译':'英文',n,'translate',lang==='en'?'看中文':'看英文')}
        ${btn('heart',ico('heart',18,liked)+(c.likes+Number(liked)||''),n,'vote '+(liked?'red':''),'赞这条评论',`aria-pressed="${liked}"`)}
        ${c.own?'':btn('downVote',ico('meh',18),n,down?'downvoted':'','不认同',`aria-pressed="${down}"`)}
      </footer>
    </div>
  </article>`;
}
function focusComment(n,animate=true){
  const p=current(); if(!p)return;
  const rows=messagesFor(p);
  if(!rows[n])return;
  const group=parentRoot(rows,Number(n)),key=p.id+':'+group;
  if(!$('#comment'+n)){expanded.add(key);$('#comments').innerHTML=comments(p);fillFiles($('#comments'));}
  const anchor=$('#comment'+n);if(!anchor)return;
  anchor.scrollIntoView({block:'center',behavior:animate?'smooth':'instant'});
  anchor.classList.remove('pulse');void anchor.offsetWidth;anchor.classList.add('pulse');
}
function openPost(id,n){
  const p=getPost(id);if(!p)return;
  db.visits=[id,...db.visits.filter(x=>x!==id)].slice(0,50);save();
  if(route.name!=='post'||route.id!==id)go({name:'post',id});else dismiss();
  if(n!=null)focusComment(Number(n),false);
}
function translation(n){
  const p=current(),key=p.id+':'+n, anchor=$('#comment'+n), y=anchor.getBoundingClientRect().top;
  if(invert.has(key))invert.delete(key);else invert.add(key);
  const rows=messagesFor(p);
  anchor.outerHTML=comment(p,rows,n,parentRoot(rows,Number(n)));
  $('#flow').scrollTop+=$('#comment'+n).getBoundingClientRect().top-y;
}
function markVote(n,up){
  const p=current(), key=p.id+':'+n, c=messagesFor(p)[n];
  const active=up?db.favorites:db.down,other=up?db.down:db.favorites;
  if(flip(active,key)&&other.includes(key))flip(other,key);
  save();
  const el=$('#comment'+n);
  const liked=db.favorites.includes(key), voted=db.down.includes(key);
  const b=$('.vote',el);
  b.innerHTML=ico('heart',18,liked)+(c.likes+Number(liked)||'');
  b.classList.toggle('red',liked);b.setAttribute('aria-pressed',liked);
  const v=$('[data-act="downVote"]',el);v?.classList.toggle('downvoted',voted);v?.setAttribute('aria-pressed',voted);
}
function say(text,language,b,slow=false,localOnly=false){
  if(!text)return;
  if(!localOnly&&englishAudio.has(text)){
    return playClip(englishAudio.get(text),b,slow?.8:1,()=>say(text,language,b,slow,true));
  }
  const stop=b.classList.contains('playing');silence();if(stop)return;
  if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return toast('当前浏览器没有朗读服务，可查看文字');
  const u=activeSpeech=new SpeechSynthesisUtterance(text);
  u.lang=language==='zh'?'zh-CN':'en-US';u.rate=slow?.77:.98;
  const voices=window.speechSynthesis.getVoices().filter(v=>v.lang.toLowerCase().replace('_','-')===u.lang.toLowerCase());
  const choice=voices.find(v=>/Samantha|Google US English|Tingting|Xiaoxiao|Mei-Jia|Jenny/.test(v.name))||voices[0];
  if(choice)u.voice=choice;
  const end=()=>{if(activeSpeech===u){activeSpeech=null;b.classList.remove('playing');}};
  u.onend=end;
  u.onerror=e=>{if(activeSpeech===u&&!['interrupted','canceled'].includes(e.error))toast('没有找到可用的语音，请查看文字');end();};
  b.classList.add('playing');window.speechSynthesis.speak(u);
}
async function playClip(key,b,rate=1,fallback=null){
  const stop=b.classList.contains('playing');silence();if(stop)return;
  const ticket=playId;
  try{
    const url=key.startsWith('asset-')?await mediaURL(key):key;
    if(ticket!==playId)return;
    const a=sound=new Audio(url);
    a.playbackRate=rate;
    b.classList.add('playing');
    a.ontimeupdate=()=>{if(ticket===playId&&a.duration)b.style.setProperty('--played',Math.round(a.currentTime/a.duration*100)+'%');};
    a.onended=()=>{if(ticket===playId)silence();};
    await a.play();
  }catch{
    if(ticket!==playId)return;
    silence();
    if(fallback)fallback();else toast('无法播放这条录音');
  }
}

let lessonRef=null;
function lessonBlock(post,n) {
  const c=post.comments[n],l=c.lesson;
  const sentence=esc(c.en).replace(esc(l.key),`<mark>${esc(l.key)}</mark>`);
  return `<div class="sample">
      <div class="example-audio">
        ${btn('read',ico('play',19)+' 听原句',n)}${btn('slow','0.8×',n,'slow','慢速朗读')}
      </div>
      <h3 lang="en">${sentence}</h3><p>${esc(c.zh)}</p></div>
     <div class="analysis"><b>妙在哪儿</b><p>${esc(l.why)}</p><b>你也能用</b><p>${esc(l.tip)}</p></div>`;
}
function saveButton(key) {
  const active=db.saved.includes(key);
  return btn('saveLine',ico('star',18,active)+(active?'已收藏':'收藏好句'),key,active?'gold':'','',`aria-pressed="${active}"`);
}
function lesson(id,n,focusNote=false){
  const post=getPost(id);if(!post?.comments[n]?.lesson)return;
  lessonRef={id,n};
  const l=post.comments[n].lesson,key=id+':'+n;
  const msg=earn(db,'study');save(msg);
  modal('lesson','神评拆招',`
    <div class="lesson-actions">${saveButton(key)}${btn('note',ico('edit',17)+' 记笔记')}${btn('origin','回原楼',key)}</div>
    <div id="notes" ${!focusNote&&!db.notes[key]?'hidden':''}>
      <textarea id="noteText" placeholder="写一个你会用这句话的场景…" rows="2" maxlength="900" aria-label="我的笔记">${esc(db.notes[key])}</textarea>
      ${btn('keepNote','保存笔记',key,'red')}</div>
    ${lessonBlock(post,n)}
    <div class="variants">${[['copy','跟着说'],['counter','怼回去']].map(([kind,label])=>
       `<div class="variant">${btn('useLine',`<b>${label}${ico('insert',17)}</b><span>${esc(l[kind])}</span>`,kind)}${btn('readAlt',ico('play',17)+' 听读',kind,'hear-alt','听读'+label)}</div>`).join('')}</div>
    `,'study',()=>{if(['me','learn'].includes(route.name))draw(true);});
  if(focusNote)$('#noteText').focus();
}
function useLine(kind){
  const {id,n}=lessonRef,c=getPost(id).comments[n];
  if(route.name!=='post'||route.id!==id)openPost(id,n);
  else{dismiss();focusComment(n,false);}
  const draft=getDraft();
  draft.to=kind==='counter'?n:undefined;
  draft.text=[draft.text.trim(),c.lesson[kind]].filter(Boolean).join(' ').slice(0,2000);
  compose();
}
function lessonList(post){
  return post.comments.map((c,i)=>c.lesson?i:null).filter(i=>i!=null);
}
function keyForCoach(p){
  const ids=lessonList(p);
  const i=drafts[p.id]?.to;
  if(i!=null&&p.comments[i]?.lesson)return i;
  return ids[Math.max(0,(db.history[p.id]||[]).length/2-1)%ids.length];
}
const faq=[
  [/偷换|转移|话题|goalpost/i,'换了评判标准可以说 “You’re moving the goalposts.” 如果只是岔开话题，用 “That’s not what I asked.”'],
  [/阴阳|反讽|讽刺|sarcas/i,'想带点反讽，可以用 “Funny how …” 开头，后面摆出对方前后不一的地方。'],
  [/双标|双重标准/i,'“So it’s fine when you do it?” 这句把对方的标准放回对方身上。更直接一点可以说 “That’s a double standard.”'],
  [/讲道理|温和|礼貌|委婉|soft|polite/i,'“I get where you’re coming from. I just don’t buy that last bit.” 前半句留余地，后半句说清楚你不信哪一点。'],
  [/破防|急了/i,'“That hit a nerve, huh?” 带点挑衅，表示这句话戳中痛点了。想讲自己，用 “That got to me.”'],
  [/跑题|偏题|重点|point/i,'“You’re missing the point.” 表示对方没抓住重点。用 “My point is …” 接上你真正要说的。'],
  [/同意|支持|agree/i,'“Exactly. That’s the part everyone keeps skipping.” 先站队，再指出大家忽略了哪一段。']
];
function coachAnswer(p,n,q){
  const c=p.comments[n], l=c.lesson;
  const match=faq.find(([pattern])=>pattern.test(q));if(match)return match[1];
  if(/更狠|怼|回击|反驳|回他|counter/i.test(q))return `直接回这句试试\n${l.counter}`;
  if(/跟着|仿写|换个|例句|造句|copy/i.test(q))return `可以借它的句型\n${l.copy}\n${l.tip}`;
  const entry=p.comments.find(x=>x.lesson&&q.toLowerCase().includes(x.lesson.key.toLowerCase().replace(/[?.!]$/,'')));
  if(entry)return `${entry.zh}\n${entry.lesson.tip}`;
  if(/语气|地道|语法|为什么|怎么用|自然|什么意思|厉害|妙在|分析|拆解/.test(q))return `${l.why}\n${l.tip}`;
  return `这句我还拆不了。可以问我“怎么反驳这条”“双标怎么说”，或者先试试这句：\n${l.copy}`;
}
function coach(n=keyForCoach(current())){
  const p=current();lessonRef={id:p.id,n};
  db.hints[p.id]=false;save();$('.coach-trigger .dot')?.remove();
  const log=chatLog[p.id]??=[];
  modal('coach','英语私教',`
     <div class="coach-body">
       <div class="coach-tabs">${lessonList(p).map((id,i)=>btn('coachLine',`神评 ${i+1}`,id,id===n?'on':'')).join('')}</div>
       ${lessonBlock(p,n)}
       <div class="coach-top">${btn('lesson','收藏、仿写或反驳',n,'outline')}</div>
       <div class="transcript-list">${log.map(chatMessage).join('')}</div>
     </div>
     <form id="coachAsk">
       <div class="cloud">${['怎么反驳这条？','换个例句','怎么说对方双标？'].map(q=>btn('quickAsk',q,q)).join('')}</div>
       <label><input maxlength="250" id="coachText" placeholder="这句妙在哪儿？" aria-label="向私教提问"><button class="send">问私教</button></label>
     </form>`,'coach-sheet');
  if(log.length) $('.coach-body').scrollTop=$('.coach-body').scrollHeight;
  $('#coachAsk').onsubmit=e=>{e.preventDefault();askCoach($('#coachText').value.trim()||$('#coachText').placeholder);};
}
function chatMessage({q,a}){
  return `<div class="asked">${esc(q)}</div><div class="answered">${esc(a)}</div>`;
}
function askCoach(q){
  const p=current(),log=chatLog[p.id];
  const next={q,a:coachAnswer(p,lessonRef.n,q)};log.push(next);
  $('.transcript-list').insertAdjacentHTML('beforeend',chatMessage(next));
  $('#coachText').value='';$('.coach-body').scrollTop=$('.coach-body').scrollHeight;
}
function getDraft(){
  const id=current().id;
  return drafts[id]??={text:'',cursor:-1};
}
function phrasesFor(post,draft){
  const ids=lessonList(post).sort((a,b)=>Number(b===draft.to)-Number(a===draft.to));
  const lines=ids.flatMap(i=>{
    const c=post.comments[i];
    return draft.to===i?[c.lesson.counter,c.lesson.copy,c.en]:[c.lesson.copy,c.en,c.lesson.counter];
  });
  return [...new Set(lines)];
}
function suggestPhrase(){
  const d=getDraft(), lines=phrasesFor(current(),d);
  d.cursor=(d.cursor+1)%lines.length;
  $('#hint').hidden=false;$('#hint').innerHTML=`<p>${esc(lines[d.cursor])}</p>${btn('insertPhrase',ico('insert',20),'','round','插入回复框')}${btn('hidePhrase',ico('close',18),'','round','关闭建议')}`;
  $('[data-act="phrase"]').innerHTML=ico('retry',16)+'换一句';
}
function insertAt(text){
  const input=$('#writing');if(!input)return;
  const before=input.selectionStart&&!/\s$/.test(input.value.slice(0,input.selectionStart))?' ':'';
  input.setRangeText((before+text).slice(0,2000-input.value.length+input.selectionEnd-input.selectionStart),input.selectionStart,input.selectionEnd,'end');
  input.dispatchEvent(new Event('input'));input.focus();
}
let recognition,recording,recordingTimer,recorderStream,voiceRequest=0;
function stopInput(){
  voiceRequest++;
  if(recognition){recognition.abort();recognition=null;}
  if(recording && recording.state!=='inactive'){recording.onstop=null;recording.stop();}
  recorderStream?.getTracks().forEach(t=>t.stop());
  recorderStream=null;recording=null;clearInterval(recordingTimer);
}
function compose(target,option=''){
  const post=current(),d=getDraft(); if(target!=null)d.to=target;
  const actor=messagesFor(post)[d.to];
  modal('compose',actor?`回复 ${who(actor.p)}`:'写评论',`
    <div id="composeTo">${actor?`<span>${esc(actor[db.detailLang]||'配图或录音')}</span>${btn('uncouple',ico('close',16),'','','取消回复')}`:''}</div>
    <textarea rows="3" id="writing" maxlength="2000" aria-label="输入评论" placeholder="${actor?'用英语接这句…':'用英语说说你的看法…'}">${esc(d.text)}</textarea>
    <div id="attachment"></div>
    <div id="hint" hidden></div>
    <div class="writing-tools">
      ${btn('talk',ico('mic',23),'','round','语音输入')}
      ${btn('attach',ico('image',23),'','round','图片')}
      ${btn('emoji',ico('smile',23),'','round','表情包')}
      ${btn('phrase',ico('magic',17)+'给个灵感','','spark','Give me a phrase · 给个灵感')}
      ${btn('submit','发送','','send')}
    </div>
    <input type="file" id="commentImg" accept="image/jpeg,image/png,image/webp,image/gif" hidden>
    <div id="extras" hidden></div>
    `,'writer',()=>{stopInput();if(current()===post)draw(true);});
  $('#writing').oninput=e=>{d.text=e.target.value;toggleSubmit();};
  $('#writing').onkeydown=e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)&&!e.isComposing){e.preventDefault();send();}};
  $('#commentImg').onchange=e=>addCommentImage(e.target.files[0]);
  attachment();
  if(option==='talk')voiceMenu();else if(option==='attach')$('#commentImg').click();else {
    const field=$('#writing');field.focus();field.setSelectionRange(field.value.length,field.value.length);
  }
}
function toggleSubmit(){
  const d=getDraft();const button=$('[data-act="submit"]',overlay);
  if(button)button.disabled=!!recording||!(d.text.trim()||d.media||d.meme!=null||d.audio);
}
function attachment(){
  const d=getDraft();let out='';
  if(d.media)out=pic(d.media,'待发送的评论图片');
  if(d.meme!=null)out=meme(d.meme);
  if(d.audio)out=btn('hearDraft',ico('voice',18)+d.duration+'″ · 试听','','soundbar');
  $('#attachment').innerHTML=out?out+btn('clearMedia',ico('close',17),'','round','移除附件'):'';
  fillFiles($('#attachment'));toggleSubmit();
}
function clearAttachment(){
  const d=getDraft();silence();dropFiles([d.media,d.audio].filter(Boolean)).catch(()=>{});
  delete d.media;delete d.meme;delete d.audio;delete d.duration;
}
function errorFile(){toast('没有保存成功，请检查图片格式和浏览器存储空间');}
async function addCommentImage(file){
  if(!file)return;
  if(!validFile(file))return toast('支持 20 MB 以内的 PNG、JPG、GIF 或 WebP');
  const d=getDraft();
  try{
    const key=await storeFile(file);
    if(currentModal!=='compose'||d!==getDraft()){await dropFiles([key]);return;}
    clearAttachment(); d.media=key;attachment();
  }catch{errorFile();}
}
function send(){
  const p=current(),d=getDraft();
  if(recording||!(d.text.trim()||d.audio||d.media||d.meme!=null))return;
  const n=addReply(p,{...d,text:d.text.trim()});
  const msg=/[a-z]{2}/i.test(d.text)?earn(db,'respond'):'';
  delete drafts[p.id];
  save(msg||'已加入讨论');
  expanded.add(`${p.id}:${parentRoot(messagesFor(p),n)}`);dismiss();
  focusComment(n);
}
function extras(kind,html){
  const box=$('#extras');let hidden=box.dataset.type===kind&&!box.hidden;
  if(recording)return toast('先结束录音');
  box.dataset.type=kind;box.hidden=hidden;box.innerHTML=hidden?'':html;
}
function emojis(){
  extras('emoji',`<div class="emoji-bank">${['😭','😂','👀','🙃','🤝','🤡','💅','🫠','😅','💀','🫡','🍿'].map(t=>btn('symbol',t,t)).join('')}</div>
  <div class="stickers">${memeCaptions.map((_,i)=>btn('addMeme',meme(i),i)).join('')}</div>`);
}
function voiceMenu(){
  if(currentModal!=='compose')return compose(null,'talk');
  extras('voice',`<div class="voice-menu">${btn('dictate','英语听写','en-US')}${btn('dictate','中文听写','zh-CN')}${btn('record',ico('sound',17)+'录语音','','red')}</div><small id="voiceTip">听写由设备的语音服务处理，录音只留在本机。</small>`);
}
function dictate(lang){
  if(recording)return;
  if(recognition){recognition.stop();return;}
  const Rec=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!Rec)return toast('浏览器不支持听写，可以用键盘麦克风或录语音');
  const r=recognition=new Rec(), prefix=getDraft().text.trim(),field=$('#writing');
  r.lang=lang;r.interimResults=true;
  r.onresult=e=>{
    if(recognition!==r)return;
    field.value=(prefix+' '+[...e.results].map(v=>v[0].transcript).join(' ')).trim().slice(0,2000);
    field.dispatchEvent(new Event('input'));
  };
  r.onerror=e=>{if(recognition===r)toast(e.error==='not-allowed'?'请允许浏览器使用麦克风':'没有听清，可以再试一次');};
  r.onend=()=>{if(recognition===r){recognition=null;if($('#voiceTip'))$('#voiceTip').textContent='听写结束，发送前可以修改。';}};
  try{r.start();$('#voiceTip').textContent='正在听… 再点一次结束听写';}catch{recognition=null;toast('暂时无法听写');}
}
async function record(){
  if(recording){if(recording.state==='recording')recording.stop();return;}
  if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)return toast('当前浏览器不支持录音，请试试听写');
  if(recognition){recognition.abort();recognition=null;}
  const req=++voiceRequest;
  try {
    const stream=await navigator.mediaDevices.getUserMedia({audio:true});
    if(req!==voiceRequest||!$('#voiceTip')){stream.getTracks().forEach(t=>t.stop());return;}
    recorderStream=stream;
    const r=recording=new MediaRecorder(stream), start=Date.now(), data=[];
    const seconds=()=>Math.min(60,Math.max(1,Math.round((Date.now()-start)/1000)));
    const b=$('[data-act="record"]');
    b.innerHTML=ico('stop',17)+'结束';toggleSubmit();
    $('#voiceTip').textContent='正在录音…';
    r.ondataavailable=e=>{if(e.data.size)data.push(e.data);};
    r.onstop=async()=>{
      const duration=seconds();clearInterval(recordingTimer);stream.getTracks().forEach(t=>t.stop());
      const voice=new Blob(data,{type:r.mimeType});recording=null;
      b.innerHTML=ico('sound',17)+'重录';
      $('#voiceTip').textContent='录音已结束';
      if(!voice.size){toggleSubmit();return toast('没录到声音，请再试一次');}
      try{
        const id=await storeFile(voice);
        if(req!==voiceRequest){await dropFiles([id]);return;}
        clearAttachment();Object.assign(getDraft(),{audio:id,duration});attachment();
      }catch{errorFile();toggleSubmit();}
    };
    r.start();recordingTimer=setInterval(()=>{const s=seconds();$('#voiceTip').textContent=`录音中 ${s}″ / 60″`;if(s>=60&&r.state==='recording')r.stop();},500);
  }catch{
    if(req===voiceRequest){stopInput();toggleSubmit();toast('请允许麦克风权限后再试');}
  }
}

function lineItem(p,n,withNote=false) {
  const c=p.comments[n],key=p.id+':'+n;
  return `<article class="line-item">
    <div>${btn('origin',ava(c.p,22)+`<span>${who(c.p)} · ${esc(p.zh)}</span>`,key,'line-from')}${saveButton(key)}</div>
    ${btn('studyLine',`<h3>${esc(c.en)}</h3><p>${esc(c.zh)}</p>${db.notes[key]?`<p class="jot">${ico('edit',15)} ${esc(db.notes[key])}</p>`:''}`,key,'line-link')}
    <footer>${btn('speakItem',ico('play',17)+' 朗读',key)}${btn('toNote',ico('edit',16)+(withNote?' 编辑笔记':' 记笔记'),key)}${btn('studyLine',ico('fire',16)+' 拆招',key,'red')}</footer>
  </article>`;
}
function statPage(tab){
  const rows=recordOfMe(),notes=Object.keys(db.notes);
  if(tab==='收藏')return grid(db.stars.map(getPost).filter(Boolean))||empty('还没有收藏的帖子');
  if(tab==='导入')return grid(db.custom)||empty('把让你忍不住想回的帖子带进来','import','导入我的帖子');
  if(tab==='好句')return savedLessons().map(({post,n})=>lineItem(post,n)).join('')||empty('看到神评，点「拆招」收藏喜欢的英文句子','learn','去学好句');
  if(tab==='笔记')return notes.reverse().map(key=>{
    const [id,n]=key.split(':');return lineItem(getPost(id),+n,true);
  }).join('')||empty('在神评拆招里，记下你自己的用法','learn','看神评');
  if(tab==='足迹')return grid(db.visits.map(getPost).filter(Boolean))||empty('看过的帖子会留在这里');
  if(tab==='赞过')return grid(db.favorites.map(getPost).filter(Boolean))||empty('还没给喜欢的帖子点心');
  return rows.map(({post,c,n})=>`<div class="history-item">
    ${btn('origin',`<div class="line-from">${ava(38,22)}${who(38)} <span>${elapsed(c.time)}</span></div>
    <p>${esc(c.en)}</p>${c.media?pic(c.media,'附图','history-img'):c.audio?ico('voice',18)+c.duration+'″':c.meme!=null?meme(c.meme):''}
    <div class="excerpt">${messagesFor(post)[c.to]?`${who(messagesFor(post)[c.to].p)} · ${esc(messagesFor(post)[c.to].zh||'附件')}`:esc(post.zh)}</div>`,post.id+':'+n)}
    </div>`).join('')||empty('你还没出手，去找条想回的评论吧');
}
function taskList(){
  const state=progress(db),count=tasks.filter(([id])=>state[id]).length;
  return `<div class="task-title"><b>每日任务 <small>${count}/4</small></b><span>${count===4?'全勤奖励已到账':'全勤再得 10 XP'}</span></div>
    ${tasks.map(([id,label,xp],i)=>btn('task',`${ico(['calendar','book','chat','magic'][i],20)}<span>${label}</span>
     <small>+${xp} XP</small><b>${state[id]?ico('check',19):['打卡','拆招','去接话','挑战'][i]}</b>`,id,'task '+(state[id]?'done':''))).join('')}`;
}
function checkButton(){
  return btn('task',ico('calendar',17)+(progress(db).check?'已打卡':'去打卡'),'check','checkin');
}
function stats(){
  const l=level(db.xp);
  return btn('tasks',`<div><span>${ico('fire',19)} Lv.${l+1} ${ranks[l][1]}</span><span>${db.xp} XP ${ico('next',15)}</span></div><div class="meter"><i style="width:${ranks[l+1]?100*(db.xp-ranks[l][0])/(ranks[l+1][0]-ranks[l][0]):100}%"></i></div>`,'','xp');
}
function daysChecked(){return Object.values(db.days).filter(s=>s.check).length;}
function profile(){
  const tab=route.panel||'评论';
  return `<div id="flow" class="my-flow">
    <div class="profile-bg">
      <div class="profile-head">${checkButton()}${btn('settings',ico('more',25),'','round','更多')}</div>
      <div class="identity">${btn('editProfile',ava(38,70),'','','编辑头像')}
      <div><h2>${who(38)}</h2><p>连续打卡 ${streak(db)} 天</p></div>${btn('editProfile','编辑资料','','editMe')}</div>
      <div class="counts">${btn('friends',`<b>${db.follows.length}</b> 关注`)}${btn('tasks',`<b>${daysChecked()}</b> 打卡天数`)}${btn('myPanel',`<b>${recordOfMe().length}</b> 评论`,'评论')}${btn('myPanel',`<b>${db.saved.length}</b> 好句`,'好句')}</div>
      ${stats()}
    </div>
    <div class="my-tabs">${['评论','好句','笔记','收藏','导入','足迹','赞过'].map(t=>btn('myPanel',t,t,t===tab?'on':'')).join('')}</div>
    <section class="archive">${statPage(tab)}</section></div>`+nav();
}
function userPage(){
  const p=route.person;
  const authored=builtins.filter(b=>b.p===p);
  const replies=builtins.flatMap(b=>messagesFor(b).map((c,n)=>({c,n,b})).filter(row=>row.c.p===p));
  return header('个人主页')+`<div id="flow" class="visitor">
    <div class="identity">${ava(p,60)}<div><h2>${who(p)}</h2><p>IP 属地 · ${places[p]}</p></div>${followButton(p)}</div>
    ${authored.length?`<h3>笔记</h3>${grid(authored)}`:''}
    <h3>评论</h3>${replies.map(({b,c,n})=>btn('origin',`<p>${esc(c[db.detailLang])}</p><small>${esc(b.zh)}</small>`,b.id+':'+n,'visitor-comment')).join('')}</div>`;
}
function settings(){
  modal('settings','更多',`<div class="options">
    ${btn('friends','我的关注'+ico('next',17))}${btn('muted','不感兴趣'+ico('next',17))}
    ${btn('about','关于不服来 Say'+ico('next',17))}</div>`);
}
function editProfile() {
  let draftFace=db.face;
  modal('edit','编辑资料',`<form id="editForm"><label>昵称<input id="nickname" maxlength="20" value="${who(38)}" aria-label="昵称" required></label>
    <p>换个头像</p><div class="face-grid">${[38,10,12,15,16,19,21,28,31,33,34,35].map(p=>btn('pickFace',`<img class="avatar" width="42" height="42" src="assets/faces/${p}.jpg" alt="">`,p,draftFace===p?'chosen':'',`头像 ${p}`)).join('')}</div>
    <button class="primary">保存</button></form>`);
  $('.face-grid').onclick=e=>{
    const b=e.target.closest('button');if(!b)return;draftFace=+b.dataset.val;
    $$('.face-grid button').forEach(x=>x.classList.toggle('chosen',x===b));
  };
  $('#editForm').onsubmit=e=>{
    e.preventDefault();const nickname=$('#nickname').value.trim();
    if(!nickname)return toast('昵称不能为空');
    Object.assign(db,{face:draftFace,nickname});save('已保存');dismiss();draw(true);
  };
}
function learning(){
  const all=order.flatMap(id=>lessonList(getPost(id)).map(n=>[getPost(id),n]));
  const seed=Number(localDate().replaceAll('-',''));
  const [p,n]=all[(seed+(route.pick||0))%all.length];
  return `<header class="learn-head"><h2>练习</h2>${checkButton()}</header><div id="flow" class="learn-flow">
    <section class="quiz-card">
      <div><b>${progress(db).quiz?'今日挑战完成':'今日接话挑战'}</b>
        <p>${progress(db).quiz?`答对 ${progress(db).score||0} / 3 题`:'3 个场景，选出最地道的回击'}</p>
        ${btn('challenge',progress(db).quiz?'再练一次':'开始挑战','','challenge-link')}</div>
      <div class="big-fire">${ico('fire',92)}</div>
    </section>
    <section class="task-list">${taskList()}</section>
    <div class="task-title"><b>今日神评</b>${btn('shuffle',ico('retry',16)+' 换一句')}</div>
    ${lineItem(p,n)}
    ${db.saved.length?btn('review',`<b>盖住英文，试着说一遍</b><span>复习 ${db.saved.length} 句 ${ico('next',15)}</span>`,'','review-link'):''}
    </div>`+nav();
}
function showTasks(){
  const now=new Date(),state=progress(db),l=level(db.xp);
  modal('tasks','每日打卡',`<div class="days">
    <h2>连续 ${streak(db)} 天</h2>
    <div class="week">${Array.from({length:7},(_,i)=>{
      const d=new Date(now);d.setDate(now.getDate()-6+i);
      const on=progress(db,localDate(d)).check;
      return `<span class="${on?'on':''}">${i===6?'今天':d.getMonth()+1+'/'+d.getDate()}<b>${on?ico('check',17):'·'}</b></span>`;
    }).join('')}</div></div>
    <div class="task-list">${taskList()}</div>
    <p class="level-caption">Lv.${l+1} ${ranks[l][1]} · ${db.xp} XP</p>
    <p class="soft">${ranks[l+1]?`还差 ${ranks[l+1][0]-db.xp} XP 升为「${ranks[l+1][1]}」`:'最高等级已达成'}</p>`);
}
function checkIn(){
  const msg=earn(db,'check');
  save(msg);draw(true);showTasks();
}
function challenge(){
  dismiss();const day=localDate();
  modal('quiz','每日挑战','', 'full',()=>draw(true));
  const root=$('.full');root.innerHTML='';
  window.startChallenge({root,day,done:!!progress(db,day).quiz,onClose:dismiss,onFinish(score){
    if(progress(db,day).quiz)return;
    const msg=earn(db,'quiz',day);db.days[day].score=score;save(msg);
  }});
}
let review={};
function reviewLines(fresh=false) {
  if(fresh)review={list:savedLessons(),i:0,again:0};
  const {list,i,again}=review;
  const item=list[i];
  if(!item){
    modal('review','复习完成',`<div class="empty"><h2>${i-again} 句都过了一遍</h2><p>其中 ${again} 次选择了再练。</p>${btn('dismiss','完成','','primary')}</div>`);return;
  }
  modal('review','好句回想',`<small>${i+1} / ${list.length}</small><h2 class="question">${esc(item.comment.zh)}</h2>
    ${btn('reveal','看英文','','primary')}<div id="solution" hidden>
     <h3>${esc(item.comment.en)}</h3><p>${esc(item.comment.lesson.tip)}</p>
     <div>${btn('speakItem',ico('play',18)+'听原句',item.key)}${btn('reviewAgain','再练一次','','outline')}${btn('remember','记住了','','send')}</div></div>`);
}
function inbox(){
  const list=db.messages;
  return `<header class="learn-head"><h2>消息</h2>${unread()?btn('markAll','全部已读','','soft'):''}</header>
   <div id="flow" class="inbox">${list.map((m,i)=>{
      const post=getPost(m.id), c=messagesFor(post)[m.n],orig=messagesFor(post)[c.to];
      return btn('message',`${ava(c.p,44)}<span><b>${who(c.p)}${m.read?'':'<i class="dot"></i>'}</b><small>回复了你的评论 · ${elapsed(m.time)}</small>
        <p>${esc(c[db.detailLang])}</p><small>${esc(orig.zh||'附件')}</small></span>${post.pics[0]?pic(post.pics[0]):''}`,i,'message');
    }).join('')||empty('你发言后，楼里的接话会出现在这里','home','去逛评论区')}</div>`+nav();
}

let importing=null;
const validFile=file=>/^image\/(?:png|jpeg|webp|gif)$/.test(file.type)&&file.size<=20*1024*1024;
function importSheet(text=''){
  const files=[];
  modal('import','导入帖子',`
    <textarea id="raw" rows="4" maxlength="4000" placeholder="粘贴想回的原话、分享文案或链接…" aria-label="原话、分享文案或链接">${esc(text)}</textarea>
    <div id="queue"></div>
    <div class="upload-line">${btn('album',ico('image',25)+'选截图')}${btn('clipboard',ico('paste',23)+'从剪贴板粘贴')}</div>
    <input type="file" multiple id="album" accept="image/png,image/jpeg,image/webp,image/gif" hidden>
    <small id="dropzone">截图也可以直接粘贴或拖入 · 最多 12 张</small>
    <p class="import-info">原文和截图只存在这台设备上。链接可作为出处保留。</p>
    ${btn('createLocal','开始练习','','primary')}`,'importer',()=>{
      for(const f of files)URL.revokeObjectURL(f.url);
      importing=null;
    });
  importing={files};
  $('#album').onchange=e=>{queueFiles(e.target.files);e.target.value='';};
  const zone=$('.importer');
  zone.ondragover=e=>{e.preventDefault();zone.classList.add('dragging');};
  zone.ondragleave=()=>zone.classList.remove('dragging');
  zone.ondrop=e=>{e.preventDefault();zone.classList.remove('dragging');queueFiles(e.dataTransfer.files);};
}
function queueFiles(files){
  if(!importing||importing.busy)return;
  let skipped=0;
  for(const file of files){
    if(!validFile(file)||importing.files.length>=12){skipped++;continue;}
    importing.files.push({file,url:URL.createObjectURL(file)});
  }
  if(skipped)toast(`已跳过 ${skipped} 张，最多 12 张，每张 20 MB 以内`);
  $('#queue').innerHTML=importing.files.map(({url},i)=>`<div><img src="${url}" alt="截图 ${i+1}">${btn('discardFile',ico('close',16),i,'','移除截图')}</div>`).join('');
}
async function pasteFromBoard(){
  const pending=importing;
  try {
    if(!navigator.clipboard)throw Error();
    if(navigator.clipboard.read){
      const list=await navigator.clipboard.read();if(pending!==importing)return;
      for(const item of list){
        const img=item.types.find(type=>type.startsWith('image/'));
        if(img){
          const file=await item.getType(img);if(pending===importing)queueFiles([file]);
        }else if(item.types.includes('text/plain')){
          const text=await (await item.getType('text/plain')).text();
          if(pending===importing)$('#raw').value=($('#raw').value+text).slice(0,4000);
        }else throw Error();
      }
    }else{
      const text=await navigator.clipboard.readText();
      if(pending===importing)$('#raw').value=($('#raw').value+text).slice(0,4000);
    }
  }catch{if(pending===importing){$('#raw').focus();toast('请长按输入框粘贴，电脑可按 ⌘ V 或 Ctrl V');}}
}
document.addEventListener('paste',e=>{
  const images=[...(e.clipboardData?.files||[])].filter(f=>f.type.startsWith('image/'));
  if(!images.length)return;
  if(currentModal==='compose'){e.preventDefault();return addCommentImage(images[0]);}
  if(!currentModal&&route.name==='home')importSheet();
  if(currentModal==='import'){e.preventDefault();queueFiles(images);}
});
async function createLocal(){
  const job=importing, text=$('#raw').value.trim();
  const shared=text.match(/#post\/([a-z]+)\s*$/);
  if(shared&&builtins.some(p=>p.id===shared[1]))return openPost(shared[1]);
  if(!job||job.busy)return;
  if(!job.files.length&&!text.replace(/https?:\/\/\S+/g,'').trim())return toast(text?'请再贴一句原话或截图，链接只作出处':'先贴一句话或一张截图');
  job.busy=true;const keys=[];
  const b=$('[data-act="createLocal"]');b.disabled=true;b.textContent='保存中…';
  try {
    for(const {file} of job.files){
      const img=new Image();img.src=URL.createObjectURL(file);
      try{await img.decode();} finally{URL.revokeObjectURL(img.src);}
      keys.push(await storeFile(file)); if(importing!==job){await dropFiles(keys);return;}
    }
    const p=makeImport(text,keys);
    db.custom.unshift(p);
    if(!persist()){db.custom.shift();throw Error();}
    openPost(p.id);
  }catch{
    dropFiles(keys).catch(()=>{});job.busy=false;b.disabled=false;b.textContent='开始练习';
    if(importing===job)errorFile();
  }
}
function share(){
  const p=current();
  if(p.local)return modal('local','私人练习',`<div class="options">${btn('removeImport','删除这次导入',p.id,'red')}</div>`);
  const url=location.origin+location.pathname+'#post/'+p.id;
  modal('share','分享这篇帖子',`<p>${esc(p.zh)}</p><input class="share-link" aria-label="分享链接" value="${esc(url)}" readonly>
    <div class="options">${btn('copy',ico('copy',18)+'复制链接')}${navigator.share?btn('sendShare',ico('share',18)+'分享给朋友'):''}
    ${btn('dislike',ico('meh',18)+'不感兴趣',p.id)}</div>`);
}
function toggleHome(tab){
  if(route.name===tab&&tab!=='home'){$('#flow').scrollTop=0;return;}
  go(tab==='home'?homeRoute():{name:tab},true);
}
function learnFromHome(){
  const i=Number(localDate().slice(-2))%order.length;
  lesson(order[i],0);
}
const splitKey=key=>[key.split(':')[0],+key.split(':')[1]];
const actions={
  bullets:()=>{db.floatingComments=!db.floatingComments;save();draw(true);},
  dismiss,back,home:()=>toggleHome('home'),learn:()=>toggleHome('learn'), tab:toggleHome,
  open:val=>openPost(val),origin:val=>openPost(...splitKey(val)),search:()=>go({name:'search',query:''},route.name==='search'),
  term:val=>{route.query=val;route.scroll=0;draw();},
  topic:val=>go({name:'search',query:val}),
  channels:()=>modal('tags','全部频道',`<div class="cloud">${tags.map(t=>btn('tag',t,t,route.filter===t?'red':'')).join('')}</div>`),
  feedLang:()=>{db.lang=db.lang==='en'?'zh':'en';save();draw(true);},
  top:val=>{route.top=val;route.scroll=0;route.filter='推荐';draw();},
  tag:val=>{dismiss();route.filter=val;route.scroll=0;draw();},
  like:val=>{flip(db.favorites,val);save();draw(true);},
  postLike:val=>actions.like(val),
  postStar:val=>{save(flip(db.stars,val)?'已收藏到「我」':'已取消收藏');draw(true);},
  sort:()=>{route.latest=!route.latest;draw(true);toast(route.latest?'按最新回复排序':'按热度排序');},
  follow:val=>{
    const on=flip(db.follows,+val);save(on?'已关注':'取消关注');
    if(currentModal==='friends')actions.friends();else draw(true);
  },
  person:val=>+val===38?go({name:'me'}):go({name:'person',person:+val}),
  dislike:val=>{if(!db.muted.includes(val))db.muted.push(val);save('不再推荐这篇帖子');dismiss();go(homeRoute(),true);},
  unmute:val=>{flip(db.muted,val);save('已恢复');actions.muted();},
  muted:()=>modal('muted','不感兴趣',db.muted.length?`<div class="options">${db.muted.map(id=>btn('unmute',`<span>${esc(getPost(id).zh)}</span><b class="red">恢复</b>`,id)).join('')}</div>`:empty('没有隐藏的帖子','')),
  friends:()=>modal('friends','我的关注',db.follows.length?db.follows.map(x=>profileRow(x,places[x])).join(''):empty('关注作者后可以在这里找到他们')),
  language:()=>{
    const flow=$('#flow'),top=flow.getBoundingClientRect().top;
    const visible=$$('.comment').find(c=>c.getBoundingClientRect().bottom>top+20);
    const y=visible?.getBoundingClientRect().top;
    const id=visible&&y<flow.getBoundingClientRect().bottom?visible.id:null;
    db.detailLang=db.detailLang==='en'?'zh':'en';invert.clear();silence();save();draw(true);
    if(id)$('#flow').scrollTop+=$('#'+id).getBoundingClientRect().top-y;
  },
  trans:n=>translation(+n),
  expand:n=>{
    const key=current().id+':'+n;
    if(expanded.has(key))expanded.delete(key);else expanded.add(key);
    const anchor=$('#group'+n),before=anchor.getBoundingClientRect().top;
    $('#comments').innerHTML=comments(current());fillFiles($('#comments'));
    if(!expanded.has(key)&&before<0)anchorFor(n)?.scrollIntoView({block:'start'});
  },
  locate:n=>focusComment(+n),
  heart:n=>markVote(+n,true),downVote:n=>markVote(+n,false),
  jump:()=>$('#discussion').scrollIntoView({block:'start',behavior:'smooth'}),
  zoom:file=>modal('zoom','查看原图',btn('dismiss',pic(file,'图片'),'','zoom-image','关闭大图'),'zoom'),
  memeZoom:n=>modal('zoom','表情包',meme(+n,true),'zoom'),
  slide:n=>$('#slides').scrollTo({left:Number(n)*$('#slides').clientWidth,behavior:'smooth'}),
  listen:(n,b)=>{
    const p=current(),row=messagesFor(p)[n];
    if(row.audio)return playClip(row.audio,b);
    say(row.en,'en',b);
  },
  compose:()=>compose(),reply:n=>compose(+n),uncouple:()=>{delete getDraft().to;compose();},
  talk:voiceMenu,dictate,record,hearDraft:(_,b)=>playClip(getDraft().audio,b),
  attach:()=>currentModal==='compose'?$('#commentImg').click():compose(null,'attach'),
  clearMedia:()=>{clearAttachment();attachment();},
  emoji:emojis, symbol:insertAt,
  addMeme:n=>{clearAttachment();getDraft().meme=+n;attachment();$('#extras').hidden=true;},
  phrase:suggestPhrase,hidePhrase:()=>$('#hint').hidden=true,
  insertPhrase:()=>{insertAt($('#hint p').textContent);$('#hint').hidden=true;},
  submit:send,
  lesson:n=>lesson(current().id,+n),
  studyLine:key=>lesson(...splitKey(key)),
  toNote:key=>lesson(...splitKey(key),true),
  useLine,
  note:()=>{$('#notes').hidden=false;$('#noteText').focus();},
  keepNote:key=>{
    const text=$('#noteText').value.trim();
    if(text)db.notes[key]=text;else delete db.notes[key];
    save(text?'已存到「我 · 笔记」':'已清空这条笔记');
  },
  saveLine:(key,b)=>{
    const add=flip(db.saved,key);save(add?'已收藏到「好句」':'已取消收藏');
    if(currentModal==='lesson')b.outerHTML=saveButton(key);else draw(true);
  },
  read:(n,b)=>say(getPost(lessonRef.id).comments[n].en,'en',b),
  readAlt:(kind,b)=>say(getPost(lessonRef.id).comments[lessonRef.n].lesson[kind],'en',b),
  slow:(n,b)=>say(getPost(lessonRef.id).comments[n].en,'en',b,true),
  speakItem:(key,b)=>{const [id,i]=splitKey(key);say(getPost(id).comments[i].en,'en',b);},
  coach:()=>coach(),coachLine:n=>coach(+n),quickAsk:askCoach,
  myPanel:val=>{route.panel=val;route.scroll=0;draw();$('.my-tabs .on')?.scrollIntoView({block:'nearest',inline:'nearest'});},
  editProfile,settings,
  about:()=>modal('about','不服来 Say',`<div class="about"><img src="mark.svg" alt="" width="50" height="50"><h2>这话，我有意见。</h2>
   <p>在双语评论区练习用英语表达观点。人物、对话和情节为练习创作，与照片中的人物无关。</p><p>发言、导入内容和练习进度仅保存在当前浏览器，清除网站数据后会丢失。</p>
   <a href="assets/pics/SOURCES.md" target="_blank" rel="noopener">配图来源</a> · <a href="assets/faces/SOURCES.md" target="_blank" rel="noopener">头像和表情来源</a></div>`),
  tasks:showTasks,
  task:id=>{
    if(id==='check')return checkIn();
    if(id==='study')return learnFromHome();
    if(id==='quiz')return challenge();
    openPost(db.visits.find(id=>getPost(id))||order[0],0);
  },
  challenge,shuffle:()=>{route.pick=(route.pick||0)+1;draw(true);},
  review:()=>reviewLines(true),
  reveal:(_,b)=>{b.hidden=true;$('#solution').hidden=false;},
  remember:()=>{review.i++;reviewLines();},
  reviewAgain:()=>{review.list.push(review.list[review.i]);review.i++;review.again++;reviewLines();},
  message:n=>{const m=db.messages[n];m.read=true;save();openPost(m.id,m.n);},
  markAll:()=>{db.messages.forEach(m=>m.read=true);save('消息已全部读完');draw(true);},
  import:()=>importSheet(),album:()=>$('#album').click(),clipboard:pasteFromBoard,
  discardFile:n=>{if(importing.busy)return;const [f]=importing.files.splice(n,1);URL.revokeObjectURL(f.url);queueFiles([]);},
  createLocal,removeImport:id=>modal('confirm','删除这次导入？',`<p>这条帖子的截图、评论和关联笔记会一并删除。</p><div class="options">${btn('confirmDelete','确认删除',id,'red')}${btn('dismiss','取消')}</div>`),
  confirmDelete:id=>{
    const p=getPost(id);if(!p?.local)return;
    const keys=removeLocal(p);
    if(drafts[id]){keys.push(...[drafts[id].media,drafts[id].audio].filter(Boolean));delete drafts[id];}
    dropFiles(keys).catch(()=>toast('部分本地附件未能删除'));
    go({name:'me',panel:'导入'},true);toast('已删除');
  },
  share,
  copy:async()=>{
    const input=$('.share-link');
    try{await navigator.clipboard.writeText(input.value);dismiss();toast('链接已复制');}catch{input.focus();input.select();toast('长按即可复制链接');}
  },
  sendShare:async()=>{try{await navigator.share({title:current().zh,url:$('.share-link').value});dismiss();}catch(e){if(e.name!=='AbortError')toast('请复制分享链接');}}
};
function anchorFor(n){return $('#group'+n);}
document.addEventListener('click',event=>{
  const b=event.target.closest('[data-act]');if(!b||b.disabled||b.closest('[inert]'))return;
  $('#notice').hidden=true;
  const act=actions[b.dataset.act];if(act)act(b.dataset.val,b);
});
document.addEventListener('input',event=>{
  if(event.target.id!=='query')return;
  route.query=event.target.value;$('#flow').innerHTML=results(route.query);$('#flow').scrollTop=0;fillFiles(page);
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if(currentModal)dismiss();else if(route.name==='post'||route.name==='search'||route.name==='person')back();
  }
  if(e.key==='Tab'&&!overlay.hidden){
    const list=$$('.sheet button,.sheet textarea,.sheet input,.sheet a',overlay).filter(b=>!b.disabled&&b.getClientRects().length);
    const first=list[0],last=list.at(-1);
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
  }
});
window.addEventListener('pagehide',()=>{silence();stopInput();});
if(window.visualViewport){
  const resize=()=>{
    const v=window.visualViewport;
    const keyboard=innerWidth<=520&&innerHeight-v.height>100&&v.scale<1.1;
    document.documentElement.style.setProperty('--keyboard',keyboard?`${v.height}px`:'100dvh');
    document.documentElement.style.setProperty('--offset',keyboard?`${v.offsetTop}px`:'0px');
  };
  window.visualViewport.addEventListener('resize',resize);window.visualViewport.addEventListener('scroll',resize);
}
const permalink=location.hash.slice(6);
if(location.hash.startsWith('#post/')&&builtins.some(p=>p.id===permalink))route={name:'post',id:permalink,scroll:0};
history.replaceState({route},'',location.href);
draw();
