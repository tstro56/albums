(()=>{
const WOOD="url(https://images.unsplash.com/photo-1576092762791-dd9e2220abd1?w=1600&q=80&auto=format)";
const css=document.createElement('style');
css.textContent=`
#photo{filter:blur(2px) brightness(.5) saturate(1.1)}
#niche{border:0;background:linear-gradient(#000d,#0006 18%,#0003 75%,#0009),${WOOD} center/cover;box-shadow:inset 0 22px 34px #000c}
#niche::before,#niche::after{content:"";position:absolute;left:0;right:0;height:22px;background:linear-gradient(#ffd9a830,#0000 30%,#0007),${WOOD} center/cover;box-shadow:0 10px 18px #000a}
#niche::before{top:-22px}#niche::after{display:none}
#plank{height:38px;background:linear-gradient(#ffe2b866 0,#ffd09a22 10px,#0008 11px,#0000 14px,#0006),${WOOD} center/cover;box-shadow:0 28px 44px #000e}
#cap{top:calc(50% + var(--S)*.5 + 44px)}
.spine{display:none;position:absolute;top:0;bottom:0;left:44%;width:12%;border-radius:3px;background:linear-gradient(90deg,#0007,#fff3 25%,#0000 60%,#0008),var(--c,#553a28);box-shadow:0 10px 18px #000a;writing-mode:vertical-rl;text-align:center;overflow:hidden;white-space:nowrap;font:600 .78rem/1 Georgia,serif;letter-spacing:.04em;color:#fff;text-shadow:0 1px 3px #000;padding:10px 0;align-items:center;justify-content:center}
.rec.as-spine .spine{display:flex}.rec.as-spine .flip{display:none}.rec.as-spine{box-shadow:none}
:root{--S:min(68vw,42dvh,440px)}
#stage{bottom:112px;transition:bottom .3s}#app.mini #stage{bottom:40px}
#bar{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(10px + env(safe-area-inset-bottom));z-index:4;width:min(560px,95vw);padding:12px 16px;border-radius:24px;background:linear-gradient(#2c1e16e6,#140d09f2);border:1px solid #ffe2b82b;box-shadow:0 18px 44px #000b,inset 0 1px #ffffff14;-webkit-backdrop-filter:blur(22px);backdrop-filter:blur(22px)}
#bar .r{display:flex;align-items:center;gap:8px}
#bar button{width:36px;height:36px;padding:0;flex:none;display:grid;place-items:center;border:0;background:none;opacity:.8}
#bar button:focus-visible{opacity:1;background:#ffffff14}@media(hover:hover) and (pointer:fine){#bar button:hover{opacity:1;background:#ffffff14}}
#bar button[aria-pressed=true]{opacity:1;color:var(--acc);background:#e9b67226}
#bar svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#bar #pp{width:48px;height:48px;opacity:1;background:var(--acc);color:#261706;box-shadow:0 6px 16px #0007}
#bar #pp svg,#bar #prev svg,#bar #next svg{fill:currentColor}
#art{width:44px;height:44px;border-radius:4px;flex:none}#art:not([src]){display:none}
#now{flex:1;min-width:0;line-height:1.25}#now b,#now span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#now span{font-size:.78rem;opacity:.65}
#bar input{padding:0;border:0;background:none;accent-color:var(--acc);min-width:0;height:4px}
#seek{flex:1}#vol{width:70px}#vol:disabled{visibility:hidden}
#bar small{opacity:.6;font-size:.72rem;font-variant-numeric:tabular-nums}
#times{margin:10px 0 4px}#ctl{justify-content:center}#ctl>span{width:70px;display:flex;justify-content:center}
#bar.min{width:min(380px,92vw);padding:6px 10px;border-radius:99px}
#bar.min #times,#bar.min #rnd,#bar.min #jump,#bar.min #ctl{display:none}
#bar #mini{display:none}#bar.min #mini{display:grid}#bar.min #fold svg{transform:rotate(180deg)}#bar.min #art{border-radius:50%}
#msg{bottom:auto;top:calc(14px + env(safe-area-inset-top))}
.flip .back.lyr{display:none;padding:22px 20px 40vh;font:700 1.25rem/1.35 var(--face);text-align:center}
.rec.kara .back.face:not(.lyr){display:none}.rec.kara .back.lyr{display:block}
.lyr h3{margin:0 0 14px;font-size:.75rem;letter-spacing:.12em;text-transform:uppercase;opacity:.75}
.lyr p{margin:0 0 14px;opacity:.38;transition:opacity .25s,transform .25s;text-transform:none;letter-spacing:0;font-size:inherit;border:0;padding:0}
.lyr p.sung{opacity:.55}
.lyr p.on{opacity:1;transform:scale(1.07)}
.lyr p.on span{background:linear-gradient(90deg,currentColor var(--p,0%),color-mix(in srgb,var(--print,#20160e) 45%,transparent) var(--p,0%));-webkit-background-clip:text;background-clip:text}
.lyr p.on span{-webkit-text-fill-color:transparent}
.lyr .plain{white-space:pre-wrap;opacity:1;font-size:1rem}
.lyr .close{position:sticky;top:0;float:left;padding:2px 10px;font-size:.8rem;background:var(--sleeve)}
@media(max-width:480px){#bar:not(.min) button{width:32px}#bar{padding:10px 12px}}
@media(max-width:800px){
.flip.on .back.face{left:-8%;right:-8%;top:-22%;bottom:-22%;padding:14px 14px 0}
.flip.on .back.lyr{padding:16px 14px 40vh;font-size:1.15rem}
}
#guest{--sleeve:#17100d;--print:#fbf4e8;--face:'Playfair Display',Georgia,serif;position:fixed;left:50%;top:calc(50% - 56px);transform:translate(-50%,-50%);z-index:3;width:calc(var(--S)*1.12);height:calc(var(--S)*1.12);border-radius:6px;overflow:hidden;background:#17100d;color:#fbf4e8;box-shadow:0 26px 60px #000d,inset 0 0 0 1px #ffffff1f;animation:rise .5s cubic-bezier(.2,1.3,.4,1)}
#app.mini #guest{top:calc(50% - 20px)}
@keyframes rise{from{opacity:0;transform:translate(-50%,-38%) scale(.9)}}
#guest canvas{position:absolute;inset:0;width:100%;height:100%}
#guest header{all:unset;position:absolute;left:14px;right:14px;top:12px;text-align:center;text-shadow:0 2px 8px #000}
#guest header b,#guest header span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#guest header b{font:700 1.25rem/1.3 var(--face)}#guest header span{opacity:.7;font-size:.85rem}
#guest footer{position:absolute;left:0;right:0;bottom:12px;display:flex;gap:8px;justify-content:center}
#guest footer button{padding:7px 14px;background:#000a}#guest footer .main{background:var(--acc)}
#guest .lyr{position:absolute;left:0;right:0;top:0;bottom:42%;overflow:auto;padding:14px 18px 30%;text-align:center;font:700 1.15rem/1.35 var(--face);background:linear-gradient(#17100df2 70%,#17100d00);display:none;touch-action:pan-y}
#guest.singing .lyr{display:block}#guest.singing header{display:none}
#app:has(#guest) #cap{visibility:hidden}
#app:has(#guest) #recs{opacity:0}
#guest{overflow:visible}#guest canvas,#guest .cover{border-radius:6px}#guest .cover{position:absolute;inset:0;width:100%;height:100%;cursor:pointer}#guest.back .cover,#guest.singing .cover{display:none}#guest:not(.back) header{display:none}#guest:not(.back) .next,#guest.singing .turn{display:none}#guest footer{white-space:nowrap;bottom:auto;top:calc(100% + 12px)}
@media(max-height:620px){#cap{display:none}}
/* lyrics for an album that is not on the shelf, on a computer: an open double sleeve, cover left and words right */
@media(min-width:701px) and (min-height:501px){
.sleek #guest.fold.singing{--room:calc(100vh - var(--barh,186px) - 86px);--h:min(560px,50vw - 75px,var(--room));top:calc(34px + (var(--room) - var(--h))/2);transform:translateX(-50%);width:calc(var(--h)*2);height:var(--h)}
.sleek #guest.fold.singing canvas,.sleek #guest.fold.singing footer{display:none}
.sleek #guest.fold.singing .cover{display:block;width:50%;object-fit:cover;border-radius:6px 0 0 6px;pointer-events:none}
.sleek #guest.fold.singing::after{content:"";position:absolute;inset:0 calc(50% - 14px);background:linear-gradient(90deg,#0000,#0005 46%,#0008 50%,#fff2 54%,#0000);pointer-events:none}
.sleek #guest.fold .lyr{inset:0 0 0 50%;padding:0 22px;border-radius:0 6px 6px 0;background:var(--sleeve);color:var(--print);font-size:1.5rem;line-height:1.3;scrollbar-width:none}
.sleek #guest.fold .lyr::before,.sleek #guest.fold .lyr::after{content:"";display:block;position:sticky;z-index:1;height:90px;margin:0 -22px;pointer-events:none}
.sleek #guest.fold .lyr::before{top:0;margin-bottom:-90px;background:linear-gradient(var(--sleeve) 25%,color-mix(in srgb,var(--sleeve) 0%,transparent))}
.sleek #guest.fold .lyr::after{bottom:0;margin-top:-90px;background:linear-gradient(color-mix(in srgb,var(--sleeve) 0%,transparent),var(--sleeve) 78%)}
.sleek #guest.fold .lyr h3{display:none}
.sleek #guest.fold .lyr p{max-width:84%;margin:0 auto 20px;transition:opacity .35s,transform .35s cubic-bezier(.2,1,.4,1)}
.sleek #guest.fold .lyr h3+p{margin-top:72px;clear:both}.sleek #guest.fold .lyr p.on{transform:scale(1.18)}.sleek #guest.fold .lyr p.plain{max-width:none;font-size:1.1rem;line-height:1.5}
.sleek #guest.fold .lyr p:last-of-type{margin-bottom:calc(var(--h)*.5)}
.sleek #guest.fold .lyr .close{float:right;top:10px;z-index:2;width:40px;height:40px;margin:10px -12px 0 0;padding:0;border:0;border-radius:50%;background:color-mix(in srgb,var(--sleeve) 80%,#000);color:var(--print);font-size:0}
.sleek #guest.fold .lyr .close::before{content:"×";font:400 1.5rem/40px Inter,sans-serif}
#app:has(#guest.fold.singing) #cap{opacity:0!important}
}
`;
document.head.append(css);

let style=get('style','flip');
const colors={};
function colorOf(a,node){
  if(colors[a.id]){node.style.setProperty('--c',colors[a.id]);return}
  const i=new Image();i.crossOrigin='anonymous';
  i.onload=()=>{try{const c=document.createElement('canvas');c.width=c.height=1;const x=c.getContext('2d');x.drawImage(i,0,0,1,1);const p=x.getImageData(0,0,1,1).data;colors[a.id]=`rgb(${p[0]},${p[1]},${p[2]})`;node.style.setProperty('--c',colors[a.id])}catch{}};
  i.src=a.img?a.img+'?c':BLANK;
}
render=function(){
  const S=parseFloat(getComputedStyle(stage.querySelector('.rec')||stage).width);
  [...$('recs').children].forEach((el,i)=>{
    const d=i-pos,a=Math.min(Math.abs(d),1),g=Math.sign(d),far=Math.max(0,Math.abs(d)-1);
    let t;
    if(style==='spines') t=`translate3d(${g*(a*S*.62+far*S*.115)}px,${a*S*.09}px,${-a*40}px) scale(${1-a*.18})`;
    else if(style==='crate') t=`translate3d(${g*(a*S*.72+far*S*.2)}px,${a*S*.13}px,${-a*60-far*4}px) rotate(${g*a*8}deg) scale(${1-a*.3})`;
    else t=`translate3d(${g*(a*S*.66+far*S*.17)}px,${a*S*.09}px,${(1-a)*70-a*90}px) rotateY(${-g*a*74}deg) scale(${1-a*.18})`;
    el.style.transform=t;
    el.style.zIndex=1000-Math.round(Math.abs(d)*10);
    el.classList.toggle('as-spine',style==='spines'&&Math.abs(d)>.5);
    el.hidden=Math.abs(d)>(style==='spines'?14:8);
  });
};
const baseDraw=draw;
draw=function(){
  baseDraw();
  [...$('recs').children].forEach((r,i)=>{const s=document.createElement('span');s.className='spine';s.textContent=shelf[i].name;r.append(s);if(style==='spines')colorOf(shelf[i],s)});
  push();
};
const pick=document.createElement('select');
pick.setAttribute('aria-label','Shelf style');
pick.append(new Option('Flip through','flip'),new Option('Spines','spines'),new Option('Record crate','crate'));
pick.value=style;pick.onchange=()=>{style=pick.value;set('style',style);if(style==='spines')[...$('recs').children].forEach((r,i)=>colorOf(shelf[i],r.querySelector('.spine')));kick()};
document.querySelector('header').append(pick);

const icon=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>';
const I={play:icon('M8 5l11 7-11 7z'),pause:icon('M7 5h3v14H7zM14 5h3v14h-3z'),prev:icon('M18 6l-9 6 9 6zM6 6v12'),next:icon('M6 6l9 6-9 6zM18 6v12'),shuf:icon('M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3'),mic:icon('M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3M5 11a7 7 0 0 0 14 0M12 18v3'),dice:icon('M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1M8.5 8.5h0M15.5 8.5h0M12 12h0M8.5 15.5h0M15.5 15.5h0'),aim:icon('M12 2v4M12 18v4M2 12h4M18 12h4M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8'),down:icon('M6 9l6 6 6-6'),plus:icon('M12 5v14M5 12h14')};
const btn=(id,label,i)=>'<button id="'+id+'" title="'+label+'" aria-label="'+label+'">'+I[i]+'</button>';
const bar=document.createElement('section');bar.id='bar';
bar.innerHTML='<div class="r"><img id="art" alt=""><div id="now"><b>Nothing playing</b><span></span></div>'+btn('mini','Play or pause','play')+btn('add','Add this album to my shelf','plus')+btn('mic','Lyrics','mic')+btn('rnd','Surprise me','dice')+btn('jump','Jump to what is playing','aim')+btn('fold','Shrink or expand the player','down')+'</div><div class="r" id="times"><small id="at">0:00</small><input id="seek" type="range" aria-label="Position" value="0" max="1"><small id="len">0:00</small></div><div class="r" id="ctl"><span>'+btn('shuf','Shuffle','shuf')+'</span>'+btn('prev','Previous','prev')+btn('pp','Play or pause','play')+btn('next','Next','next')+'<span><input id="vol" type="range" aria-label="Volume" max="100"></span></div>';
$('app').append(bar);
const fold=v=>{bar.classList.toggle('min',v);$('app').classList.toggle('mini',v);set('barmin',v);setTimeout(kick,320)};
$('fold').onclick=()=>fold(!bar.classList.contains('min'));
fold(get('barmin',false));
let st=null,stamp=0,busy=false,kara=false;
const time=ms=>Math.floor(ms/60000)+':'+String(Math.floor(ms/1000)%60).padStart(2,'0');
let lost=false,misses=0;
const at=()=>st?.item?Math.min(st.item.duration_ms,st.progress_ms+(st.is_playing&&!lost?Date.now()-stamp:0)):0;
window.songAt=at;
/* no connection: stop the clock, because nobody knows what is playing now */
function cut(v){if(lost===v)return;if(v&&st?.item){st.progress_ms=at();stamp=Date.now()}lost=v;document.body.classList.toggle('lost',v)}
addEventListener('offline',()=>cut(true));
function paint(){
  const t=st?.item;
  $('now').children[0].textContent=t?t.name:'Nothing playing';
  $('now').children[1].textContent=t?t.artists.map(x=>x.name).join(', '):'';
  const art=t?.album?.images?.[0]?.url;
  if(art){if($('art').getAttribute('src')!==art)$('art').src=art}else $('art').removeAttribute('src');
  const i=st?.is_playing?I.pause:I.play;
  $('pp').innerHTML=i;$('mini').innerHTML=i;
  $('shuf').setAttribute('aria-pressed',!!st?.shuffle_state);
  const v=st?.device;
  $('vol').disabled=!v?.supports_volume;
  if(v?.supports_volume&&document.activeElement!==$('vol'))$('vol').value=v.volume_percent;
}
setInterval(()=>{if(document.activeElement!==$('seek')){$('seek').max=st?.item?.duration_ms||1;$('seek').value=at()}$('at').textContent=time(at());$('len').textContent=time(st?.item?.duration_ms||0)},500);
const here=()=>shelf.findIndex(a=>a.id===st?.item?.album?.id);
function jump(){
  const i=here();
  if(i<0){if(st?.item)showGuest();return}
  go(i);
}
/* Podcasts and your own files have no album, so give them one the page can show */
function norm(t){
  if(!t) return t;
  if(t.type==='episode'||t.show){
    const by=[{name:t.show?.name||'Podcast'}],im=t.images?.length?t.images:t.show?.images||[];
    return{...t,odd:'show',artists:by,album:{id:'show:'+(t.show?.id||t.uri),name:t.show?.name||'',artists:by,images:im.length?im:[{url:BLANK}]}};
  }
  const al=t.album||{},artists=t.artists?.length?t.artists:[{name:''}],images=al.images?.length?al.images:[{url:BLANK}];
  if(t.id&&al.id) return images===al.images&&artists===t.artists?t:{...t,artists,album:{...al,images}};
  return{...t,odd:'file',id:t.id||t.uri,artists,album:{...al,id:'file:'+(al.name||t.uri),name:al.name||t.name,artists:al.artists?.length?al.artists:artists,images}};
}
/* What you just pressed counts until Spotify has caught up */
const wants={};
const want=(k,v)=>wants[k]={v,till:Date.now()+3000};
function settle(n){
  if(!n) return n;
  const w=(k,now)=>{const x=wants[k];if(!x)return now;if(Date.now()>x.till||x.v===now){delete wants[k];return now}return x.v};
  n.is_playing=w('play',n.is_playing);n.shuffle_state=w('shuffle',n.shuffle_state);
  if(n.device)n.device.volume_percent=w('vol',n.device.volume_percent);
  if(wants.seek){if(Date.now()<wants.seek.till&&n.item?.id===st?.item?.id){n.progress_ms=at();stamp=Date.now()}else delete wants.seek}
  return n;
}
/* Know the next few songs, and have their covers ready, before anyone taps Next */
let ahead=[],trail=[],gone=new Set(),holdTo=0,skipN=0,peekT=0;
const warm=t=>{const u=t?.album?.images?.[0]?.url;if(u)new Image().src=u};
async function peek(){
  const id=st?.item?.id,n=skipN;if(!id||st.asleep||document.hidden||$('app').hidden) return;
  try{
    const q=await api('/me/player/queue');if(!q?.currently_playing) return;
    if(st?.item?.id!==id||n!==skipN||(norm(q?.currently_playing)?.id||id)!==id) return;
    ahead=(q?.queue||[]).map(norm);ahead.slice(0,3).forEach(warm);
  }catch{}
}
window.upNext=()=>ahead;
const peekSoon=window.peekSoon=ms=>{clearTimeout(peekT);peekT=setTimeout(peek,ms)};
setInterval(()=>{if(st?.is_playing)peek()},45000);
function apply(n,dir){
  const was=st?.item,moved=was?.id!==n?.item?.id;
  st=n;window.nowSt=st;window.pollNow=poll;
  playing=st?.is_playing?st.item?.album?.id||'':'';
  const land=moved?window.turnTo?.(was,st?.item,dir,kara):null;
  window.onSong?.();mark();paint();watchGuest();land?.();
  if(moved){if(kara)sing();peekSoon(1200)}
}
/* Spotify answers with nothing once a paused device has gone quiet. Keep the song, the place in it and what comes next, so Play can carry on. */
let nulls=0,noted='',notedAt=0,later={};
const small=t=>({id:t.id,uri:t.uri,name:t.name,type:t.type,odd:t.odd,duration_ms:t.duration_ms,artists:t.artists.map(a=>({id:a.id,name:a.name})),album:{id:t.album.id,name:t.album.name,images:t.album.images,artists:(t.album.artists||[]).map(a=>({id:a.id,name:a.name}))}});
function jot(){
  const k=st.item.id+st.is_playing+st.device?.id;if(k===noted&&Date.now()-notedAt<15000) return;
  noted=k;notedAt=Date.now();
  set('lastSong',{t:Date.now(),item:small(st.item),progress_ms:at(),context:st.context&&{uri:st.context.uri},device:st.device,shuffle_state:!!st.shuffle_state,next:ahead.slice(0,20).filter(x=>x?.album).map(small)});
}
function doze(){
  if(st?.item){
    if(st.asleep||(wants.play?.v&&Date.now()<wants.play.till)||(st.is_playing&&nulls<2)) return;
    const p=at();stamp=Date.now();apply({...st,progress_ms:p,is_playing:false,asleep:true});return;
  }
  const l=get('lastSong',null);if(!l?.item||Date.now()-l.t>864e5) return;
  ahead=l.next||[];stamp=Date.now();apply({...l,is_playing:false,asleep:true});
}
/* Start a song again on a device that lost its place, the way it was: same album or list, same spot */
async function revive(item,pos,on){
  const from=st,was=from.device;
  if(!on){
    await findDevices();
    on=deviceList.find(d=>d.id===(picked||was?.id))||deviceList.find(d=>was&&d.name===was.name&&d.type===was.type);
    if(!on){if(!window.askDevice){if(!deviceList.length)throw Error(NOWHERE);on=deviceList[0]}else on=await window.askDevice(was)}
    if(!on) return;
  }
  if(pos>item.duration_ms-3000)pos=0;
  const put=b=>api('/me/player/play?device_id='+on.id,{method:'PUT',body:JSON.stringify({...b,position_ms:Math.floor(pos)})});
  const songs=()=>put({uris:[item.uri,...ahead.map(t=>t.uri).filter(u=>u&&u!==item.uri&&!/:local:/.test(u))].slice(0,50)}),list=from.context?.uri;
  if(list&&/:(album|playlist|show):/.test(list)) await put({context_uri:list,offset:{uri:item.uri}}).catch(e=>{if(!e.message||e.message===NOWHERE)throw e;return songs()});
  else await songs();
  stamp=Date.now();want('play',true);wants.play.till=Date.now()+7000;nulls=0;
  apply({...from,item,progress_ms:pos,is_playing:true,asleep:false,device:{...was,...on}},1);
  const todo=Object.values(later);later={};
  setTimeout(async()=>{for(const p of todo)await api('/me/player/'+p,{method:'PUT'}).catch(()=>{});poll()},1200);
}
async function poll(){
  if(busy||$('app').hidden||document.hidden) return;
  busy=true;
  try{
    const began=Date.now(),n=await api('/me/player?additional_types=track,episode');misses=0;cut(false);if(n?.item)n.item=norm(n.item);
    /* right after a skip Spotify can still answer with the song that was skipped */
    if(Date.now()<holdTo&&(!n?.item||gone.has(n.item.id))) setTimeout(poll,350);
    else{
      holdTo=0;gone.clear();
      if(!n?.item&&!n?.is_playing){nulls++;doze();window.turnStop?.();busy=false;return}
      nulls=0;const was=st?.item;stamp=(began+Date.now())/2;
      if(was&&n?.item&&was.id!==n.item.id){trail.push(was);trail.splice(0,trail.length-30)}
      apply(settle(n),1);window.turnStop?.();if(st?.item)jot();
    }
  }catch(e){if(/offline|reach Spotify/.test(e.message)&&(navigator.onLine===false||++misses>1))cut(true)}
  busy=false;
}
async function skipSong(dir){
  const old=st?.item,n=++skipN,path='/me/player/'+(dir>0?'next':'previous');
  if(!old){await api(path,{method:'POST'});setTimeout(poll,600);return}
  if(st.asleep){
    const t=dir>0?ahead[0]:trail.at(-1);
    if(dir<0||t){await revive(t||old,0);if(!st.asleep&&t){if(dir>0){ahead.shift();trail.push(old)}else{trail.pop();ahead.unshift(old)}}return}
    throw Error('Press play first, then skip');
  }
  const next=dir>0?ahead.shift():trail.pop();
  if(dir>0)trail.push(old);else ahead.unshift(old);
  gone.add(old.id);if(next)gone.delete(next.id);
  holdTo=Date.now()+(dir>0?5000:2500);window.touched=0;
  if(next?.album){stamp=Date.now();apply({...st,item:next,progress_ms:0,is_playing:true},dir);warm(ahead[0])}
  else window.turnWait?.(dir);
  try{await api(path,{method:'POST'})}
  catch(e){if(n===skipN){holdTo=0;gone.clear();ahead=[];setTimeout(poll,50)}throw e}
  if(n===skipN)setTimeout(poll,next?700:250);
}
window.skipSong=skipSong;
const send=(path,undo)=>run(async()=>{if(st?.asleep){delete wants[undo];if(!/^(seek|pause)/.test(path))later[path.split('?')[0]]=path;return}try{await api('/me/player/'+path,{method:'PUT'});setTimeout(poll,600)}catch(e){undo&&delete wants[undo];poll();throw e}})();
function flipPlay(v){
  st={...st,progress_ms:at(),is_playing:v};stamp=Date.now();window.nowSt=st;want('play',v);
  playing=v?st.item?.album?.id||'':'';mark();paint();
}
$('pp').onclick=$('mini').onclick=()=>{
  if(st?.is_playing){flipPlay(false);send('pause','play')}
  else if(st?.asleep) run(()=>revive(st.item,at()))();
  else if(st?.item) run(async()=>{
    flipPlay(true);
    try{const on=await pickDevice();if(!on)throw 0;want('play',true);const p=at();try{await api('/me/player/play?device_id='+on.id,{method:'PUT'})}catch{await revive(st.item,p,on)}setTimeout(poll,600)}
    catch(e){delete wants.play;poll();if(e)throw e}
  })();
  else if(shelf[target]) play(shelf[target]);
};
$('prev').onclick=run(()=>skipSong(-1));
$('next').onclick=run(()=>skipSong(1));
$('shuf').onclick=()=>{const v=!st?.shuffle_state;if(st){st.shuffle_state=v;want('shuffle',v);paint()}send('shuffle?state='+v,'shuffle')};
$('seek').onchange=e=>{const v=Math.round(e.target.value);e.target.blur();if(!st?.item)return;st.progress_ms=v;stamp=Date.now();want('seek',v);wants.seek.till=Date.now()+1500;send('seek?position_ms='+v,'seek')};
$('vol').onchange=e=>{const v=+e.target.value;e.target.blur();if(st?.device)st.device.volume_percent=v;want('vol',v);send('volume?volume_percent='+v,'vol')};
$('jump').onclick=jump;
$('rnd').onclick=()=>{
  if(shelf.length<2) return;
  stopSinging();hideGuest();window.touched=Date.now();
  let i;do{i=Math.floor(Math.random()*shelf.length)}while(i===target);
  go(i);
};
setInterval(()=>{poll()},3000);setTimeout(poll,800);

const words={};
let line=-1,sheet=null;
function stopSinging(){
  kara=false;guest?.classList.remove('singing');$('mic').setAttribute('aria-pressed',false);
  [...$('recs').children].forEach(r=>{if(r.classList.contains('kara')){r.classList.remove('kara');r.querySelector('.flip').classList.remove('on')}});
}
function sleeve(){
  hideGuest();
  if(here()!==target) go(here());
  const r=$('recs').children[target];
  if(!r) return;
  [...$('recs').children].forEach(x=>{if(x!==r){x.classList.remove('kara');x.querySelector('.flip').classList.remove('on')}});
  info();
  const back=r.querySelector('.back:not(.lyr)');
  let box=r.querySelector('.lyr');
  if(!box){box=document.createElement('div');box.className='face back lyr';back.after(box)}
  r.classList.add('kara');r.querySelector('.flip').classList.add('on');
  const paintBox=()=>{box.style.cssText=back.style.cssText};
  paintBox();setTimeout(paintBox,900);
  return box;
}
async function findWords(t){
  if(words[t.id]) return words[t.id];
  if(t.odd==='show') return words[t.id]={timed:null,plain:''};
  const res=await fetch('https://lrclib.net/api/search?'+new URLSearchParams({track_name:t.name,artist_name:t.artists[0].name}),{signal:limit(15000)});
  const all=await res.json(),near=x=>Math.abs(x.duration-t.duration_ms/1000)<4;
  const hit=all.find(x=>x.syncedLyrics&&near(x))||all.find(x=>x.plainLyrics&&near(x))||all.find(x=>x.plainLyrics);
  const timed=near(hit||{})&&hit.syncedLyrics?hit.syncedLyrics.split('\n').map(l=>l.match(/^\[(\d+):([\d.]+)\]\s*(.*)/)).filter(Boolean).map(m=>[m[1]*60000+m[2]*1000,m[3]||'♪']):null;
  words[t.id]={timed,plain:hit?.plainLyrics||''};
  return words[t.id];
}
window.songWords={find:findWords,at:()=>at(),stop:()=>{if(kara)stopSinging()}};
async function sing(){
  const t=st?.item;
  if(!kara||!t) return;
  const box=here()<0?guestLyrics():sleeve();
  if(!box) return;
  if(box.dataset.key===t.id){sheet=box;line=-1;return}
  box.dataset.key=t.id;sheet=box;line=-1;
  const fill=(...rows)=>{
    const x=el('button','Close','close');x.onclick=stopSinging;
    box.replaceChildren(x,el('h3',t.name),...rows);box.scrollTop=0;
  };
  fill(el('p','Finding lyrics'));
  try{
    await findWords(t);
    if(box.dataset.key!==t.id) return;
    const w=words[t.id];line=-1;
    if(w.timed) fill(...w.timed.map(x=>{const p=el('p','');p.append(el('span',x[1]));return p}));
    else if(w.plain) fill(el('p','No timing for this song, so scroll along yourself.'),el('p',w.plain,'plain'));
    else fill(el('p','No lyrics found for this song.'));
  }catch{delete box.dataset.key;fill(el('p','Lyrics could not load. Tap the microphone to try again.'))}
}
$('mic').onclick=()=>{
  if(kara){stopSinging();return}
  if(!st?.item){say('Play a song first, then tap the microphone');return}
  kara=true;$('mic').setAttribute('aria-pressed',true);sing();
};
setInterval(()=>{
  const w=words[st?.item?.id];
  if(!kara||!sheet||!w?.timed||sheet.dataset.key!==st.item.id) return;
  const ms=at()+250,rows=sheet.querySelectorAll('p');
  let n=-1;while(n+1<w.timed.length&&w.timed[n+1][0]<=ms)n++;
  if(n!==line){
    line=n;
    rows.forEach((p,i)=>{p.classList.toggle('on',i===n);p.classList.toggle('sung',i<n)});
    const p=rows[Math.max(0,n)];
    if(p)sheet.scrollTo({top:p.offsetTop-sheet.clientHeight*.4,behavior:'smooth'});
  }
  if(n>=0&&rows[n]){const end=w.timed[n+1]?.[0]??w.timed[n][0]+4000;rows[n].style.setProperty('--p',Math.min(100,(ms-w.timed[n][0])/Math.max(600,(end-w.timed[n][0])*.9)*100)+'%')}
},100);
new MutationObserver(m=>{if(kara&&m.some(x=>x.target.classList?.contains('flip')&&!x.target.classList.contains('on')&&x.target.parentElement.classList.contains('kara')))stopSinging()}).observe($('recs'),{subtree:true,attributes:true,attributeFilter:['class']});

let guest=null,seen=null,raf2=0;
function watchGuest(){
  const t=st?.item,k=here();
  $('add').hidden=!t||k>=0||!!t.odd;
  if(guest&&(k>=0||guest.dataset.album!==t?.album.id))hideGuest();
  if(!t){seen=null;return}
  if(guest){guest.querySelector('header b').textContent=t.name;guest.querySelector('header span').textContent=t.artists.map(x=>x.name).join(', ')}
  if(t.id===seen||!st.is_playing||drag) return;
  if(seen&&!kara&&(Date.now()-(window.touched||0)<8000||document.querySelector('dialog[open]'))) return;
  seen=t.id;
  if(kara) return;
  if(k>=0) go(k); else showGuest();
}
function hideGuest(){if(!guest)return;cancelAnimationFrame(raf2);guest.remove();guest=null}
function addPlaying(){
  const t=st?.item;if(!t||t.odd) return;
  const a=slim(t.album);a.uri=t.uri;
  stopSinging();hideGuest();add(a);$('add').hidden=true;
  setTimeout(()=>go(shelf.findIndex(x=>x.id===a.id)),60);
}
function showGuest(){
  if(guest||!st?.item) return;
  guest=document.createElement('section');guest.id='guest';guest.dataset.album=st.item.album.id;
  guest.innerHTML='<canvas></canvas><header><b></b><span></span></header><div class="lyr"></div><img class="cover" alt="Album cover" title="Flip over"><footer><button class="main">Add to shelf</button><button>Not now</button><button class="turn">Flip</button><button class="next">Change rider</button></footer>';
  guest.querySelector('b').textContent=st.item.name;
  guest.querySelector('header span').textContent=st.item.artists.map(x=>x.name).join(', ');
  const [yes,no,turn,next]=guest.querySelectorAll('footer button');yes.hidden=!!st.item.odd;
  turn.onclick=()=>guest.classList.toggle('back');
  next.onclick=()=>{const k=Object.keys(RIDERS);rider=k[(k.indexOf(rider)+1)%k.length]};
  const pickR=get('rider','mix');rider=RIDERS[pickR]?pickR:Object.keys(RIDERS)[Math.floor(Math.random()*4)];
  yes.onclick=addPlaying;no.onclick=()=>{stopSinging();hideGuest()};
  const g=guest,c=g.querySelector('.cover');c.src=st.item.album.images[0]?.url||'';c.onclick=()=>g.classList.add('back');g.querySelector('canvas').onclick=()=>g.classList.remove('back');$('app').append(guest);ride(guest.querySelector('canvas'));
}
function guestLyrics(){
  showGuest();
  if(!guest) return;
  guest.classList.add('singing');
  const box=guest.querySelector('.lyr');
  if(KIND==='Computer'&&!guest.classList.contains('fold')){guest.classList.add('fold');tint({id:'guest',img:st.item.album.images[0]?.url},box)}
  return box;
}
const RIDERS={
  dirt:{line:'#f0b35a',fill:'#0d0907',puff:'#f0b35a',up:13,flips:1},
  road:{line:'#f2efe9',fill:'#22262c',puff:'#8a929c',up:6,flips:0},
  surf:{line:'#c9f6f5',fill:'#0b5a78',puff:'#e6fbfb',up:9,flips:0},
  ski:{line:'#ffffff',fill:'#c3d3e6',puff:'#ffffff',up:13,flips:1}};
let rider='dirt';
function ride(cv){
  const c=cv.getContext('2d'),W=600,H=600;cv.width=W;cv.height=H;
  const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let phase=0,y=420,vy=0,air=false,tilt=0,spin=0,flips=0,jumps=0,wait=60,wheel=0,amp=30,last=0,dust=[];
  const wave=x=>440+Math.sin((x+phase)*.018)*amp+Math.sin((x+phase*1.6)*.041)*amp*.35;
  const line=(pts,color,w)=>{c.strokeStyle=color;c.lineWidth=w;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()};
  const dot=(x,y,r,color)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
  function tyre(x){
    c.strokeStyle='#e9e2d6';c.lineWidth=9;c.setLineDash([5,4]);c.beginPath();c.arc(x,0,27,0,7);c.stroke();c.setLineDash([]);
    for(let k=0;k<6;k++){const a=wheel+k*1.047;line([[x,0],[x+Math.cos(a)*22,Math.sin(a)*22]],'#8d857a',2)}
    dot(x,0,5,'#e9b672');
  }
  function bike(){
    tyre(-44);tyre(46);
    line([[-44,0],[-8,-8],[18,-4],[-8,-8]],'#cfc6b8',6);
    line([[46,0],[30,-40],[24,-52]],'#cfc6b8',6);
    c.fillStyle='#e2572b';c.beginPath();c.moveTo(-52,-36);c.lineTo(-14,-34);c.lineTo(10,-44);c.lineTo(32,-38);c.lineTo(14,-14);c.lineTo(-12,-14);c.closePath();c.fill();
    line([[34,-38],[62,-32]],'#e2572b',7);
    line([[-12,-36],[8,-56],[4,-24],[14,-10]],'#3f6f8f',11);
    line([[-12,-38],[2,-70]],'#f0b35a',15);
    line([[0,-66],[18,-52],[28,-52]],'#f0b35a',8);
    dot(8,-84,14,'#f6ecdd');line([[8,-86],[24,-84]],'#1d1512',7);line([[0,-97],[26,-93]],'#e2572b',5);
  }
  function road(){
    c.strokeStyle='#14171a';[-46,46].forEach(x=>{c.lineWidth=4;c.beginPath();c.arc(x,0,29,0,7);c.stroke();for(let k=0;k<8;k++){const a=wheel*1.4+k*.785;line([[x,0],[x+Math.cos(a)*27,Math.sin(a)*27]],'#9aa3ad88',1)}c.strokeStyle='#14171a'});
    line([[-46,0],[-8,2],[32,-40],[-18,-42],[-46,0]],'#18a0b0',5);line([[-18,-42],[-8,2]],'#18a0b0',5);line([[32,-46],[46,0]],'#e9e9e9',4);line([[30,-48],[44,-50],[48,-40]],'#e9e9e9',4);line([[-26,-50],[-10,-50]],'#14171a',6);
    const a=wheel*.7,fx=-8+Math.cos(a)*10,fy=4+Math.sin(a)*10;line([[-16,-54],[6,-30],[fx,fy]],'#20262d',9);line([[-14,-56],[16,-82]],'#e8483b',15);line([[16,-80],[28,-62],[44,-54]],'#e8b18c',7);
    dot(28,-94,11,'#e8b18c');c.fillStyle='#f4f4f2';c.beginPath();c.ellipse(27,-99,16,9,.2,0,7);c.fill();
  }
  function surf(){
    c.save();c.translate(0,20);c.rotate(-.06);c.fillStyle='#ff7d55';c.beginPath();c.ellipse(4,4,82,9,0,0,7);c.fill();line([[-70,3],[80,3]],'#fff3e4',3);c.restore();
    line([[-28,18],[-34,-8],[-8,-26]],'#e3a982',11);line([[34,18],[26,-10],[-8,-26]],'#e3a982',11);line([[-24,-8],[-6,-26],[20,-8]],'#ffd23f',15);
    line([[-6,-28],[8,-62]],'#e3a982',17);const w=Math.sin(phase*.03)*8;line([[8,-60],[46,-66+w]],'#e3a982',8);line([[6,-60],[-32,-58-w]],'#e3a982',8);
    dot(16,-80,13,'#e3a982');line([[6,-86],[16,-94],[26,-86]],'#6a3a1c',9);
  }
  function ski(){
    line([[-66,27],[58,27],[74,18]],'#e23b4e',6);line([[-14,24],[8,0],[-14,-24]],'#25345c',13);dot(-12,22,9,'#1a1d24');
    line([[-14,-24],[14,-56]],'#19b5a5',20);line([[10,-54],[30,-34],[42,-40]],'#19b5a5',9);line([[42,-44],[-10,22]],'#8b95a3',3);
    dot(22,-74,14,'#f2f4f8');line([[24,-76],[36,-73]],'#ff9d2e',8);line([[10,-60],[-14,-66+Math.sin(phase*.05)*6]],'#ffd23f',6);
  }
  function frame(t){
    const R=RIDERS[rider],body={dirt:bike,road,surf,ski}[rider];
    raf2=requestAnimationFrame(frame);
    const dt=Math.min(3,(t-last)/16.7||1);last=t;
    if(!cv.parentElement?.matches('.back,.singing')) return;
    const go_=st?.is_playing&&!still;
    amp+=((go_?34+10*Math.sin(t/470):8)-amp)*.05;
    if(go_){phase+=5*dt;wheel+=.28*dt}
    const ground=wave(230)-30,slope=Math.atan2(wave(276)-wave(186),90);
    if(!air){
      y=ground;tilt+=(slope-tilt)*.25;wait-=dt;
      if(go_&&wait<0&&slope<-.05){air=true;vy=-R.up-Math.random()*3;jumps++;flips=R.flips&&jumps%3===0?1:0;spin=0}
    }else{
      vy+=.48*dt;y+=vy*dt;
      if(flips&&spin<6.283)spin=Math.min(6.283,spin+.13*dt);
      else tilt+=(vy*.025-tilt)*.08;
      if(vy>0&&y>=ground){air=false;wait=70;spin=0;tilt=slope;for(let k=0;k<22;k++)dust.push({x:190+Math.random()*30,y:ground+28,vx:-2-Math.random()*6,vy:-Math.random()*5,l:1})}
    }
    c.clearRect(0,0,W,H);
    const sun=c.createRadialGradient(420,230,10,420,230,190);sun.addColorStop(0,'#e9b67255');sun.addColorStop(1,'#e9b67200');c.fillStyle=sun;c.fillRect(0,0,W,H);
    for(let k=0;k<34;k++){const h=14+(go_?Math.abs(Math.sin(t/180+k*.7)*Math.sin(t/410+k*1.9))*90:6);c.fillStyle='#e9b6722e';c.fillRect(12+k*17,330-h/2,7,h)}
    [['#3f6f8f66',34,1.3],['#e2572b88',18,.8]].forEach(([col,off,sp])=>{const pts=[];for(let x=0;x<=W;x+=8)pts.push([x,455+off+Math.sin((x+phase*sp)*.022+off)*amp*.7]);line(pts,col,4)});
    const top=[];for(let x=0;x<=W;x+=6)top.push([x,wave(x)]);
    c.fillStyle=R.fill;c.beginPath();c.moveTo(0,H);top.forEach(p=>c.lineTo(p[0],p[1]));c.lineTo(W,H);c.fill();
    line(top,R.line,5);if(go_&&!air&&rider!=='road'&&Math.random()<.6)dust.push({x:178,y:ground+28,vx:-3-Math.random()*4,vy:-Math.random()*3,l:.7});
    dust=dust.filter(p=>(p.l-=.035*dt)>0);
    dust.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=.3*dt;c.globalAlpha=p.l;dot(p.x,p.y,4,R.puff);c.globalAlpha=1});
    c.save();c.translate(230,y);c.rotate(tilt-spin);c.lineCap='round';c.lineJoin='round';body();c.restore();
  }
  raf2=requestAnimationFrame(frame);
}
$('add').onclick=addPlaying;$('add').hidden=true;
['pointerdown','wheel','keydown'].forEach(e=>stage.addEventListener(e,()=>{window.touched=Date.now();if(guest&&!document.body.classList.contains('gx')){if(kara)stopSinging();hideGuest()}},{passive:true}));
window.dropGuest=()=>{if(kara)stopSinging();hideGuest()};

/* the shelf on show is saved in its own playlist; more shelves get the same name with their own after a colon */
const NAME='My albums shelf',ABOUT='Keeps the album shelf in step across devices. One song stands for each album.';
let label=(b=>b?.on&&b.now?NAME+': '+b.now:NAME)(get('shelves',null)),turn=0;
let pid=null,ready=false,saved='',queue=Promise.resolve();
const key=()=>shelf.map(a=>a.id).join();
function needSignIn(){
  if($('resign')) return;
  const b=document.createElement('button');b.id='resign';b.className='main';b.textContent='Sign in again to sync';
  b.onclick=()=>{localStorage.removeItem('tok2');location.reload()};
  document.querySelector('header').append(b);
  say('Open the ••• menu and sign in again to turn on syncing');
}
/* Local and saved shelf are compared with the last shelf both agreed on, so nothing added on either side gets lost */
const MOST=1000,mines={};let mineNow=mines[label]=new Map(),retry=0;
const ids=l=>l.map(a=>a.id);
async function readSaved(){
  const found=new Map(),pl=pid;
  for(let off=0;off<MOST;off+=50){
    const l=(await api('/playlists/'+pl+'/items?limit=50&offset='+off)).items;
    l.forEach(x=>{const t=x.item||x.track;if(t?.album?.id&&!found.has(t.album.id))found.set(t.album.id,{...slim(t.album),uri:t.uri})});
    if(l.length<50) break;
  }
  return found;
}
function merge(there){
  const old=get('shelfBase',null),here=new Set(ids(shelf)),base=new Set(old||(there.size?ids(shelf):[])),just=id=>Date.now()-(mineNow.get(id)||0)<9e4;
  const added=shelf.filter(a=>!there.has(a.id)&&(!base.has(a.id)||just(a.id))),kept=[...there.values()].filter(a=>here.has(a.id)||!base.has(a.id));
  if(!old||key()===old.join()) return[...kept,...added];
  const keep=new Map([...kept,...added].map(a=>[a.id,a])),out=shelf.filter(a=>keep.has(a.id)).map(a=>keep.get(a.id)),has=new Set(ids(out));
  return[...out,...kept.filter(a=>!has.has(a.id))];
}
async function step(){
  /* if the shelf is swapped while Spotify answers, this run stops before it can touch the other one */
  const my=turn,same=()=>{if(turn!==my)throw Error('swapped')};
  if(!pid) for(let off=0;off<200&&!pid;off+=50){
    const l=(await api('/me/playlists?limit=50&offset='+off)).items;same();
    pid=l.find(p=>p?.name===label)?.id||null;
    if(l.length<50) break;
  }
  const there=pid?await readSaved():new Map();same();
  const was=key(),keep=shelf[target]?.id,next=pid?merge(there):shelf.slice();
  ready=true;
  const now=ids(next).join();
  if(now!==was){shelf=next;set('shelf',shelf);saved=now;target=Math.max(0,shelf.findIndex(a=>a.id===keep));pos=target;draw()}
  if(now!==[...there.keys()].join()&&(pid||next.length)){
    saved='';const list=next.slice(0,MOST);
    for(const a of list) if(!a.uri){try{a.uri=(await tracksOf(a.id))[0]?.uri}catch(e){if(!/404|not found|invalid/i.test(e.message))throw e}}
    same();set('shelf',shelf);
    if(!pid){const made=(await api('/me/playlists',{method:'POST',body:JSON.stringify({name:label,public:false,description:ABOUT})})).id;same();pid=made}
    const u=list.map(a=>a.uri).filter(Boolean),pl=pid;
    await api('/playlists/'+pl+'/items',{method:'PUT',body:JSON.stringify({uris:u.slice(0,100)})});
    for(let i=100;i<u.length;i+=100)await api('/playlists/'+pl+'/items',{method:'POST',body:JSON.stringify({uris:u.slice(i,i+100)})});
    same();clearTimeout(retry);retry=setTimeout(()=>sync(),5000);
  }
  same();saved=now;set('shelfBase',ids(next));
}
let known=new Set(ids(shelf));
function push(){
  const l=ids(shelf);if(ready)l.forEach(id=>{if(!known.has(id))mineNow.set(id,Date.now())});known=new Set(l);
  if(ready)queue=queue.then(()=>key()===saved?0:step()).catch(e=>{if(e.message==='swapped')return;clearTimeout(retry);retry=setTimeout(push,20000);say('Your shelf is not saved to Spotify yet. It will try again by itself.')});
}
async function sync(){
  if($('app').hidden) return;
  const job=queue.then(step);queue=job.catch(()=>{});
  try{await job}catch(e){if(e.message==='swapped')return;if(/scope|permission|forbidden|403/i.test(e.message))needSignIn();else{clearTimeout(retry);retry=setTimeout(sync,30000);if(!shelf.length)say('Your albums could not load yet. Trying again soon.')}}
}
window.shelfSync=sync;
window.shelfBook={
  main:NAME,label:()=>label,idle:()=>queue,
  /* show another shelf: its own list, its own playlist, its own history */
  swap(name,list,base){
    clearTimeout(retry);turn++;label=name;pid=null;saved='';ready=false;mineNow=mines[label]||=new Map();
    shelf=list;set('shelf',shelf);set('shelfBase',base);known=new Set(ids(shelf));
    target=pos=0;last=-1;draw();return sync();
  },
  async rename(name){
    await queue;const old=label;if(pid)await api('/playlists/'+pid,{method:'PUT',body:JSON.stringify({name})});
    mines[name]=mines[old]||new Map();label=name;
  }
};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&(ready||!shelf.length))sync()});
(function begin(){
  if($('app').hidden){setTimeout(begin,300);return}
  draw();
  const fresh=!shelf.length,tip=$('empty').textContent;
  if(fresh)$('empty').textContent='Getting your albums';
  sync().finally(()=>{if(fresh)$('empty').textContent=tip});
})();
})();
