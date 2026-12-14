(() => {
'use strict';
const $=s=>document.getElementById(s);
const owner='SlumberMin';
const projects=new Map([
 ['Minds',['ai','bot','基于 React 和 Rust 的 AI 智能体桌面工作台，用 Tauri 2 连接 Oh My Pi 运行时。','A desktop workspace for AI agents that pairs React and Rust with Tauri 2 and the Oh My Pi runtime.']],
 ['nuedc-asset-library',['embedded','chip','全国大学生电子设计竞赛资源库，收录 STM32、MSPM0 和 TM4C 的驱动、控制算法与视觉方案。','Drivers, control algorithms and vision examples for the national electronics design contest. Covers STM32, MSPM0 and TM4C.']],
 ['PrismSync',['rgb','prism','让笔记本、机械键盘和耳机共用一套灯效。在 Windows 托盘里切换和同步 RGB 动画。','A native Windows tray app that synchronizes RGB lighting across a laptop, mechanical keyboard and headset.']],
 ['futurehome-panel',['web','home','星闪智能家居的网页面板，集中显示环境传感器读数、设备状态和场景控制。','A web dashboard for a SparkLink smart home, with environmental readings, device status and scene controls.']],
 ['dsh-workflow-boost',['ai','bolt','给 DeepSeek Harness 加上 15 个可配置模块，涵盖上下文整理、进度检查和任务交接。','15 configurable DeepSeek Harness modules for context management, progress checks and task handoffs.']],
 ['SmartEdge-WS63',['embedded','radio','基于 WS63 的 SmartEdge 设备固件与配套 Flutter 应用。','Device firmware for SmartEdge on WS63 and a companion app built with Flutter.']],
 ['fft-audio-denoise',['audio','wave','用快速傅里叶变换去除音频噪声，在 Python 图形界面中比较多种滤波效果。','Compare FFT-based audio denoising and several filters using a Python desktop interface.']],
 ['ws63-sdk-dev-skill',['ai','tool','面向 AI 智能体的海思 WS63 SDK 开发技能，涵盖硬件配置、GPIO 和固件编译。','An AI agent skill for HiSilicon WS63 SDK development, including board configuration, GPIO and firmware builds.']],
 ['stm32-dev',['embedded','board','STM32F103C8T6 开发模板，支持 Makefile 增量编译、HAL 按需构建和 CubeMX 配置。','A starter project for STM32F103C8T6 with incremental Make builds, modular HAL and CubeMX configuration.']],
 ['mspm0-dev',['embedded','chip','MSPM0G3507 开发模板，支持 SysConfig 命令行配置、工具链检测和 Makefile 增量编译。','A starter project for MSPM0G3507 with SysConfig CLI, toolchain detection and incremental Make builds.']],
 ['aula-hero68-protocol',['rgb','keyboard','狼蛛 HERO 68 HE 键盘的逐键灯效记录，整理 68 个按键的位置与颜色映射。','Notes on per-key RGB lighting and the layout of all 68 keys on the AULA HERO 68 HE keyboard.']],
 ['mchose-v9-protocol',['rgb','headset','迈从 V9 Turbo+ 耳机的 RGB 灯效与颜色状态记录。','Lighting and RGB color notes for the MCHOSE V9 Turbo+ headset.']],
 ['clevo-wmi-rgb',['rgb','laptop','蓝天系列笔记本的键盘背光记录，基于七彩虹 X15 AT23 的实测结果。','Notes on Clevo keyboard backlighting, tested on a Colorful X15 AT23 laptop.']],
 ['SlumberMin.github.io',['web','site','个人主页和闽江大学三维校园。可以驾驶纸飞机穿环，也可以落地步行探索。','This portfolio and a 3D Minjiang University campus that you can explore on foot or by paper plane.']]
]);
const groups={all:['全部','All'],embedded:['嵌入式','Embedded'],ai:['AI 工具','AI tools'],rgb:['外设灯效','RGB lighting'],web:['Web','Web'],audio:['音频处理','Audio'],other:['其他','Other']};
const messages={
 home:['首页','Home'],repos:['项目仓库','Repositories'],campus:['校园漫游','Campus'],fly:['纸飞机穿环','Paper plane'],walk:['步行探索','Explore on foot'],map:['三维全景','3D overview'],
 subtitle:['嵌入式开发 · AI 工具 · 创意编程','Embedded systems · AI tools · Creative coding'],launch:['飞越闽江大学','Fly over campus'],browse:['浏览仓库','Browse projects'],
 curated:['默认排序','Featured first'],updated:['最近更新','Last pushed'],stars:['最多星标','Most stars'],alpha:['名称 A–Z','Name A–Z'],missing:['没有找到匹配的仓库','No matching repositories'],reset:['显示全部仓库','Show all projects'],public:['全部公开仓库','Public repositories'],top:['回到顶部','Back to top'],search:['搜索仓库…','Search repos…'],sort:['排序方式','Sort by'],category:['项目分类','Filter by category'],archive:['已归档','Archived'],newRepo:['在 GitHub 查看项目详情。','See project details on GitHub.']
};
const sprites={
 bot:['......yy......','.......y......','...vvvvvvvv...','..vwwwwwwwwv..','.vwwwwwwwwwwv.','.vbbbbbbbbbbv.','vvbbaabbaabbvv','vvbbaabbaabbvv','vvbbbbbbbbbbvv','.vvwbbbbbbwvv.','..vvvvvvvvvv..','....vwwwwv....','...vvv..vvv...'],
 chip:['..g.g.g.g.g...','..g.g.g.g.g...','.gggggggggggg.','ggddddddddddgg','.gdggggggggdg.','ggdggddddggdgg','.gdggdggdggdg.','ggdggdggdggdgg','.gdggddddggdg.','ggdggggggggdgg','.gddddddddddg.','.gggggggggggg.','...g.g.g.g.g..','...g.g.g.g.g..'],
 prism:['......rr......','.....orro.....','.....oyro.....','....yywroo....','....ywwprr....','...ggwwwprr...','...gawwpppr...','..ggawwvvppp..','..gaawwvvvpp..','.gaaawwbvvvpp.','.gaacccccvvvp.','aaaccccccccvvv','ccbbbbbbbbbbvv'],
 home:['......oo......','.....oyyo.....','....oyyyyo....','...oyyyyyyo...','..oyyyyyyyyo..','.orrrrrrrrrro.','orwwwwwwwwwwro','..wwwwwwwwww..','..wccwwbbbbw..','..wccwwbaabw..','..wwwwwbaabw..','..wwwwwbbbbw..','.gggggggggggg.'],
 bolt:['......yyyyyy..','.....yyyyyy...','....yyyyyy....','...yyyyyy.....','..yyyyyy......','.yyyyyyyyyyyy.','.oooooooooyy..','......yyyyy...','.....yyyyy....','....yyyyy.....','...yyyy.......','..yyy.........','.yy...........'],
 radio:['......cc......','...cccccccc...','..cc......cc..','.c...cccc...c.','...cc....cc...','......ww......','......ww......','......ww......','..aaaaaaaaaa..','.abbbbbbbbbba.','.abggbggbbbba.','.aaaaaaaaaaaa.','..bb......bb..'],
 wave:['......aa......','......aa......','......aa..vv..','..gg..aa..vv..','..gg..aa..vv..','..ggccaavvpp..','yyggccaavvppoo','yyggccaavvppoo','..ggccaavvpp..','..gg..aa..vv..','..gg..aa..vv..','......aa..vv..','......aa......','......aa......'],
 tool:['.........ccc..','........ccc...','.......ccc....','.......cc...cc','.......cc..ccc','......ccccccc.','.....ccccccc..','....cccc......','...cccc.......','..cccc........','.cccc.........','ccbcc.........','cccc..........','.cc...........'],
 board:['...zzzz.......','...zwwz.......','.cccccccccccc.','.cybbbbbbbbyc.','.cybyyyybbbyc.','.cybbbbbbbbyc.','.cybddddbdbyc.','.cybddddbbbyc.','.cybddddbggyc.','.cybbbbbbbbyc.','.cybbbwwwbbyc.','.cccccccccccc.'],
 keyboard:['....zzzz......','...zz.........','...zz.........','zzzzzzzzzzzzzz','zbbbbbbbbbbbbz','zrygygcgcvcvpz','zbbbbbbbbbbbbz','zorgygagcvpvpz','zbbbbbbbbbbbbz','zrogggggggcppz','zzzzzzzzzzzzzz','bbbbbbbbbbbbbb'],
 headset:['....vvvvvv....','..vvvvvvvvvv..','.vv........vv.','.v..........v.','vv..........vv','v............v','v.pp......pp.v','vvpp......ppvv','vvpp......ppvv','vvpp......ppvv','vvpp......ppvv','.vpp......ppv.','...........v..','.......pppp...'],
 laptop:['.zzzzzzzzzzzz.','.zbbbbbbbbbbz.','.zbccbbbbbbbz.','.zbbbcccbbbbz.','.zbbbbbbbbbbz.','.zbbbbbbbbbbz.','.zbbbbbbbbbbz.','.zzzzzzzzzzzz.','bbppvvccaaggbb','zzzzzzzzzzzzzz','.bbbbbbbbbbbb.'],
 site:['.aaaaaaaaaaaa.','.awwwwwwwwwwa.','.abbbbbbbbbba.','.abbbbyybbbba.','.abbbyyyybbba.','.abbbyyyybbba.','.abggbggbbgga.','.agggggggggga.','.aaaaaaaaaaaa.','......aa......','.....aaaa.....','....aaaaaa....']
};
const ink={y:'#ffdf72',o:'#ff914e',r:'#ff575c',w:'#f6f5ff',v:'#ac87fc',b:'#35477e',c:'#5cafff',a:'#6ce4ec',g:'#65e1aa',d:'#176451',p:'#f472c1',z:'#b9c8e2'};
function sprite(name){
 const rows=sprites[name]||sprites.site;
 const paths={};
 rows.forEach((row,y)=>[...row].forEach((s,x)=>{if(ink[s])paths[s]=(paths[s]||'')+'M'+x+' '+y+'h1v1h-1Z'}));
 return '<svg class="sprite" viewBox="0 0 14 14" aria-hidden="true">'+Object.keys(paths).map(k=>'<path fill="'+ink[k]+'" d="'+paths[k]+'"/>').join('')+'</svg>';
}
const colors={'C#':'#8ada69',C:'#9eaed2',Rust:'#e9a685',JavaScript:'#f4dc58',Python:'#5ca5ed',HTML:'#ff794d',PowerShell:'#6693f2',Makefile:'#79d899',TypeScript:'#4fa0ea'};
const rank=Array.from(projects.keys());
let repos=window.initialRepos,lang=0,group='all';
try{lang=localStorage.getItem('slumber-lang')==='en'?1:0}catch{}
const tr=k=>messages[k][lang];
const icon=name=>'<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
const info=r=>projects.get(r.name)||['other','site',r.description,r.description];
function render(){
 const q=$('query').value.toLowerCase().trim();
 const order=$('order').value;
 const list=repos.filter(r=>{
   const m=info(r);
   return (group==='all'||group===m[0])&&[r.name,r.language,r.description,...m.slice(2),...(r.topics||[]),...groups[m[0]]].join(' ').toLowerCase().includes(q);
 });
 const featured=r=>projects.has(r.name)?rank.indexOf(r.name):rank.length;
 list.sort((a,b)=>{
   if(order==='name')return a.name.localeCompare(b.name,'en');
   if(order==='stars')return b.stargazers_count-a.stargazers_count||featured(a)-featured(b);
   if(order==='updated')return Date.parse(b.pushed_at)-Date.parse(a.pushed_at);
   return featured(a)-featured(b)
 });
 $('count').textContent=list.length;$('empty').hidden=!!list.length;
 const frag=document.createDocumentFragment();
 for(const r of list){
   const [cat,art,zh,en]=info(r);
   const link=document.createElement('a');
   link.className='card';link.href='https://github.com/'+owner+'/'+encodeURIComponent(r.name);link.target='_blank';link.rel='noopener noreferrer';
   link.innerHTML='<div class="name">'+sprite(art)+'<h3></h3><svg class="external" aria-hidden="true"><use href="#out"/></svg></div><p></p><div class="meta"></div>';
   link.querySelector('h3').textContent=r.name;
   link.querySelector('p').textContent=(lang?en:zh)||tr('newRepo');
   const meta=link.querySelector('.meta');
   const label=document.createElement('span');
   const dot=document.createElement('i');dot.className='dot';dot.style.backgroundColor=colors[r.language]||'#b5a2e5';
   label.append(dot,r.language||groups[cat][lang]);meta.append(label);
   for(const [id,count] of [['star',r.stargazers_count],['fork',r.forks_count]]){
     const metric=document.createElement('span');metric.innerHTML=icon(id);metric.append(String(count??0));metric.title=id==='star'?'Stars':'Forks';meta.append(metric)
   }
   for(const txt of [r.archived&&tr('archive'),r.fork&&'Fork'])if(txt){
    const tag=document.createElement('span');tag.className='tag';tag.textContent=txt;meta.append(tag)
   }
   frag.append(link);
 }
 $('grid').replaceChildren(frag)
}
function translate(){
 document.documentElement.lang=lang?'en':'zh-CN';
 document.title=lang?'SlumberMin · Projects & Campus':'SlumberMin · 项目与校园漫游';
 document.querySelectorAll('[data-text]').forEach(el=>el.textContent=tr(el.dataset.text));
 $('lang').lastElementChild.textContent=lang?'中文':'EN';
 $('lang').setAttribute('aria-label',lang?'切换到中文':'Switch to English');
 $('query').placeholder=tr('search');$('query').setAttribute('aria-label',tr('search'));
 $('order').setAttribute('aria-label',tr('sort'));$('tabs').setAttribute('aria-label',tr('category'));
 const available=new Set(repos.map(r=>info(r)[0]));
 if(!available.has(group))group='all';
 const ids=Object.keys(groups).filter(k=>k==='all'||available.has(k));
 if($('tabs').children.length!==ids.length||Array.from($('tabs').children).some((b,i)=>b.value!==ids[i])){
   $('tabs').replaceChildren(...ids.map(k=>{const b=document.createElement('button');b.value=k;return b}))
 }
 for(const b of $('tabs').children){b.textContent=groups[b.value][lang];b.setAttribute('aria-pressed',String(group===b.value))}
 render()
}
$('tabs').onclick=e=>{if(e.target.tagName==='BUTTON'){group=e.target.value;translate()}};
$('lang').onclick=()=>{lang=1-lang;try{localStorage.setItem('slumber-lang',lang?'en':'zh')}catch{}translate()};
$('order').onchange=render;$('query').oninput=render;
$('clear').onclick=()=>{group='all';$('query').value='';translate();$('query').focus()};
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){$('modes').open=false;if(document.activeElement===$('query')){$('query').value='';render()}}
 if(e.key==='/'&&e.target.tagName!=='INPUT'&&!e.ctrlKey&&!e.altKey&&!e.metaKey){e.preventDefault();$('query').focus();$('repos').scrollIntoView()}
});
document.addEventListener('click',e=>{if(!e.target.closest('#modes summary'))$('modes').open=false});
function scrollState(){
 const work=$('repos').getBoundingClientRect().top<125;
 $('nav-home').classList.toggle('selected',!work);$('nav-work').classList.toggle('selected',work)
}
addEventListener('scroll',scrollState,{passive:true});scrollState();
translate();
// No login or token is used. Keep the bundled list when public API access is limited.
async function update(){
 const fresh=new Map();
 for(let page=1;;page++){
  const response=await fetch('https://api.github.com/users/'+owner+'/repos?type=owner&per_page=100&sort=full_name&page='+page,{credentials:'omit',signal:AbortSignal.timeout(8500)});
  if(!response.ok)return;
  const batch=await response.json();
  if(!Array.isArray(batch))return;
  for(const r of batch)if(r.private===false&&r.owner?.login===owner&&(!r.visibility||r.visibility==='public'))fresh.set(r.name,r);
  if(batch.length<100)break;
 }
 repos=Array.from(fresh.values());translate()
}
update().catch(()=>{});
})();
