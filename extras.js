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
#bar{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(8px + env(safe-area-inset-bottom));z-index:4;width:min(620px,96vw);padding:10px 14px;border-radius:18px;background:#160f0bd9;border:1px solid #ffffff1c;-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px)}
#bar div{display:flex;align-items:center;gap:8px}
#bar button{width:38px;height:38px;padding:0;flex:none}
#bar button[aria-pressed=true]{background:var(--acc);color:#261706}
#now{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:.85rem}
#bar input{padding:0;border:0;background:none;accent-color:var(--acc);min-width:0}
#seek{flex:1}#vol{width:84px}#bar small{opacity:.7;font-variant-numeric:tabular-nums}
#msg{bottom:auto;top:calc(14px + env(safe-area-inset-top))}
.flip.on .back.face:not(.lyr){left:50%;right:-36%}
.flip .back.lyr{left:-36%;right:50%;padding:18px;white-space:pre-wrap;font:.9rem/1.55 var(--face);visibility:hidden}
.flip.on .back.lyr{visibility:visible}
.lyr b{display:block;font-size:1.15rem;margin-bottom:8px}
@media(max-width:800px){
.flip.on .back.face:not(.lyr){left:-8%;right:-8%;top:-34%;bottom:28%;padding:12px 14px 0}
.flip.on .back h2{font-size:1.2rem}.flip.on .back p{margin:2px 0 6px;padding-bottom:4px}
.flip .back.lyr{left:-8%;right:-8%;top:74%;bottom:-22%;padding:12px 14px}
#bar div+div{flex-wrap:wrap;justify-content:center}#seek{flex:1 1 60%}#vol:disabled{display:none}
}
@media(max-height:620px){#cap{display:none}}
`;
document.head.append(css);

let style=get('style','flip');
const colors={};
function colorOf(a,node){
  if(colors[a.id]){node.style.setProperty('--c',colors[a.id]);return}
  const i=new Image();i.crossOrigin='anonymous';
  i.onload=()=>{try{const c=document.createElement('canvas');c.width=c.height=1;const x=c.getContext('2d');x.drawImage(i,0,0,1,1);const p=x.getImageData(0,0,1,1).data;colors[a.id]=`rgb(${p[0]},${p[1]},${p[2]})`;node.style.setProperty('--c',colors[a.id])}catch{}};
  i.src=a.img+'?c';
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
  [...$('recs').children].forEach((r,i)=>{const s=document.createElement('span');s.className='spine';s.textContent=shelf[i].name;r.append(s);colorOf(shelf[i],s)});
  push();
};
const pick=document.createElement('select');
pick.setAttribute('aria-label','Shelf style');
pick.append(new Option('Flip through','flip'),new Option('Spines','spines'),new Option('Record crate','crate'));
pick.value=style;pick.onchange=()=>{style=pick.value;set('style',style);kick()};
document.querySelector('header').append(pick);

const bar=document.createElement('section');bar.id='bar';
bar.innerHTML='<div><span id="now">Nothing playing</span><button id="rnd" title="Surprise me">🎲</button><button id="jump" title="Jump to what is playing">◎</button></div><div><button id="shuf" title="Shuffle" aria-pressed="false">🔀</button><button id="prev" title="Previous">⏮</button><button id="pp" class="main" title="Play or pause">▶</button><button id="next" title="Next">⏭</button><small id="at">0:00</small><input id="seek" type="range" aria-label="Position" value="0" max="1"><input id="vol" type="range" aria-label="Volume" max="100"></div>';
$('app').append(bar);
let st=null,stamp=0,busy=false,first=true;
const time=ms=>Math.floor(ms/60000)+':'+String(Math.floor(ms/1000)%60).padStart(2,'0');
const at=()=>st?.item?Math.min(st.item.duration_ms,st.progress_ms+(st.is_playing?Date.now()-stamp:0)):0;
function paint(){
  const t=st?.item;
  $('now').textContent=t?t.name+', '+t.artists.map(x=>x.name).join(', '):'Nothing playing';
  $('pp').textContent=st?.is_playing?'⏸':'▶';
  $('shuf').setAttribute('aria-pressed',!!st?.shuffle_state);
  const v=st?.device;
  $('vol').disabled=!v?.supports_volume;
  $('vol').title=v&&!v.supports_volume?'Use the volume buttons on that device':'Volume';
  if(v?.supports_volume&&document.activeElement!==$('vol'))$('vol').value=v.volume_percent;
}
setInterval(()=>{if(document.activeElement!==$('seek')){$('seek').max=st?.item?.duration_ms||1;$('seek').value=at()}$('at').textContent=time(at())},500);
function jump(){
  const i=shelf.findIndex(a=>a.id===st?.item?.album?.id);
  if(i<0){say('That album is not on your shelf');return}
  go(i);
}
async function poll(){
  if(busy||$('app').hidden||document.hidden) return;
  busy=true;
  try{
    const before=st?.item?.id;
    st=await api('/me/player');stamp=Date.now();
    playing=st?.is_playing?st.item?.album?.id||'':'';
    mark();paint();
    if(first&&playing&&shelf.some(a=>a.id===playing)){jump();first=false}
    if(before!==st?.item?.id) lyrics();
  }catch(e){}
  busy=false;
}
const send=run(async(path,method='PUT')=>{await api('/me/player/'+path,{method});setTimeout(poll,600)});
$('pp').onclick=()=>{
  if(st?.item) send(st.is_playing?'pause':'play');
  else if(shelf[target]) play(shelf[target]);
};
$('prev').onclick=()=>send('previous','POST');
$('next').onclick=()=>send('next','POST');
$('shuf').onclick=()=>send('shuffle?state='+!st?.shuffle_state);
$('seek').onchange=e=>{send('seek?position_ms='+Math.round(e.target.value));e.target.blur()};
$('vol').onchange=e=>{send('volume?volume_percent='+e.target.value);e.target.blur()};
$('jump').onclick=jump;
$('rnd').onclick=()=>{
  if(shelf.length<2) return;
  let i;do{i=Math.floor(Math.random()*shelf.length)}while(i===target);
  go(i);
};
setInterval(poll,4000);setTimeout(poll,800);

const words={};
let picked=null;
async function lyrics(){
  const r=$('recs').children[target],a=shelf[target];
  if(!r||!a||!r.querySelector('.flip.on')) return;
  const back=r.querySelector('.back:not(.lyr)');
  let box=r.querySelector('.lyr');
  if(!box){box=document.createElement('div');box.className='face back lyr';back.after(box)}
  box.style.cssText=back.style.cssText;
  const now=st?.item?.album?.id===a.id?st.item.name:picked?.id===a.id?picked.name:null;
  const show=(head,body)=>{const b=document.createElement('b');b.textContent=head;box.replaceChildren(b,document.createTextNode(body))};
  if(!now){show('Lyrics','Tap a song to see its lyrics here.');return}
  const key=a.id+'|'+now;
  if(box.dataset.key===key) return;
  box.dataset.key=key;
  show(now,'Looking for lyrics');
  try{
    if(!(key in words)){
      const res=await fetch('https://lrclib.net/api/search?'+new URLSearchParams({track_name:now,artist_name:a.by.split(',')[0]}));
      words[key]=(await res.json()).find(x=>x.plainLyrics)?.plainLyrics||'';
    }
    if(box.dataset.key===key) show(now,words[key]||'No lyrics found for this song.');
  }catch{delete box.dataset.key;show(now,'Lyrics could not load. Try again in a moment.')}
}
$('recs').addEventListener('click',e=>{const b=e.target.closest('.t');if(b){picked={id:shelf[target].id,name:b.children[1].textContent};lyrics()}});
new MutationObserver(m=>{if(m.some(x=>x.target.classList?.contains('flip')&&x.target.classList.contains('on')))lyrics()}).observe($('recs'),{subtree:true,attributes:true,attributeFilter:['class']});

const NAME='My albums shelf';
let pid=null,ready=false,saved='',queue=Promise.resolve();
const key=()=>shelf.map(a=>a.id).join();
function needSignIn(){
  if($('resign')) return;
  const b=document.createElement('button');b.id='resign';b.className='main';b.textContent='Sign in again to sync';
  b.onclick=()=>{localStorage.removeItem('tok2');location.reload()};
  document.querySelector('header').append(b);
  say('Open the ••• menu and sign in again to turn on syncing');
}
async function write(){
  if(key()===saved) return;
  const now=key(),list=shelf.slice(0,100);
  for(const a of list) if(!a.uri) a.uri=(await api('/albums/'+a.id)).tracks.items[0].uri;
  set('shelf',shelf);
  if(!pid) pid=(await api('/me/playlists',{method:'POST',body:JSON.stringify({name:NAME,public:false,description:'Keeps the album shelf in step across devices. One song stands for each album.'})})).id;
  await api('/playlists/'+pid+'/items',{method:'PUT',body:JSON.stringify({uris:list.map(a=>a.uri)})});
  saved=now;
}
function push(){if(ready)queue=queue.then(write).catch(e=>say('Sync failed: '+e.message))}
async function pull(){
  for(let off=0;off<200&&!pid;off+=50){
    const l=await api('/me/playlists?limit=50&offset='+off);
    pid=l.items.find(p=>p?.name===NAME)?.id||null;
    if(l.items.length<50) break;
  }
  if(pid){
    const found=new Map();
    for(const off of [0,50]){
      const l=await api('/playlists/'+pid+'/items?limit=50&offset='+off);
      l.items.forEach(x=>{const t=x.item||x.track;if(t?.album&&!found.has(t.album.id))found.set(t.album.id,{...slim(t.album),uri:t.uri})});
      if(l.items.length<50) break;
    }
    const keep=shelf[target]?.id;
    shelf=[...found.values()];set('shelf',shelf);saved=key();ready=true;
    target=Math.max(0,shelf.findIndex(a=>a.id===keep));pos=target;draw();
  }else if(shelf.length){ready=true;push()}
  else ready=true;
}
async function sync(){
  if($('app').hidden) return;
  try{await queue;await pull()}catch(e){if(/scope|permission|forbidden|403/i.test(e.message))needSignIn();else say('Sync failed: '+e.message)}
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ready)sync()});
setTimeout(()=>{if(!$('app').hidden){draw();sync()}},300);
})();
