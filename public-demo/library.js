'use strict';
// All authored content stays local. Personal progress is separate from media blobs.
const names = [
  '小鱼不吃香菜','故里.','芝士莓莓🧀','啵啵冰（出卡版）','咕噜咕噜','林深时','m_七七','打工小狗',
  'momo','首尔不下雪','不吃葱谢谢','拾叁','心软的神🍊','7^','好大一只鸭','April_',
  'Suki','大王叫我来巡山','想去海边躺会儿','Yuuu_','猫猫侠','无糖豆浆（戒糖失败版）','退堂鼓一级选手','11:11',
  '有在听吗','嘎嘎就是我','TuT','睡不醒啊啊啊啊啊','一只耳机','张.','三三','小熊。',
  'momo','🥥','再看一集就睡','啊对对对','海盐冰美式','土豆丝卷饼','一颗脆桃'
];
const places = ['广东','重庆','浙江','江苏','上海','四川','福建','山东','北京','湖北','美国','上海','广东','安徽','湖南','天津','河南','四川','浙江','陕西','北京','云南','韩国','辽宁','湖北','江苏','福建','广西','上海','山东','广东','浙江','河南','山西','江苏','重庆','北京','湖南'];
const mediaInfo = {
  airport: ['粉圈',13800,806,'1小时前', ['机场里等候的人群','机场到达大厅'], '4 / 5'],
  skin: ['游戏',3702,553,'昨天 23:17',['正在手机上挑选游戏角色'],'4 / 5.2'],
  show: ['综艺',8243,1014,'昨天 21:55',['一桌冒着热气的鸳鸯锅','朋友聚餐的餐桌'],'1 / 1.08'],
  date: ['粉圈',5788,72,'2小时前',['雨夜街头共撑一把伞的背影'],'3 / 4'],
  cat: ['生活',2641,126,'3小时前',['面对面包和咖啡，坐在餐桌前的小猫'],'1 / 1.06'],
  concert: ['现场',23600,1582,'38分钟前',['前排举起手机挡住舞台','从后排看过去的现场'],'3 / 4'],
  chart: ['粉圈',955,206,'4小时前',['灯光下的舞台剪影'],'3 / 4'],
  office: ['职场',6219,582,'昨天 09:41',['上海，夜晚开着笔记本电脑的房间'],'1 / 1.05']
};
// Additional voices are intentionally uneven: lurkers, side arguments, OP and photo replies.
const sideThreads = {
  airport:[
    [18,6,'包退不包接是吧','Money back, no pickup guaranteed 💀',483],
    [33,3,'我妈直接问我打车回来多少钱','mine just asks how much a cab would be',802],
    [0,11,'我朋友就在这楼里 你自己问她吧','She’s in these replies. Ask her yourself.',248],
    [23,15,'？？？到底哪位，我重新爬一遍','WHICH ONE. going back to the top rn',155],
    [30,null,'等下，机场不是公共场所吗？','Wait, isn’t the airport a public place?',76],
    [12,17,'机场是啊，订票信息可不是','The building is public. His booking isn’t.',944],
    [27,18,'这条怎么在这么下面','how is this so far down',41],
    [32,null,'有没有人和我一样是从十八块那条来的','anyone else here from the 18 yuan comment',222,0],
    [34,20,'举手🙋‍♀️','present 🙋‍♀️',38]
  ],
  cat:[
    [10,12,'这个表情明显在等自己的那份','That’s the face of a guy waiting for his plate.',534,0],
    [30,13,'餐具呢？给我们小猫摆上','Where’s his cutlery? Set the table properly.',216],
    [18,10,'已按爪印，拒绝执行。','Signed with a paw print. Still won’t comply.',786],
    [37,null,'我妈不让它上桌，然后给它单独买了个小餐桌','My mom banned him from the table. Then she bought him his own little one.',84],
    [4,16,'蹲个链接','link pls',6]
  ],
  concert:[
    [9,3,'协同拍摄哈哈哈哈哈哈','collab of the year 😭',592],
    [18,8,'所以买的票是座位还是站票','serious question, seated or standing?',53],
    [8,14,'内场第一排后面第无数排','front row if you ignore every row in front of me',435],
    [12,null,'我拍的唯一一张清楚的照片是散场出口','The only clear pic I got was the exit sign.',1651],
    [25,16,'拿来当壁纸，提醒自己下次买看台','Make it your wallpaper. A reminder to buy seats in the stands next time.',394],
    [36,17,'看台也有手机😭','we have phones up here too 😭',195],
    [19,null,'中间那一片真的……给你们看看我的视角','The middle section though… here’s my view.',319,null,'concert2'],
    [5,19,'我在这个角度甚至找到了自己','I can literally see myself in this one.',82],
    [16,20,'两位网友现在成同事了','You two are coworkers now.',27],
    [26,6,'至少别带平板行吗😭','Can we at least agree to leave the tablets at home 😭',608],
    [13,22,'有平板？？？','TABLETS???',117,2]
  ],
  show:[
    [23,12,'从她下虾滑开始看','Start when she puts the shrimp balls in.',189],
    [10,13,'虾滑已经是这档节目的时间单位了吗','are we measuring time in shrimp balls now',317],
    [34,14,'一颗之前她们还是好朋友','One shrimp ball ago they were still besties.',241,3],
    [11,null,'我要是当事人，先抢过手机再说。','I’d have grabbed the phone first.',74],
    [29,16,'然后热搜就叫当众抢手机','And now the headline is “Phone snatched at dinner.”',809],
    [11,17,'行 我也先去捞虾滑','fine. shrimp balls first then',170]
  ],
  date:[[20,12,'戴眼镜那张！！','the one with glasses!!!',56],[3,13,'晚了，我妈说那张最好看，不许我卖','Too late, my mom says that’s the best one and won’t let me sell it.',318,1]],
  office:[
    [14,12,'最终版2（新）_这个才是.docx','FINAL_v2_NEW_THIS_ONE.docx',1190],
    [22,13,'再改个后缀 明天又能开一场会','Change the extension and we’ve got tomorrow’s meeting sorted.',345],
    [23,4,'我怕设置完老板天天给我发早安','I’d be getting a good morning text from my boss every day.',109],
    [33,null,'我周末就把工作软件卸了，周一再装回来','I uninstall the work app on Friday and download it again on Monday.',105],
    [10,16,'我连密码都记不住 算了','I don’t even remember my password. Never mind.',65],
    [7,10,'明早麻烦坐主位谢谢','Head of the table tomorrow, please.',227],
    [21,5,'学到了，今晚就用','taking notes for tonight',89,0]
  ],
  chart:[[25,12,'周末打第二份工，卖小卡','Weekends are for the side hustle. Selling photocards.',157]],
  skin:[
    [16,10,'首周还有券呢姐','and we had coupons that week 😭',207],
    [25,13,'别说了我没领到','don’t remind me. I missed those.',82],
    [12,12,'人可以不上号 票必须到位','Offline for a year. Still doing my civic duty.',335],
    [7,null,'不是，皮肤能返场，上赛季的队友能退货吗','Okay but if skins can come back, can I return my teammates?',484,1],
    [20,16,'不支持七天无理由','Sorry, all sales are final.',143],
    [1,16,'这票我跟你投','now THAT gets my vote',67],
    [14,7,'让你姐看见这条她该卸载了','If your sister sees this she’s uninstalling.',94]
  ]
};
const builtins = window.THREADS.map((post,p) => {
  const [category, likes, stars, when, alt, aspect] = mediaInfo[post.id];
  const extra=sideThreads[post.id].map(([p,to,zh,en,likes,meme,image])=>({p,to,zh,en,likes,meme,media:image?'assets/pics/'+image+'.jpg':null}));
  return {...post, p, category, likes, stars, when, alt, aspect, comments:post.comments.concat(extra), pics: alt.map((_,i) => `assets/pics/${post.id}${i?i+1:''}.jpg`)};
});
const order = ['airport','cat','skin','concert','show','date','chart','office'];
const practice = {
  comments:[
    {p: 22, likes: 0,zh:'等下，咱先把前因后果捋清楚。', en:'Hang on. What led up to this?', lesson:{
      key:'What led up to this?', why:'想质疑一段断章取义的说法，可以先把时间往前拉。对方得交代前因，你也不用急着站队。',
      tip:'lead up to 指一连串事情最终引出某个结果。用过去式 led，读音和 red 押韵。', copy:'Hold up. What happened right before this?',counter:'Would more context actually change your mind?'}},
    {p:24,to:0,likes:0,zh:'我也想听完整版👂',en:'I need the full story too 👀'},
    {p:9,likes:0,zh:'评论区先别急着站队吧。',en:"Maybe hear both sides before picking one?",lesson:{
      key:'hear both sides',why:'让人先听另一边怎么说，语气里有一丝“先别急”。',tip:'Maybe + 动词原形，在随意的对话里常用来给带刺的建议。',copy:'Maybe check the facts before jumping in?', counter:"I've heard both sides. I still disagree."}}
  ],
  reactions:[{zh:'好，接着讲👂',en:"Okay, I'm listening 👀"},{zh:'楼里有不同看法吗',en:'Anyone here see it differently?'},{zh:'我先蹲在这里',en:"I'm just here for the replies 🍿"}]
};
const ranks = [[0,'吃瓜新手'],[20,'接梗选手'],[60,'犀利嘴替'],[140,'毒舌高手'],[300,'反击大师'],[600,'金句制造机']];
const tasks = [
  ['check','每日打卡',5,'日历'],['study','拆解一句神评',5,'灵感'],['respond','发一条英文评论',10,'接话'],['quiz','完成每日挑战',15,'闯关']
];
const storageKey = 'say-back:practice:4';
const initial = () => ({
  nickname:names[38],face:38, history:{}, custom:[], saved:[], notes:{}, stars:[], favorites:[], follows:[], muted:[], down:[],
  messages:[], days:{}, visits:[], lang:'zh', detailLang:'en', xp:0, floatingComments:true, hints:{}
});
function localDate(d = new Date()){
  return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
}
function progress(store, day = localDate()) { return store.days[day] || {}; }
function level(xp){return ranks.reduce((n,v,i)=>xp>=v[0]?i:n,0);}
function streak(store, now=new Date()) {
  let day = new Date(now), total=0;
  if(!progress(store,localDate(day)).check) day.setDate(day.getDate()-1);
  while(progress(store,localDate(day)).check) { total++; day.setDate(day.getDate()-1); }
  return total;
}
function earn(store, task, day = localDate()){
  const entry=store.days[day] ??= {};
  if(entry[task]) return '';
  const [id,title,xp] = tasks.find(t=>t[0]===task);
  entry[id]=true;
  let gain = xp;
  if(tasks.every(t=>entry[t[0]]) && !entry.completed) {entry.completed=true;gain+=10;}
  const from=level(store.xp);
  store.xp+=gain;
  const current=level(store.xp);
  return `${gain>xp?'今日全勤':task==='check'?'打卡成功':title} +${gain} XP${from!==current?' · 升级为'+ranks[current][1]:''}`;
}
function fromStorage(){
  try {return {...initial(),...JSON.parse(localStorage.getItem(storageKey)||'{}')};}catch{return initial();}
}
const db = fromStorage();
function persist() {
  try{localStorage.setItem(storageKey,JSON.stringify(db));return true;}
  catch {return false;}
}
function flip(list,id){
  const at=list.indexOf(id);
  if(at<0)list.unshift(id);else list.splice(at,1);
  return at<0;
}
function getPost(id) {
  return builtins.find(x=>x.id===id) || db.custom.find(x=>x.id===id);
}
function messagesFor(post) {return post.comments.concat(db.history[post.id]||[]);}
function parentRoot(comments,n){
  while(comments[n]?.to!=null && comments[n].to>=0 && comments[n].to<n) n=comments[n].to;
  return n;
}
// Follow-ups to the two modeled moves per highlighted comment. Free text gets a topic reaction.
const comebacks={
  airport:[
    ['第一句就给我笑醒了，真成快递了','So now we’re shipping idols? 😭'],
    ['那就更不是偶遇了呀，他知道你要来吗','Exactly. Did he know you were coming?'],
    ['对，钱最后还是进了卖行程的人口袋','Right. Guess who got paid either way.'],
    ['工作室公开邀请的场合我觉得可以，航班号可不是邀请函。','If his team invites fans, sure. A flight number isn’t an invitation.']
  ],
  skin:[
    ['抢先体验三年还不够啊','Three years is a pretty good head start.'],
    ['投票当然可以，那我也投我的咯','Cool. Then I’m voting too.'],
    ['预购码应该单独送个颜色的','Preorders should’ve had their own color.'],
    ['早知道买的是抢先体验我就等打折了','If I’d known it was early access, I’d have waited for a sale.']
  ],
  show:[
    ['下一秒就切到大家愣住的表情，导演你是懂的','And straight to the shocked faces. Classic.'],
    ['哪段？我想倒回去看看','Timestamp? I wanna go back and see that.'],
    ['这桌唯一好笑的是那颗虾滑','The shrimp ball was the only funny thing at that table.'],
    ['那不就是最后那条过界了吗','So the last text was where she drew the line.']
  ],
  date:[
    ['静音真的很好用，我的首页终于正常了','Muting him fixed my entire feed.'],
    ['回忆可以留着，续费可以先停了','Keep the memories. Cancel the subscription.'],
    ['同意，谁还没脱过粉啊','Exactly. We’ve all moved on from someone.'],
    ['行，这么一说确实是我想多了','Fair. I might’ve read too much into that.']
  ],
  cat:[
    ['狗狗表示你倒是问问我想不想舔','The dog would like a say in this.'],
    ['坐床边！为什么每个人都在问拖鞋！！','ON THE EDGE. Why is everyone asking about the slippers?'],
    ['凌晨三点挠门的声音我都听到了','I can hear the 3 a.m. scratching already.'],
    ['他律师说签的时候没戴眼镜','His lawyer says he wasn’t wearing his glasses.']
  ],
  concert:[
    ['旁边那位还当场修起图了','The girl next to me was editing pics mid-show.'],
    ['椅子上的也下来，问题解决了','They can get off the chairs too. Problem solved.'],
    ['怕迷路哈哈哈哈','In case I got lost, obviously.'],
    ['原来我才是来错场的人','Oh so I’m the one at the wrong event 😭']
  ],
  chart:[
    ['待会儿该把财报也掏出来了','The quarterly earnings call is up next.'],
    ['那我听你讲讲哪段最好听','Okay, which part keeps you coming back?'],
    ['我妈循环了三天，去哪里领粉籍','My mom’s had it on repeat for three days. Where’s her fan card?'],
    ['那咱俩没吵在一个点上','Ah, we’re arguing about two different things.']
  ],
  office:[
    ['工资还知道准点下班呢','At least the paycheck clocks out on time.'],
    ['改文件名，到底是哪儿紧急了？','What exactly was urgent about a file name?'],
    ['合同里没有，早会上刚加的','It’s not in there. They added it at the morning meeting.'],
    ['那我提前通知一下，九点之后我不在线','Here’s a heads-up. I’m offline after nine.']
  ]
};
function contextualReaction(post,draft,rows){
  if(!comebacks[post.id])return;
  const clean=s=>s.toLowerCase().replace(/[\s.,;?!'’“”]/g,'');
  const sent=clean(draft.text);
  const matches=post.comments.filter(c=>c.lesson);
  for(const [i,{lesson,p}] of matches.entries()){
    const counter=clean(lesson.counter);
    const reply=sent.includes(counter);
    if(!reply&&!sent.includes(clean(lesson.copy)))continue;
    const [zh,en]=comebacks[post.id][i*2+Number(reply)];
    if(rows.some(c=>c.en===en))return;
    return {zh,en,p:reply?p:[9,21,34,13,24,33,14,30][post.p]};
  }
}
function addReply(post,draft){
  const history=db.history[post.id] ??= [];
  const n=post.comments.length+history.length, time=Date.now();
  const to=draft.to;
  const row={p:38,own:true,time,zh:draft.text,en:draft.text,to,media:draft.media,meme:draft.meme,audio:draft.audio,duration:draft.duration,likes:0};
  const options=post.reactions;
  const i=history.filter(x=>x.own).length;
  const reaction={...options[i%options.length],to:n,time,likes:0,p:[17,21,29,24,37,14,10,11][(post.p+i)%8]};
  Object.assign(reaction,contextualReaction(post,draft,history));
  history.push(row,reaction);
  db.messages.unshift({id:post.id,n:n+1,time,read:false});
  db.hints[post.id]=true;
  return n;
}
function savedLessons(){
  return db.saved.map(key=>{
    const [id,n]=key.split(':');const post=getPost(id);
    return {post,n:Number(n),key,comment:post?.comments[n]};
  }).filter(x=>x.comment?.lesson);
}
function recordOfMe() {
  return Object.entries(db.history).flatMap(([id,rows])=>{
    const post=getPost(id);
    return post?rows.map((c,i)=>({post,c,n:post.comments.length+i})).filter(x=>x.c.own):[];
  }).sort((a,b)=>b.c.time-a.c.time);
}
function makeImport(text, files) {
  const first=text.split('\n')[0].trim();
  const title=first.length>42?first.slice(0,42)+'…':first||'我的截图练习';
  const body=text===title?'':text;
  return {...practice,id:'local-'+crypto.randomUUID(),p:38,local:true,zh:title,en:title,bodyZh:body,bodyEn:body,tags:[],when:Date.now(),
    category:'导入',likes:0,stars:0,pics:files,alt:files.map((_,n)=>`第 ${n+1} 张截图`),aspect:'4/5'};
}
function removeLocal(post) {
  if(!post?.local) return;
  const id=post.id;
  const mediaKeys=post.pics.concat((db.history[id]||[]).flatMap(x=>[x.media,x.audio]).filter(Boolean));
  db.custom=db.custom.filter(p=>p.id!==id);
  db.messages=db.messages.filter(m=>m.id!==id);
  delete db.history[id];delete db.hints[id];
  for(const key of ['stars','visits','favorites','down','saved','muted']) db[key]=db[key].filter(k=>k!==id && !k.startsWith(id+':'));
  for(const k of Object.keys(db.notes))if(k.startsWith(id+':'))delete db.notes[k];
  persist();
  return mediaKeys;
}
// Blob URLs live for one page lifetime. Only opaque IDs are saved in the activity log.
let database;
const mediaURLs=new Map();
function openFiles(){
  if(!database)database=new Promise((resolve,reject)=>{
    const req=indexedDB.open('say-practice-media',1);
    req.onupgradeneeded=()=>req.result.createObjectStore('files');
    req.onsuccess=()=>resolve(req.result);
    req.onerror=()=>reject(req.error);
  });
  return database;
}
async function fileOp(method,key,data) {
  const database=await openFiles();
  return new Promise((resolve,reject)=>{
    const tx=database.transaction('files',method==='get'?'readonly':'readwrite');
    const table=tx.objectStore('files');
    const op=method==='put'?table.put(data,key):table[method](key);
    tx.oncomplete=()=>resolve(op.result);
    tx.onabort=()=>reject(tx.error);
  });
}
async function storeFile(blob) {
  const key='asset-'+crypto.randomUUID();
  await fileOp('put',key,blob);
  mediaURLs.set(key,URL.createObjectURL(blob));
  return key;
}
async function mediaURL(key){
  if(!key.startsWith('asset-'))return key;
  if(!mediaURLs.has(key)){
    const blob=await fileOp('get',key);
    if(!blob)throw Error('没有找到这个文件');
    if(!mediaURLs.has(key)) mediaURLs.set(key,URL.createObjectURL(blob));
  }
  return mediaURLs.get(key);
}
async function dropFiles(keys){
  for(const key of keys){
    if(mediaURLs.has(key)){URL.revokeObjectURL(mediaURLs.get(key));mediaURLs.delete(key);}
    await fileOp('delete',key);
  }
}
