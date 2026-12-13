/* Windows8_UIKIT 展示頁：初始化與互動綁定
   原單檔展示頁最後一段內嵌 script，內容不變。載入順序：win8-ui.js → sections.js → app.js */
const main=$('#main'),catNav=$('#catNav'),heroTiles=$('#heroTiles');
function toggleSimulators(force){
 const grid=main.querySelector('.grid[data-sec="simulators"]');if(!grid)return;
 const show=force!==undefined?!!force:grid.classList.contains('is-collapsed');
 grid.classList.toggle('is-collapsed',!show);
 if(show)grid.querySelectorAll('.card').forEach(c=>c.classList.add('in'));
 const topBtn=$('#simToggleBtn');
 if(topBtn)topBtn.innerHTML=`<span data-ico="desktop"></span> ${show?'隱藏裝置模擬器':'展開裝置模擬器'}`;
 const secBtn=$('#simSecBtn');
 if(secBtn)secBtn.textContent=show?'收合模擬器 ▴':'展開模擬器 ▾';
 hydrateIcons(document);
}

SECTIONS.forEach((sec,idx)=>{
 /* 頂部 NavBar 按鈕 */
 const b=document.createElement('button');
 b.type='button';
 if(idx===1)b.classList.add('on');
 b.innerHTML=`<div style="display:flex;width:100%;justify-content:space-between;align-items:center"><i data-ico="${sec.icon}"></i><small style="opacity:.7;font-size:11px">${sec.code}</small></div><span>${sec.title}</span>`;
 b.onclick=()=>{
  for(const x of catNav.children)x.classList.remove('on');
  b.classList.add('on');
  if(sec.id==='simulators')toggleSimulators(true);
  const target=document.getElementById(sec.id);
  if(target)target.scrollIntoView({behavior:'smooth',block:'start'});
 };
 catNav.append(b);

 /* Start Screen 磁貼快速啟動陣列 */
 const ht=document.createElement('button');
 ht.type='button';
 ht.className=`hero-tile ${sec.color}${sec.wide?' wide':''}`;
 const shortName=sec.title.split('（')[0].replace(/^[一二三四五六七八]、/,'');
 ht.innerHTML=`<div class="hero-tile-top"><i data-ico="${sec.icon}"></i><small>${sec.code}</small></div><b>${shortName}</b>`;
 ht.onclick=b.onclick;
 heroTiles.append(ht);

 /* 區塊標題與卡片網格 */
 const h2=document.createElement('h2');h2.className='sec-hd';h2.id=sec.id;
 const toggleHtml=sec.id==='simulators'?'<button class="w8-btn" id="simSecBtn" style="font-size:13px;padding:3px 10px" onclick="toggleSimulators()">展開模擬器 ▾</button>':'';
 h2.innerHTML=`<span>${sec.title}</span><span style="display:inline-flex;align-items:center;gap:10px"><small>${sec.sub}</small>${toggleHtml}</span>`;
 const grid=document.createElement('div');grid.className='grid'+(sec.collapsed?' is-collapsed':'');grid.dataset.sec=sec.id;
 main.append(h2,grid);
});

C.forEach((c,i)=>{
 const grid=main.querySelector(`.grid[data-sec="${c.s}"]`);
 const d=document.createElement('section');d.className='card'+(c.w?' wide':'');
 d.style.transitionDelay=Math.min((i%4)*45,180)+'ms';
 const extraBtn=c.extra?`<button class="w8-btn" data-ex="${i}">複製 PWA 設定檔</button>`:'';
 d.innerHTML=`<div class="hd"><h3>${c.t}</h3><code>.${c.n}</code></div><div class="demo">${c.h}</div><div class="act"><button class="w8-btn" data-i="${i}">複製 HTML (含 SVG)</button>${extraBtn}<details><summary>檢視程式碼</summary><pre></pre></details></div>`;
 const demoEl=d.querySelector('.demo');
 hydrateIcons(demoEl);
 const renderedHtml=demoEl.innerHTML;
 d.querySelector('pre').textContent=c.extra?renderedHtml+'\n\n'+c.extra:renderedHtml;
 grid.append(d);
});
hydrateIcons(document);

/* IntersectionObserver 交錯滑入進場動畫 */
const io=new IntersectionObserver(es=>{
 es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
},{threshold:0.06});
main.querySelectorAll('.card').forEach(c=>io.observe(c));

main.addEventListener('click',e=>{
 const b=e.target.closest('[data-i]');if(b)cp(b.closest('.card').querySelector('.demo').innerHTML);
 const ex=e.target.closest('[data-ex]');if(ex)cp(C[ex.dataset.ex].extra);
});

document.querySelectorAll('.w8-cal').forEach(renderCal);

/* 初始化雙向捲軸滑塊大小 */
function syncScrollThumbs(){
 document.querySelectorAll('.w8-scrollbox').forEach(b=>{
  const v=b.firstElementChild,vt=b.querySelector('.w8-sb-v .w8-sb-thumb'),ht=b.querySelector('.w8-sb-h .w8-sb-thumb');
  if(!v||!vt||!ht||!v.scrollHeight||!v.scrollWidth)return;
  vt.style.height=Math.min(100,v.clientHeight/v.scrollHeight*100)+'%';
  vt.style.top=(v.scrollTop/v.scrollHeight*100)+'%';
  ht.style.width=Math.min(100,v.clientWidth/v.scrollWidth*100)+'%';
  ht.style.left=(v.scrollLeft/v.scrollWidth*100)+'%';
 });
}
window.addEventListener('resize',syncScrollThumbs);
requestAnimationFrame(syncScrollThumbs);

/* 即時關鍵字搜尋篩選所有分類與元件 */
$('#filterInput').oninput=function(){
 const q=this.value.trim().toLowerCase();
 main.querySelectorAll('.card').forEach(c=>{
  const show=!q||c.textContent.toLowerCase().includes(q);
  c.style.display=show?'':'none';
  if(show)c.classList.add('in');
 });
 main.querySelectorAll('.grid').forEach(g=>{
  const hasVisible=[...g.children].some(c=>c.style.display!=='none');
  if(g.dataset.sec==='simulators'){
   if(q&&hasVisible)toggleSimulators(true);
   else if(!q)toggleSimulators(false);
  }
  g.style.display=hasVisible?'':'none';
  g.previousElementSibling.style.display=hasVisible?'':'none';
 });
 syncScrollThumbs();
};

/* Windows 8 Settings Flyout 設定側欄控制 */
const flyout=$('#w8Flyout');
function openFlyout(){flyout.classList.add('open')}
function closeFlyout(){flyout.classList.remove('open')}

/* Windows 8 Charms Bar 右側工具列、即時時鐘與螢幕右上角熱點感應 */
const charms=$('#charms');
let hotCornerEnabled=true,hotTimer=null;
function toggleHotCorner(on){hotCornerEnabled=on;toast(on?'已開啟螢幕右上角熱點感應':'已關閉螢幕右上角熱點感應')}
function updateClocks(){
 const now=new Date(),days=['日','一','二','三','四','五','六'];
 const hm=now.toTimeString().slice(0,5);
 $('#clkTime').textContent=hm;
 $('#tbTime').textContent=hm;
 $('#clkDate').textContent=`星期${days[now.getDay()]}, ${now.getMonth()+1}月 ${now.getDate()}日`;
 $('#tbDate').textContent=`${now.getFullYear()}/${now.getMonth()+1}/${now.getDate()}`;
}
updateClocks();
setInterval(updateClocks,15000);

function toggleCharms(force){
 const open=force!==undefined?!!force:!charms.classList.contains('open');
 charms.classList.toggle('open',open);
 if(open)updateClocks();
}
document.addEventListener('mousemove',e=>{
 const sp=document.getElementById('w8Splash');
 if(!hotCornerEnabled||(sp&&sp.classList.contains('on')))return;
 const inRightCorner=e.clientX>=window.innerWidth-14&&e.clientY<=24;
 if(inRightCorner&&!charms.classList.contains('open')){
  clearTimeout(hotTimer);
  hotTimer=setTimeout(()=>toggleCharms(1),180);
 }else if(!inRightCorner){
  clearTimeout(hotTimer);
 }
});
$('#charmBtn').onclick=e=>{e.stopPropagation();toggleCharms()};
document.addEventListener('click',e=>{
 if(charms.classList.contains('open')&&!charms.contains(e.target)&&!e.target.closest('.gtb-clock'))toggleCharms(0);
 if(flyout.classList.contains('open')&&!flyout.contains(e.target)&&!e.target.closest('[onclick*="openFlyout"]'))closeFlyout();
});
document.addEventListener('keydown',e=>{
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='c'&&e.shiftKey){e.preventDefault();toggleCharms()}
 else if(e.key==='Escape'){toggleCharms(0);closeSplash();closeFlyout()}
});

const R=document.documentElement;
$('#th').onclick=()=>{const cur=R.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');R.dataset.theme=cur==='dark'?'light':'dark'};
['#2d89ef','#00a300','#da532c','#b91d47','#7e3878','#00aba9','#ff0097','#99b433'].forEach((c,i)=>{
 const b=document.createElement('button');b.style.background=c;b.setAttribute('aria-label','主題色 '+c);if(!i)b.classList.add('on');
 b.onclick=()=>{R.style.setProperty('--w8-accent',c);document.querySelectorAll('#sw button').forEach(x=>x.classList.toggle('on',x===b))};
 $('#sw').append(b)});
