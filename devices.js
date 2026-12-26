(()=>{
/* ---------- iPhone zoom ---------- */
const meta=document.querySelector('meta[name=viewport]'),plain=meta.content,vv=window.visualViewport;
const unzoom=()=>{meta.content=plain+', maximum-scale=1';setTimeout(()=>meta.content=plain,350)};
const typing=()=>/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement?.tagName)&&document.activeElement.type!=='range';
const fix=document.createElement('button');fix.id='unzoom';fix.textContent='Reset zoom';fix.hidden=true;fix.onclick=unzoom;$('app').append(fix);
let zt=0;
function zoomed(){
  clearTimeout(zt);
  const s=vv.scale,big=s>1.02;document.documentElement.classList.toggle('zoomed',big);
  if(!big){fix.hidden=true;return}
  zt=setTimeout(()=>{
    if(typing()) return;
    if(vv.scale<1.3){unzoom();return}
    fix.hidden=false;fix.style.transform=`translate(${vv.offsetLeft+vv.width/2}px,${vv.offsetTop+vv.height-34/vv.scale}px) translate(-50%,-50%) scale(${1/vv.scale})`;
  },500);
}
if(vv){vv.addEventListener('resize',zoomed);vv.addEventListener('scroll',zoomed)}
addEventListener('focusout',()=>setTimeout(()=>{if(vv?.scale>1.02&&!typing())unzoom()},150));
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&vv?.scale>1.02&&!typing())unzoom()});

/* ---------- where it plays ---------- */
const ui=window.shelfUI,css=document.createElement('style');
css.textContent=`#unzoom{position:fixed;left:0;top:0;z-index:30;background:#fff;color:#111;border:0;font-weight:600;padding:11px 18px;box-shadow:0 8px 26px #000a}
[data-mood=airy] #guest footer button{color:#1c1a22!important}[data-mood=airy] #guest footer .main{color:#fff!important}
.zoomed #stage{touch-action:pinch-zoom!important}
#dv svg,.dvs svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.sleek #bar #dv{width:auto;max-width:138px;min-width:44px;padding:0 10px;border-radius:99px;display:flex;align-items:center;gap:7px}
#dv span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:.86rem}#dv svg{flex:none}
.sleek #bar #dv.away{color:var(--acc)}
@media(min-width:701px){.sleek #ctl>span{width:188px}}
@media(max-width:700px){#dv span{display:none}.sleek #bar #dv{width:40px;min-width:0;padding:0;justify-content:center}}
.dvs{display:grid;gap:8px;margin-top:14px}.dvs button{display:grid;grid-template-columns:26px 1fr;gap:12px;align-items:center;text-align:left;padding:13px 14px;border-radius:16px;border:2px solid #0000;background:#7f7f7f1f;min-height:56px}
.dvs b,.dvs small{display:block;line-height:1.25}.dvs small{opacity:.75}.dvs [aria-pressed=true]{border-color:var(--acc)}
#where p{line-height:1.45}#where .go{display:block;text-align:center;text-decoration:none;padding:14px;border-radius:99px;background:var(--acc);color:var(--on);font-weight:600;margin:16px 0 8px}
/* long names give way to the songs and covers */
.al b,.al small{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
.sleek .back:not(.lyr) h2{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;flex:none}
.sleek #title{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;padding-bottom:.08em}
.oops{padding:14px 0;text-align:center}.oops p{text-transform:none!important;letter-spacing:0!important;border:0!important;font-size:.95rem!important}
.lyr .close{min-height:38px;padding:6px 14px}.sleek header a{display:flex;align-items:center;justify-content:center;min-height:40px}
.walls #amb b,.walls #amb span,.walls #why{text-shadow:0 1px 3px #000,0 2px 22px #000,0 0 44px #000!important;opacity:1!important}
.walls::after{display:none!important}.walls #amb::before{content:"";position:absolute;z-index:-1;left:0;right:0;top:-9vh;bottom:-20vh;background:linear-gradient(#0000,#000b 45%,#000d)}
@media(orientation:portrait) and (max-height:700px){body.sleek[data-ledge=table]{--S:min(55vw,31dvh)}}
/* a phone held sideways: album on the left, player on the right */
@media(orientation:landscape) and (max-height:500px){
body.sleek{--S:min(55dvh,35vw);--edge:max(12px,env(safe-area-inset-right));--mid:51vw}
body.sleek[data-ledge=table]{--S:min(41dvh,28vw)}
.sleek:not(.listen) #stage{left:0!important;right:auto!important;width:var(--mid);bottom:62px!important}
.sleek:not(.listen) #recs{inset:-140px 0;-webkit-mask:linear-gradient(90deg,#000 84%,#0000 99%);mask:linear-gradient(90deg,#000 84%,#0000 99%)}
.sleek:not(.listen) #plank{left:0;right:0;-webkit-mask:linear-gradient(90deg,#000 76%,#0000 99%);mask:linear-gradient(90deg,#000 76%,#0000 99%)}
.sleek[data-ledge=wood] #plank{height:20px}
.sleek:not(.listen) #cap{display:block!important;left:calc(var(--mid) + 10px);right:auto;width:calc(100vw - var(--mid) - 10px - var(--edge));top:70px}
.sleek #title,.sleek #by{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:1;overflow:hidden}.sleek #title{font-size:1.5rem;line-height:1.12}.sleek #by{margin-top:2px;font-size:.95rem}
.sleek .top,.sleek #more{margin-right:calc(var(--edge) - 12px)}
.sleek #bar,.sleek #bar.min{left:calc(var(--mid) + 6px);right:var(--edge);width:auto;transform:none;bottom:max(12px,env(safe-area-inset-bottom));padding-left:14px;padding-right:14px}
.sleek #bar.min{padding:6px 10px 6px 6px}
.sleek #bar button{width:38px;height:38px}.sleek #bar #pp{width:52px;height:52px}.sleek #bar #art{width:48px;height:48px}.sleek #bar.min #art{width:42px;height:42px}
.sleek #ctl{gap:3px}.sleek #ctl>span{width:78px;gap:0}.sleek #vol{width:36px;margin-left:4px}.sleek #bar .r:first-of-type{gap:6px}.sleek #bar .r:not(#ctl)>button{width:34px}
#dv span{display:none}.sleek #bar #dv{width:38px;min-width:0;padding:0;justify-content:center}
.sleek:not(.listen) #guest{left:calc(var(--mid)/2)!important;top:calc(50% - 31px)!important}
.sleek #guest footer{top:calc(100% + 28px);left:-60px;right:-60px;gap:6px}.sleek #guest footer button{padding:8px 12px;font-size:.88rem}
.sleek .sheet{left:auto;right:var(--edge);top:10px;bottom:10px;height:auto;width:min(350px,48vw);translate:calc(100% + 80px) 0}.sleek .sheet.open{translate:0 0}
.sleek header{max-height:calc(100dvh - 80px);overflow:auto;right:var(--edge)}
#dj p{-webkit-line-clamp:1}
.sleek:has(.flip.on) #recs{-webkit-mask:none!important;mask:none!important}.sleek .rec:not(.front-most){transition:opacity .3s}.sleek:has(.flip.on) .rec:not(.front-most){opacity:0!important}
.sleek .flip.on .back.face{left:-24%;right:-24%;top:-4%;bottom:-20%;padding:9px 13px 0}.sleek .back .acts{gap:5px;flex-wrap:nowrap}
.sleek .back:not(.lyr) h2{font-size:1.15rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sleek .back>p:not(.txt){margin:2px 0 6px;padding-bottom:5px;font-size:.62rem}
.sleek .back .acts{margin-bottom:2px}.sleek .back .acts button,.sleek .back .foot button{padding:4px 8px;font-size:.72rem;white-space:nowrap}.sleek .back .foot{padding:5px 0}.sleek .back .foot small{display:none}
.sleek .back .side{margin:4px 0 0;font-size:.85rem}.sleek .back .t{padding:3px 0;font-size:.84rem}.sleek .tr .q{height:26px}
}`;
document.head.append(css);
if(!ui) return;
const {mk,icon,sheet,open}=ui,HERE={Smartphone:'phone',Tablet:'tablet',Computer:'computer'}[KIND];
const SHAPE={Smartphone:'M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1M11 18h2',Tablet:'M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1M11 18h2',Computer:'M4 5h16v11H4zM2 20h20'},SPEAKER='M7 3h10a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1M12 11a3.500 3.500 0 1 0 0 7a3.500 3.500 0 1 0 0-7M12 7h0';
const [s,box]=sheet('where','Play on');
const note=mk('p'),list=mk('div',{className:'dvs'}),link=mk('a',{className:'go',href:'spotify:',textContent:'Open Spotify on this '+HERE}),help=mk('p',{textContent:'Play any song there for a second, then come back here. This '+HERE+' will connect by itself.'});
note.setAttribute('role','status');box.append(note,list,link,help);
const b=mk('button',{id:'dv',onclick:()=>{open(s);if(s.classList.contains('open'))look()}});$('shuf').before(b);
let waiting=null,want=0,timer=0,sleeper=null,strict=false,stale=null;
const same=(d,x)=>d&&x&&(d.id===x.id||(d.name===x.name&&d.type===x.type));
function chip(on){
  const d=window.nowSt?.device?.id?window.nowSt.device:on,name=d?.name||'Pick a device';
  b.innerHTML=icon(SHAPE[d?.type]||SPEAKER)+'<span></span>';b.lastChild.textContent=name;
  b.title=d?'Playing on '+name+'. Tap to change.':'Pick a device';b.setAttribute('aria-label',b.title);
  b.classList.toggle('away',!!d&&d.type!==KIND);
}
const mine=()=>deviceList.find(x=>x.type===KIND);
window.devicesChanged=on=>{
  chip(on);
  const now=window.nowSt?.device?.id;
  list.replaceChildren(...deviceList.map(d=>{
    const live=d.id===now&&window.nowSt?.is_playing,x=mk('button',{onclick:run(async()=>{await choose(d)})});
    x.innerHTML=icon(SHAPE[d.type]||SPEAKER)+'<span><b></b><small></small></span>';x.querySelector('b').textContent=d.name;x.querySelector('small').textContent=live?'Playing now':d.type==='Smartphone'?'Phone':d.type;
    x.setAttribute('aria-pressed',d.id===on?.id&&(!waiting||live));return x}));
  const missing=!mine(),nap=waiting&&sleeper&&(stale||!deviceList.some(d=>same(d,sleeper)))?sleeper:null;link.hidden=!missing&&!(stale&&stale.type===KIND);help.hidden=!missing||!!nap;
  note.textContent=nap?nap.name+' went to sleep. Open Spotify on it and your music carries on by itself'+(deviceList.length?', or pick another.':'.'):waiting?(deviceList.length?'Where should this play?':'Spotify is not open anywhere yet.'):deviceList.length?(missing?'Do not see this '+HERE+'? Spotify only shows devices with its app open.':''):'Spotify is not open anywhere yet.';
  note.hidden=!note.textContent;
};
async function choose(d){
  const w=waiting;waiting=null;want=0;
  if(w){picked=d.id;pickedAt=Date.now();set('here',d.id);$('dev').value=d.id;open(null);w(d);return}
  await useDevice(d.id);say((window.nowSt?.asleep||!window.nowSt?.is_playing?'Ready on ':'Now playing on ')+d.name);setTimeout(()=>say(''),2500);open(null);setTimeout(()=>window.pollNow?.(),700);
}
window.askDevice=(was,dead)=>{
  /* Spotify can still list a device that no longer answers; do not pick it again until it has been away or the app was opened */
  stale=dead?was:null;strict=!!was;sleeper=was||window.nowSt?.device||null;
  if(document.querySelector('dialog[open]')) return Promise.resolve(deviceList[0]);
  waiting?.(null);
  return new Promise(ok=>{waiting=ok;window.devicesChanged(null);if(!s.classList.contains('open'))open(s);look()});
};
async function look(){
  clearTimeout(timer);
  if(!s.classList.contains('open')&&!want) return;
  try{await findDevices()}catch{}
  if(stale&&!deviceList.some(d=>same(d,stale)))stale=null;
  const well=d=>d&&!(stale&&same(d,stale))?d:null,back=waiting&&well(deviceList.find(d=>same(d,sleeper))),m=back||well(mine());
  if(m&&(want||back||(waiting&&!strict&&!document.hidden))){want=0;try{await choose(m)}catch(e){say(e.message)}return}
  if(want&&Date.now()>want) want=0;
  timer=setTimeout(look,2500);
}
link.addEventListener('click',()=>{want=Date.now()+18e4});
new MutationObserver(()=>{if(!s.classList.contains('open')&&waiting){const w=waiting;waiting=null;w(null)}}).observe(s,{attributes:true,attributeFilter:['class']});
document.addEventListener('visibilitychange',()=>{if(document.hidden||$('app').hidden)return;stale=null;if(want||s.classList.contains('open'))look();else findDevices().catch(()=>{})});
setInterval(()=>{if(!document.hidden&&!$('app').hidden&&!s.classList.contains('open'))findDevices().catch(()=>{})},25000);
let last='';setInterval(()=>{const d=window.nowSt?.device,k=d?d.id+d.name:'';if(k!==last){last=k;chip(null)}},1000);
chip(null);
})();
