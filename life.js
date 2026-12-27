/* How the page behaves when things are not perfect: podcasts, music that is not on the shelf, a lost connection, updates, first-time tips */
(()=>{
const ui=window.shelfUI;
if('serviceWorker' in navigator&&location.protocol==='https:'||location.hostname==='localhost')navigator.serviceWorker?.register('sw.js').catch(()=>{});
if(!ui) return;
const {mk,icon}=ui,body=document.body,app=$('app'),head=document.querySelector('header'),stage=$('stage'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.head.append(mk('style',{textContent:`
/* one button at the top right; the rest rolls out of it */
#roll{display:flex;overflow:hidden;max-width:0;opacity:0;visibility:hidden;transition:max-width .34s cubic-bezier(.2,1,.4,1),opacity .2s,visibility .34s}
#tb.open #roll{max-width:240px;opacity:1;visibility:visible}
.sleek #tb #gear{width:44px;height:42px;padding:0;border:0;border-radius:99px;background:none;color:inherit;display:grid;place-items:center;flex:none}
#gear svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;transition:rotate .34s cubic-bezier(.2,1,.4,1)}#tb.open #gear svg{rotate:90deg}
.sleek #cap{right:84px;transition:opacity .25s}
@media(max-width:700px){.sleek #cap{right:74px}.sleek:has(#tb.open) #cap{opacity:.12;pointer-events:none}}
@media(prefers-reduced-motion:reduce){#roll,#gear svg{transition-duration:1ms}}
.sleek #msg{border-radius:22px;line-height:1.35}
/* the menu */
.sleek header{min-width:min(262px,86vw)}.sleek .mg div>*,.sleek .mg div>#fsm:not([hidden]){align-items:center;gap:12px}.sleek .mg div>:not(#fsm){display:flex}@media(max-width:700px){.sleek .mg div>#fsm{display:flex}}.mg svg{width:20px;height:20px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;opacity:.85}
/* something that is not on the shelf stands in front, between the albums */
.gx #app:has(#guest) #recs{opacity:1}.gx #app:has(#guest) .front-most .disc,.gx #app:has(#guest) .corner{opacity:0!important;pointer-events:none}
.sleek #app:has(#guest) #empty{visibility:hidden}
#guest .cover,#guest canvas{touch-action:none;-webkit-user-drag:none;user-select:none;-webkit-user-select:none}
@media(min-width:701px) and (min-height:501px){.sleek #app #guest footer{top:calc(100% + 14px)}}
@media(min-width:701px) and (min-height:501px) and (max-height:860px){.sleek #title.long{font-size:clamp(1.4rem,2.5vw,2rem);line-height:1.06}.sleek #title.longer{font-size:clamp(1.2rem,1.9vw,1.55rem);line-height:1.1}}
@media(max-width:700px) and (max-height:680px){.sleek #app #guest footer{top:calc(100% + 2px)}.sleek #app #guest footer button{padding:7px 10px}}
/* podcasts */
.pod #shuf,.pod #mic{display:none!important}
.sleek #bar .jumpy svg{fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;width:30px;height:30px}.sleek #bar .jumpy svg path{fill:none!important}.sleek #bar .jumpy text{font:700 8.500px 'Bricolage Grotesque',Arial,sans-serif;fill:currentColor!important;stroke:none;text-anchor:middle}
/* volume only where it can be changed */
.sleek #vb.off{display:none}
/* connection */
.lost #now span{font-size:0!important}.lost #now span::after{content:"Reconnecting…";font-size:.88rem;animation:lost 1.6s ease-in-out infinite alternate}@keyframes lost{from{opacity:.5}}
/* tips */
#tip{position:fixed;z-index:9;max-width:min(270px,78vw);padding:11px 16px;border-radius:18px;background:var(--acc);color:var(--on);font-size:.95rem;font-weight:600;line-height:1.3;text-align:center;text-wrap:balance;box-shadow:0 12px 30px #0008;pointer-events:none;animation:tip .4s cubic-bezier(.2,1.3,.4,1)}@keyframes tip{from{opacity:0;scale:.85}}
#grid #undo{position:sticky;left:auto!important;right:auto;bottom:10px!important;margin:14px auto 0!important;transform:none;translate:0 0;width:max-content;z-index:4}
`}));

/* ---------- one button at the top ---------- */
const tb=$('tb'),roll=mk('div',{id:'roll'}),GEAR='M12 8.800a3.200 3.200 0 1 0 0 6.400a3.200 3.200 0 0 0 0-6.400M10.300 3h3.400l.5 2.500l1.900 1.100l2.400-.8l1.700 2.900l-1.900 1.700v2.200l1.900 1.700l-1.700 2.900l-2.400-.8l-1.900 1.100l-.5 2.500h-3.400l-.5-2.500l-1.900-1.100l-2.400.8l-1.700-2.900l1.900-1.700v-2.200l-1.900-1.700l1.700-2.900l2.400.8l1.900-1.100z',SHUT='M6 6l12 12M18 6L6 18';
const gear=mk('button',{id:'gear',innerHTML:icon(GEAR),title:'Settings'});gear.setAttribute('aria-expanded',false);gear.setAttribute('aria-controls','roll');
roll.append(...tb.children);tb.append(roll,gear);roll.inert=true;
let rollT=0;
function unroll(v){
  clearTimeout(rollT);if(v===tb.classList.contains('open')){if(v)rollT=setTimeout(doneRoll,9000);return}
  tb.classList.toggle('open',v);roll.inert=!v;gear.innerHTML=icon(v?SHUT:GEAR);gear.title=v?'Close':'Settings';gear.setAttribute('aria-label',gear.title);gear.setAttribute('aria-expanded',v);
  if(v)rollT=setTimeout(doneRoll,9000);else if(!head.hidden){head.hidden=true}
}
const doneRoll=()=>{if(!head.hidden||roll.contains(document.activeElement)&&document.activeElement.matches(':focus-visible')){rollT=setTimeout(doneRoll,4000);return}unroll(false)};
gear.setAttribute('aria-label','Settings');gear.onclick=()=>unroll(!tb.classList.contains('open'));
roll.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b!==$('more'))setTimeout(()=>unroll(false),60)});
new MutationObserver(()=>{if(head.hidden&&tb.classList.contains('open'))rollT=setTimeout(()=>unroll(false),200)}).observe(head,{attributes:true,attributeFilter:['hidden']});
addEventListener('pointerdown',e=>{if(tb.classList.contains('open')&&!tb.contains(e.target)&&!head.contains(e.target))unroll(false)},true);
addEventListener('keydown',e=>{if(e.key==='Escape')unroll(false)});

/* messages wait below the title and its buttons instead of on top of them */
const msg=$('msg');
new MutationObserver(()=>{
  msg.style.left=msg.style.maxWidth='';if(!msg.textContent||msg.parentElement!==app){msg.style.top='';return}
  const low=q=>{const r=q&&q.getClientRects().length?q.getBoundingClientRect():null;return r?r.bottom:0},wide=innerWidth>innerHeight;
  /* sideways the title sits in the right half, so messages take the left */
  if(wide&&innerHeight<=500){const l=$('cap').getBoundingClientRect().left;if(l>200){msg.style.left=l/2+'px';msg.style.maxWidth=l-24+'px';msg.style.top='10px';return}}
  msg.style.top=Math.round(wide?low(tb)+8:Math.min(innerHeight*.4,Math.max(low(tb),low($('title')),low($('by')),low($('pill')))+10))+'px';
}).observe(msg,{childList:true,characterData:true,subtree:true});

/* ---------- the menu: pictures, and the rare things last ---------- */
const PIC={'Dinner party':'M7 3v7a2 2 0 0 0 4 0V3M9 12v9M17 3c-2 1-3 4-3 7h3M17 3v18','Surprise me':'M5 5h14v14H5zM9 9h.01M15 15h.01M12 12h.01','Your month in records':'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4','Search and add':'M12 5v14M5 12h14','Find on my shelf':'M11 4a7 7 0 1 0 0 14a7 7 0 0 0 0-14M16.200 16.200L21 21','Shelves':'M4 9h16M4 19h16M7 4v5M11 4v5M8 14v5M12 14v5M16 14v5','Full screen':'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5','Keyboard shortcuts':'M3 7h18v10H3zM7 11h.01M11 11h.01M15 11h.01M8 14h8','Open Spotify':'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6','Switch to classic design':'M4 12a8 8 0 1 0 3-6.200M4 4v5h5'};
const item=t=>[...head.querySelectorAll('.mg button,.mg a')].find(x=>x.textContent===t);
const last=item('Open Spotify'),classic=item('Switch to classic design'),group=classic?.parentElement;if(last&&group)group.insertBefore(last,classic);
for(const [t,d] of Object.entries(PIC)){const x=item(t);if(x){const s=mk('span',{textContent:t});x.replaceChildren(s);s.insertAdjacentHTML('beforebegin',icon(d))}}

/* ---------- not on the shelf: stand in front, albums on both sides ---------- */
window.guestGap=0;window.guestAt=0;let gapT=0,onShelf='';
const fits=()=>get('style','flip')==='flip'&&body.dataset.ledge!=='table'&&!!shelf.length;
function gap(to){
  cancelAnimationFrame(gapT);const from=window.guestGap,t0=performance.now(),ms=still?1:420;
  const f=now=>{const k=Math.min(1,Math.max(0,(now-t0)/ms)),e=1-Math.pow(1-k,3);window.guestGap=from+(to-from)*e;render();if(k<1)gapT=requestAnimationFrame(f)};gapT=requestAnimationFrame(f);
}
const meet=()=>{
  const g=$('guest');
  if(g){body.classList.toggle('gx',fits());window.guestAt=target;onShelf=window.shelves?.now?.()||'';if(fits())gap(1);hold_(g)}
  else if(window.guestGap||body.classList.contains('gx')){gap(0);setTimeout(()=>{if(!$('guest'))body.classList.remove('gx')},450)}
};
new MutationObserver(l=>{if(l.some(x=>[...x.addedNodes,...x.removedNodes].some(n=>n.id==='guest')))meet()}).observe(app,{childList:true});
/* moving along the shelf puts it away */
const draw0=render;render=function(){draw0();if($('guest')&&body.classList.contains('gx')&&(Math.abs(pos-window.guestAt)>.05||target!==window.guestAt||(window.shelves?.now?.()||'')!==onShelf))window.dropGuest?.()};
new MutationObserver(()=>{if($('guest')){const v=fits();if(v!==body.classList.contains('gx')){body.classList.toggle('gx',v);gap(v?1:0)}}}).observe(body,{attributes:true,attributeFilter:['data-ledge']});
const flip0=flip;flip=function(){if($('guest')&&body.classList.contains('gx')){window.touched=Date.now();window.dropGuest();return}flip0()};
/* and it can be pushed aside with a finger, like any other record */
function hold_(g){
  let s=null,hush=0;
  g.addEventListener('pointerdown',e=>{if(e.button||!e.target.matches('.cover,canvas')||!body.classList.contains('gx'))return;s={id:e.pointerId,x:e.clientX,on:false,dx:0,tr:[[e.timeStamp,e.clientX]]}});
  g.addEventListener('pointermove',e=>{
    if(!s||e.pointerId!==s.id) return;let dx=e.clientX-s.x;
    if(!s.on){if(Math.abs(dx)<9)return;s.on=true;s.x+=Math.sign(dx)*9;dx=e.clientX-s.x;g.style.animation='none';g.style.transition='none';try{e.target.setPointerCapture(e.pointerId)}catch{}}
    s.dx=dx;g.style.translate=`calc(var(--sx,0px) + ${dx}px) var(--sy,0px)`;s.tr.push([e.timeStamp,e.clientX]);if(s.tr.length>10)s.tr.shift();
  });
  const up=e=>{
    const p=s;if(!p||e.pointerId!==p.id) return;s=null;if(!p.on) return;hush=Date.now()+300;
    const t=p.tr.filter(q=>e.timeStamp-q[0]<100),v=t.length>1?(t.at(-1)[1]-t[0][1])/Math.max(8,t.at(-1)[0]-t[0][0]):0,far=Math.abs(p.dx)>g.offsetWidth*.3||(Math.abs(v)>.4&&v*p.dx>0);
    g.style.transition='translate .26s cubic-bezier(.2,.9,.35,1),opacity .22s';
    if(e.type!=='pointerup'||!far){g.style.translate='';return}
    const d=Math.sign(p.dx);g.style.translate=`calc(var(--sx,0px) + ${d*innerWidth}px) var(--sy,0px)`;g.style.opacity=0;window.touched=Date.now();
    const to=Math.min(shelf.length-1,window.guestAt+(d<0?1:0));setTimeout(()=>{window.dropGuest?.();go(to)},still?1:130);
  };
  g.addEventListener('pointerup',up);g.addEventListener('pointercancel',up);
  g.addEventListener('click',e=>{if(Date.now()<hush){e.stopImmediatePropagation();e.preventDefault()}},true);
}

/* on a slow start the music can be here before this file */
if($('guest'))meet();

/* ---------- podcasts: jump back and ahead instead of skipping ---------- */
const turn=(flip_,n)=>`<svg viewBox="0 0 24 24" aria-hidden="true"><g${flip_?' transform="matrix(-1 0 0 1 24 0)"':''}><path d="M12 4a8.500 8.500 0 1 1-8.200 6.300M12 1.200L8.600 4L12 6.900"/></g><text x="12" y="15.600">${n}</text></svg>`;
const plainB={};let pod=null;
for(const id of['prev','next'])plainB[id]={h:$(id).innerHTML,t:$(id).title};
function podcast(){
  const on=window.nowSt?.item?.odd==='show';if(on===pod) return;pod=on;body.classList.toggle('pod',on);
  for(const [id,h,t] of [['prev',turn(false,15),'Back 15 seconds'],['next',turn(true,30),'Ahead 30 seconds']]){const b=$(id);b.innerHTML=on?h:plainB[id].h;b.title=on?t:plainB[id].t;b.setAttribute('aria-label',b.title);b.classList.toggle('jumpy',on)}
  if(on&&$('mic').getAttribute('aria-pressed')==='true')$('mic').click();
}
window.onSong=podcast;podcast();
document.addEventListener('click',e=>{
  const b=e.target.closest?.('#prev,#next');if(!b||!pod) return;
  const s=$('seek'),max=+s.max,to=window.songAt()+(b.id==='prev'?-15000:30000);
  if(to>=max-1000&&b.id==='next') return; /* the end: go on to the next one */
  e.stopImmediatePropagation();e.preventDefault();
  s.value=Math.max(0,to);s.dispatchEvent(new Event('change',{bubbles:true}));$('at').textContent=(n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0'))(Math.floor(s.value/1000));
  if(!still)b.firstElementChild.animate([{rotate:'0deg'},{rotate:b.id==='prev'?'-40deg':'40deg'},{rotate:'0deg'}],{duration:280,easing:'ease-out'});
},true);

/* ---------- tips: each one once, one at a time, at the moment it helps ---------- */
const seen=get('tips',{});let tipT=0,tipAt=0;
const hideTip=()=>{clearTimeout(tipT);$('tip')?.remove()};
function tip(k,text,el,host=app){
  if(seen[k]||$('tip')||Date.now()-tipAt<20000||!el?.getClientRects().length) return;
  seen[k]=1;set('tips',seen);tipAt=Date.now();
  const t=mk('div',{id:'tip',textContent:text});t.setAttribute('role','status');host.append(t);
  const r=el.getBoundingClientRect(),w=t.offsetWidth,h=t.offsetHeight,over=r.top>innerHeight/2;
  t.style.left=Math.max(10,Math.min(innerWidth-w-10,r.left+r.width/2-w/2))+'px';t.style.top=(over?r.top-h-12:r.bottom+12)+'px';
  tipT=setTimeout(hideTip,Math.max(4500,text.length*90));
}
addEventListener('pointerdown',()=>{if($('tip')&&Date.now()-tipAt>700)hideTip()},true);
const touch=KIND!=='Computer',quiet=()=>!body.classList.contains('listen')&&!body.classList.contains('asleep')&&!document.querySelector('dialog[open],.sheet.open')&&!$('guest');
let opened=Date.now(),flips=0;
setInterval(()=>{
  if(document.hidden||app.hidden||!touch) return;
  const p=$('vp');
  if(p?.classList.contains('open')){tip('volume','Next time, press the speaker and slide in one move.',p);return}
  if(body.classList.contains('manyshelves')&&(window.shelves?.names?.().length>1)&&quiet()&&!document.querySelector('.flip.on')&&Date.now()-opened>6000){tip('shelves','Swipe the albums up or down to change shelves.',$('pill'));return}
  const b=document.querySelector('.flip.on .back:not(.lyr)');
  flips=b?flips+1:0;if(flips===6)tip('turn','Swipe sideways to turn the album back over.',b.querySelector('.acts')||b);
},700);
/* the line about rearranging goes once it has been done */
window.onRearrange=()=>{seen.order=1;set('tips',seen)};
new MutationObserver(()=>{const p=$('grid')?.open&&seen.order&&$('grid').querySelector(':scope>p');if(p&&/Hold and drag/.test(p.textContent))p.textContent='Tap one to go to it.'}).observe($('grid'),{attributes:true,attributeFilter:['open'],childList:true});

/* ---------- a new version puts itself in place when nobody is using the page ---------- */
let used=Date.now(),away=0,fresh=false;
['pointerdown','keydown','wheel'].forEach(k=>addEventListener(k,()=>used=Date.now(),{passive:true,capture:true}));
const parts=d=>[...d.querySelectorAll('script')].map(s=>s.getAttribute('src')||s.textContent.trim()).concat([...d.head.querySelectorAll('style')].slice(0,1).map(s=>s.textContent.trim()));
const mineNow=new Set(parts(document));
async function newer(){
  try{const r=await fetch('./?u='+Date.now(),{cache:'no-store'});if(!r.ok)return;const t=await r.text();if(!t.includes('id="app"'))return;fresh=parts(new DOMParser().parseFromString(t,'text/html')).some(x=>!mineNow.has(x))}catch{}
}
function maybe(){
  if(!fresh||app.hidden||navigator.onLine===false||document.fullscreenElement||$('bar').classList.contains('air')||document.querySelector('dialog[open],.sheet.open,.story')) return;
  const idle=Date.now()-used,back=away>60000&&idle>away;
  if(!(back||idle>18e4)||(document.querySelector('.flip.on')&&idle<18e5)) return;
  if(Date.now()-(+sessionStorage.getItem('renewed')||0)<9e5) return; /* never in a circle */
  try{sessionStorage.setItem('renewed',Date.now());sessionStorage.setItem('again',JSON.stringify({id:shelf[target]?.id,listen:body.classList.contains('listen')}))}catch{return}
  location.reload();
}
window.checkNew=async()=>{await newer();maybe()};
setTimeout(newer,20000);setInterval(newer,9e5);setInterval(maybe,30000);
let hid=0;document.addEventListener('visibilitychange',()=>{if(document.hidden){hid=Date.now();return}away=hid?Date.now()-hid:0;if(away>60000)window.checkNew().then(()=>away=0)});
try{
  const a=JSON.parse(sessionStorage.getItem('again')||'null');sessionStorage.removeItem('again');
  if(a){const i=shelf.findIndex(x=>x.id===a.id);if(i>=0){target=pos=i;kick()}if(a.listen)setTimeout(()=>document.querySelector('.top[title="Display mode"]')?.click(),900)}
}catch{}
})();
