(()=>{
const ui=window.shelfUI;if(!ui) return;
const {mk,lookB,sample,toHsl,hsl,rgb,lum}=ui,body=document.body,q=(s,r=document)=>r.querySelector(s);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,deck=q('#deck'),vin=q('.vin'),pt=q('.pt'),lab=q('.lab');
document.head.append(mk('style',{textContent:`
#fly{position:fixed;left:0;top:0;z-index:20;border-radius:50%;pointer-events:none;background:radial-gradient(circle,#111 0 1.5%,var(--acc) 2% 17%,#0000 17.5%),conic-gradient(#0000,#fff3 40deg,#0000 80deg,#0000 180deg,#fff3 220deg,#0000 260deg),repeating-radial-gradient(circle,#0c0c0c 0 2px,#232323 3px 4px);box-shadow:0 34px 50px #000a;will-change:transform}
[data-ledge=table] .front-most .disc{cursor:grab}[data-ledge=table] .rec.playing .disc,.rec.out .disc{opacity:0!important}
[data-ledge=table] .front-most:not(.playing) .disc{transform:translateZ(-3px) translateX(24%)!important}
.ready .pt{box-shadow:0 0 0 5px var(--acc),0 0 60px 8px var(--acc)}.pt{transition:box-shadow .25s}
.ready .vin,.load .vin{opacity:0;transition:opacity .2s}
#deck.load .arm,#deck.wait .arm,#deck.ready .arm{rotate:0deg!important}#deck.lift .arm{rotate:8deg!important;transition-duration:.45s}
.vin.turn{animation:turn 1.3s cubic-bezier(.5,0,.3,1)}
@keyframes turn{30%{transform:translateY(-62%) scale(1.06)}70%{transform:translateY(-62%) scale(1.06) rotateY(180deg)}100%{transform:rotateY(180deg)}}
#deck .pt{background:radial-gradient(circle,#2a2624 0 30%,#1c1918 31% 60%,#262220 61% 88%,#0000 88.5% 95%,#d8d8d8 96% 98%,#777),repeating-conic-gradient(#222 0 1deg,#c9c9c9 1deg 2deg)}
.sleek #msg{top:calc(74px + env(safe-area-inset-top));bottom:auto}
.sleek #setup{padding-top:30vh}.sleek #setup h1{margin:0 0 6px;font:800 clamp(2.8rem,9vw,5rem)/1 'Bricolage Grotesque',sans-serif;letter-spacing:-.04em}.sleek #setup p{font-size:1.1rem;margin:0 0 22px;text-shadow:0 1px 14px #000}
#hint{position:fixed;z-index:4;transform:translate(-50%,-50%);padding:10px 16px;border-radius:99px;background:var(--card);color:var(--ink);border:1px solid var(--line);pointer-events:none;white-space:nowrap;font-size:.95rem}
.listen #hint{display:none}
.flip .back.notes{display:none}.rec.noting .back.face:not(.notes){display:none}.rec.noting:not(.kara) .flip .back.notes{display:flex}
.notes h3{font:700 1.05rem var(--face);margin:16px 0 6px}
.notes .txt{text-transform:none;letter-spacing:0;border:0;padding:0;margin:0 0 6px;font-size:.92rem;line-height:1.5;opacity:.95}
.notes dl{display:grid;grid-template-columns:auto 1fr;gap:4px 14px;margin:0;font-size:.9rem;line-height:1.35}.notes dt{opacity:.7}.notes dd{margin:0}
.notes .who{grid-template-columns:minmax(0,1fr) minmax(0,1.3fr)}.notes .who dt{opacity:1;font-weight:700}
.notes a{color:inherit;font-size:.82rem}
.others{display:grid;grid-template-columns:repeat(auto-fill,minmax(74px,1fr));gap:12px 10px;padding-bottom:14px}
.others div{position:relative}.others button{font:inherit}.others .go{all:unset;cursor:pointer;display:block;width:100%;font-size:.78rem;line-height:1.25}.others .go:focus-visible{outline:2px solid currentColor}
.others img{display:block;width:100%;aspect-ratio:1;border-radius:2px;margin-bottom:4px}
.others .plus{width:100%;margin-top:5px;padding:5px 0;font-size:.76rem}
@media(max-width:700px){.sleek .foot small{display:none}.sleek .foot button{padding:5px 10px}}
#wall{position:fixed;inset:-14%;overflow:hidden;display:flex;flex-direction:column;justify-content:center;gap:14px;transform:rotate(-5deg);opacity:0;transition:opacity 1.4s;pointer-events:none;z-index:1}
#wall div{display:flex;gap:14px;width:max-content;flex:none;animation:slide linear infinite;will-change:transform}#wall div:nth-child(2n){animation-direction:reverse}
#wall img{height:var(--h);width:var(--h);border-radius:3px;flex:none;box-shadow:0 8px 20px #0007}
@keyframes slide{to{transform:translateX(calc(-50% - 7px))}}
#hero{position:fixed;left:50%;top:43%;width:min(54vh,72vw);height:min(54vh,72vw);margin:calc(min(54vh,72vw)/-2) 0 0 calc(min(54vh,72vw)/-2);border-radius:4px;z-index:2;box-shadow:0 40px 90px #000d,0 0 0 1px #0006;pointer-events:none}
.walls #wall{opacity:1}.listen.walls #stage,.listen.walls #guest{opacity:0!important}
.walls::after{content:"";position:fixed;inset:62% 0 0;z-index:2;background:linear-gradient(#0000,#000c);pointer-events:none}.walls #amb{z-index:3;color:#fff;text-shadow:0 2px 20px #000}
#month{width:100vw;height:100%;max-width:100vw;max-height:100%;margin:0;border:0;border-radius:0;padding:22px clamp(18px,4vw,60px) 40px;background:var(--pb);color:var(--pi);overflow:auto;-webkit-backdrop-filter:none;backdrop-filter:none}
#month nav{display:flex;gap:8px;justify-content:flex-end}#month nav button{border-color:currentColor;color:inherit;background:none}#month nav .prev{margin-right:auto}
#month h1{margin:14px 0 10px;font:800 clamp(3.6rem,17vw,15rem)/.8 'Bricolage Grotesque',sans-serif;letter-spacing:-.035em;margin-left:-.03em}
#month>p{margin:0 0 26px;font-size:1.1rem}
.sky5{display:flex;align-items:flex-end;gap:clamp(8px,1.4vw,20px);border-bottom:6px solid;margin-bottom:26px}
.sky5 button{all:unset;cursor:pointer;flex:var(--w) 1 0;min-width:0}.sky5 button:focus-visible{outline:4px solid}
.sky5 img{display:block;width:100%;aspect-ratio:1;box-shadow:0 0 26px #0005}
.cap5{margin:-14px 0 30px;font-size:1.15rem;line-height:1.35}.cap5 b{font-weight:800}
.lists{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:26px 40px}
.lists h2{margin:0 0 8px;font-size:1.5rem;letter-spacing:-.02em}.lists ol,.lists ul{margin:0;padding:0;list-style:none}
.lists li{padding:7px 0;border-top:1px solid color-mix(in srgb,currentColor 30%,#0000);line-height:1.3;font-weight:600}.lists li small{display:block;font-weight:400;opacity:.8;font-size:.9rem}
@media(max-width:700px){.sky5{flex-wrap:wrap}.sky5 button:first-child{flex:1 0 100%}.sky5 button{flex:1 1 0}}
@media(prefers-reduced-motion:reduce){#wall div,.vin.turn{animation:none}}
`}));

/* ---------- sides A and B ---------- */
let side=null,dropped='',fetching='';
function where(){
  const t=window.nowSt?.item;if(!t?.album) return null;
  const L=cache[t.album.id],i=L?L.findIndex(x=>x.uri===t.uri||x.name===t.name):t.disc_number>1?-1:(t.track_number||0)-1,n=L?L.length:t.album.total_tracks||0;
  return{id:t.album.id,L,i,half:Math.ceil(n/2),side:i<0||n<2?'':i<Math.ceil(n/2)?'A':'B'};
}
window.sideTurn=()=>{
  const w=where(),old=side;side=w;
  if(!w) return'swap';
  if(dropped===w.id){dropped='';return'same'}
  if(!old||old.id!==w.id) return'swap';
  if(!w.side||!old.side||old.side===w.side) return'same';
  say('Side '+w.side);setTimeout(()=>{if($('msg').textContent==='Side '+w.side)say('')},3000);
  if(!calm){
    vin.classList.add('turn');deck.classList.add('lift');setTimeout(()=>{vin.classList.remove('turn');tick()},1300);setTimeout(()=>deck.classList.remove('lift'),1500);
    const d=q('.rec.playing.front-most .disc');
    if(d&&body.dataset.ledge!=='table')d.animate([{transform:'translateZ(-3px) translateX(32%)'},{transform:'translateZ(-3px) translateX(100%)',offset:.35},{transform:'translateZ(-3px) translateX(100%) rotateY(180deg)',offset:.65},{transform:'translateZ(-3px) translateX(32%) rotateY(180deg)'}],{duration:1600,easing:'ease-in-out'});
  }
  return'turn';
};
window.sideAt=ms=>{
  const w=where();if(!w?.L||w.i<0) return null;
  const a=w.side==='B'?w.half:0,l=w.L.slice(a,w.side==='A'?w.half:undefined),len=x=>x.reduce((s,t)=>s+t.duration_ms,0);
  return (len(w.L.slice(a,w.i))+ms)/(len(l)||1);
};

/* ---------- drop the needle ---------- */
const hint=mk('div',{id:'hint',textContent:'Drag a record here to play it',hidden:true});$('app').append(hint);
let cand=null,carry=null;
const table=()=>body.dataset.ledge==='table',mid=e=>{const r=e.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,h:r.height}};
const put=(f,x,y,sx=1,sy=sx)=>f.style.transform=`translate(${x-f.w/2}px,${y-f.w/2}px) scale(${sx},${sy})`;
function pull(e){
  const rec=cand.rec,w=rec.offsetWidth*.94,m=mid(rec),f=mk('div',{id:'fly'});
  f.w=w;f.style.width=f.style.height=w+'px';$('app').append(f);
  carry={rec,f,a:shelf[target],ox:cand.disc?m.x+w*.24-cand.x:0,oy:cand.disc?m.y-cand.y:0,t:performance.now()};
  rec.classList.add('out');clearTimeout(hold);drag=null;pos=target;kick();navigator.vibrate?.(12);cand=null;glide(e);
}
function glide(e){
  const k=Math.max(.25,1-(performance.now()-carry.t)/350),d=mid(pt),x=e.clientX+carry.ox*k,y=e.clientY+carry.oy*k;
  const far=Math.hypot(x-d.x,y-d.y),near=Math.max(0,1-far/(d.w*1.1)),s=1+near*(d.w/carry.f.w-1);
  carry.x=x;carry.y=y;carry.sx=s;carry.sy=s*(1-near*(1-d.h/d.w));carry.over=far<d.w*.6;
  deck.classList.toggle('ready',carry.over);put(carry.f,x,y,carry.sx,carry.sy);
}
function drop(ok){
  const c=carry,f=c.f;carry=null;deck.classList.remove('ready');
  const to=ok?mid(pt):mid(c.rec),s=ok?to.w/f.w*.91:1,sy=ok?to.h/f.w*.91:1;
  const end=()=>{f.remove();c.rec.classList.remove('out')};
  if(ok){
    set('dropped',true);dropped=c.a.id;deck.classList.add('load','wait');
    const done=()=>{lab.textContent=c.a.name.slice(0,18);deck.classList.remove('load');vin.classList.remove('off');tick();navigator.vibrate?.(20);end();play(c.a).then(()=>setTimeout(()=>window.pollNow?.(),600))};
    let n=0;const free=setInterval(()=>{if((window.nowSt?.item?.album?.id===c.a.id&&window.nowSt.is_playing)||++n>25){clearInterval(free);deck.classList.remove('wait');if(n>25)dropped=''}},250);
    f.animate([{transform:f.style.transform},{transform:`translate(${to.x-f.w/2}px,${to.y-f.w/2-26}px) scale(${s*1.04},${sy*1.04})`,offset:.55},{transform:`translate(${to.x-f.w/2}px,${to.y-f.w/2}px) scale(${s},${sy})`}],{duration:calm?1:420,easing:'ease-in',fill:'forwards'}).onfinish=done;
  }else f.animate([{transform:f.style.transform},{transform:`translate(${to.x-f.w/2}px,${to.y-f.w/2}px)`}],{duration:calm?1:340,easing:'cubic-bezier(.3,1.3,.5,1)',fill:'forwards'}).onfinish=end;
}
stage.addEventListener('pointerdown',e=>{
  cand=null;const rec=$('recs').children[target];
  if(e.button||carry||!table()||!rec||q('.flip',rec).classList.contains('on')||q('#guest')||e.target.closest('.rec')!==rec) return;
  const disc=!!e.target.closest('.disc');cand={rec,disc,x:e.clientX,y:e.clientY};
  if(disc){e.stopImmediatePropagation();window.touched=Date.now();ac||=new (window.AudioContext||window.webkitAudioContext)();ac.resume();stage.setPointerCapture(e.pointerId)}
},true);
stage.addEventListener('pointermove',e=>{
  if(carry){e.stopImmediatePropagation();glide(e);return}
  if(!cand) return;
  const dx=Math.abs(e.clientX-cand.x),dy=Math.abs(e.clientY-cand.y);
  if(cand.disc?dx+dy>7:dy>14&&dy>dx*1.4){e.stopImmediatePropagation();pull(e)}
  else if(!cand.disc&&dx>16)cand=null;
},true);
const letGo=e=>{
  window.touched=Date.now();
  if(carry){e.stopImmediatePropagation();drop(carry.over&&e.type==='pointerup');cand=null;return}
  if(cand?.disc){e.stopImmediatePropagation();if(e.type==='pointerup')flip()}
  cand=null;
};
stage.addEventListener('pointerup',letGo,true);stage.addEventListener('pointercancel',letGo,true);

/* ---------- liner notes ---------- */
const notes={},plain=s=>s.toLowerCase().normalize('NFKD').replace(/\(.*?\)|\[.*?\]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const wp=async o=>Object.values((await(await fetch('https://en.wikipedia.org/w/api.php?'+new URLSearchParams({origin:'*',action:'query',format:'json',redirects:1,...o}))).json()).query?.pages||{}).sort((a,b)=>a.index-b.index);
async function article(a){
  const by=a.by.split(', ')[0],name=a.name.replace(/\s*[(\[].*$/,'')||a.name;
  const look=s=>wp({generator:'search',gsrlimit:6,prop:'description',gsrsearch:s});
  let p=(await look('"'+name+'" '+by+' album')).find(p=>/\b(album|EP|extended play|mixtape)\b/i.test(p.description||'')&&plain(p.title)===plain(name)&&plain(p.description).includes(plain(by))),kind='album';
  if(!p){kind='artist';p=(await look(by+' musician OR band')).find(p=>plain(p.title)===plain(by)&&/band|sing|music|duo|rapper|group|trio|project|producer/i.test(p.description||''))}
  if(!p) return null;
  const x=(await wp({titles:p.title,prop:'extracts|info',inprop:'url',explaintext:1}))[0];if(!x?.extract) return null;
  const parts=x.extract.split(/\n(==+) (.+?) ==+\n/),who=[];
  if(kind==='album')for(let i=1,on=0;i<parts.length;i+=3){
    const lv=parts[i].length;
    if(on&&lv<=on)break;
    if(!on&&/personnel|credits/i.test(parts[i+1]))on=lv;
    if(on)parts[i+2].split('\n').forEach(l=>{const m=l.match(/^(.{2,60}?)\s+[–—-]\s+(.{2,})$/);if(m)who.push([m[1],m[2]])});
  }
  let text=parts[0].trim().split('\n').slice(0,2).join(' ');
  if(text.length>620){const cut=text.slice(0,620);text=cut.slice(0,cut.lastIndexOf('. ')+1)||cut+'…'}
  return{text,who:who.slice(0,26),url:x.fullurl,kind};
}
async function gather(a){
  const full=await api('/albums/'+a.id),art=full.artists[0];
  const [wiki,more]=await Promise.all([article(a).catch(()=>null),api('/artists/'+art.id+'/albums?include_groups=album&limit=10').catch(()=>null)]);
  const seen=new Set([plain(a.name)]);
  return{full,wiki,more:(more?.items||[]).filter(x=>{const k=plain(x.name);return x.id!==a.id&&!seen.has(k)&&seen.add(k)}).slice(0,8)};
}
const row=(dl,a,b)=>b&&dl.append(mk('dt',{textContent:a}),mk('dd',{textContent:b}));
async function fill(box,a){
  const foot=mk('div',{className:'foot'},mk('button',{textContent:'↺ Track list',onclick:()=>third(box.closest('.rec'),false)}));
  const wait=mk('p',{className:'txt',textContent:'Looking up the credits'});
  box.replaceChildren(mk('h2',{textContent:a.name}),mk('p',{textContent:a.by}),wait,foot);
  let n;try{n=await(notes[a.id]||=gather(a))}catch(e){delete notes[a.id];wait.textContent='The liner notes could not load. '+e.message;return}
  const f=n.full,T=f.tracks.items,min=Math.round(T.reduce((s,t)=>s+t.duration_ms,0)/6e4),d=mk('dl');
  row(d,'Released',f.release_date_precision==='day'?new Date(f.release_date+'T12:00').toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'}):f.release_date);
  row(d,'Label',f.label);row(d,'Length',f.total_tracks+(f.total_tracks===1?' song':' songs')+(T.length===f.total_tracks?', '+(min>59?Math.floor(min/60)+' hr '+min%60+' min':min+' minutes'):''));
  const out=[d];
  if(n.wiki){out.push(mk('h3',{textContent:n.wiki.kind==='album'?'About the record':'About '+a.by.split(', ')[0]}),mk('p',{className:'txt',textContent:n.wiki.text}));
    const l=mk('a',{href:n.wiki.url,target:'_blank',rel:'noopener',textContent:'From Wikipedia, CC BY-SA'});
    if(n.wiki.who.length){const w=mk('dl',{className:'who'});n.wiki.who.forEach(x=>row(w,...x));out.push(l,mk('h3',{textContent:'Who made it'}),w)}else out.push(l)}
  if(n.more.length){
    const g=mk('div',{className:'others'},...n.more.map(x=>{const s=slim(x),i=new Image();i.src=s.img;i.alt='';
      const has=()=>shelf.findIndex(y=>y.id===s.id),t=mk('button',{className:'go',onclick:()=>{const k=has();if(k>=0){flip();go(k)}else play(s)}},i,mk('b',{textContent:s.name}),mk('span',{textContent:' '+x.release_date.slice(0,4)}));t.title=has()>=0?'Go to it on your shelf':'Play it';
      const c=mk('div',{},t);if(has()<0)c.append(mk('button',{className:'plus',textContent:'Add to shelf',onclick:()=>add(s)}));return c}));
    out.push(mk('h3',{textContent:'More from '+f.artists[0].name}),g)}
  wait.replaceWith(...out);
}
function third(rec,on){
  const flipEl=q('.flip',rec),big=1.16,swap=()=>{rec.classList.toggle('noting',on);const b=q('.notes',rec);if(b)b.scrollTop=0};
  if(calm){swap();return}
  const a=on?[180,270,90]:[180,90,270];
  flipEl.animate([{transform:`rotateY(${a[0]}deg) scale(${big})`},{transform:`rotateY(${a[1]}deg) scale(${big})`}],{duration:230,easing:'ease-in'}).onfinish=()=>{swap();flipEl.animate([{transform:`rotateY(${a[2]}deg) scale(${big})`},{transform:`rotateY(180deg) scale(${big})`}],{duration:380,easing:'cubic-bezier(.2,1.2,.4,1)'})};
}
function openNotes(rec,a){
  const back=q('.back',rec);let box=q('.notes',rec);
  if(!box){box=mk('div',{className:'face back notes'});q('.flip',rec).append(box)}
  box.style.cssText=back.style.cssText;fill(box,a);third(rec,true);
}
new MutationObserver(()=>$('recs').querySelectorAll('.back:not(.lyr):not(.notes) .foot').forEach(f=>{
  if(q('.ln',f)) return;
  const rec=f.closest('.rec');q('button',f).after(mk('button',{className:'ln',textContent:'Liner notes',onclick:()=>openNotes(rec,shelf[[...$('recs').children].indexOf(rec)])}));
})).observe($('recs'),{childList:true,subtree:true});

/* ---------- wall of records ---------- */
let wall=null,hero=null,heroOf='',turnT=0;
const small=u=>u.replace('ab67616d0000b273','ab67616d00001e02');
function build(){
  wall?.remove();
  const tall=innerHeight>innerWidth,n=tall?6:4,h=innerHeight*1.28/n-14;wall=mk('div',{id:'wall'});wall.style.setProperty('--h',h+'px');
  for(let r=0;r<n;r++){
    const mix=shelf.slice().sort(()=>Math.random()-.5),half=[];while(half.length*(h+14)<innerWidth*1.35)half.push(...mix);
    const d=mk('div');d.append(...[...half,...half].map(a=>{const i=new Image();i.alt='';i.decoding='async';i.dataset.id=a.id;i.onerror=()=>{i.onerror=null;i.src=a.img};i.src=small(a.img);return i}));
    d.style.animationDuration=half.length*(h+14)/(13+r%3*3)+'s';wall.append(d);
  }
  $('app').append(wall);
}
function step(){
  const al=window.nowSt?.item?.album,src=al?.images?.[0]?.url;if(!body.classList.contains('walls')||!src||heroOf===al.id) return;
  heroOf=al.id;const old=hero;hero=new Image();hero.id='hero';hero.alt=al.name;hero.src=src;$('app').append(hero);
  if(old)old.animate([{transform:'none',opacity:1},{transform:'scale(.45)',opacity:0}],{duration:700,easing:'ease-in',fill:'forwards'}).onfinish=()=>old.remove();
  const from=[...wall.querySelectorAll('img')].filter(i=>i.dataset.id===al.id).map(mid).find(m=>m.x>0&&m.x<innerWidth&&m.y>0&&m.y<innerHeight),me=mid(hero);
  hero.animate([{transform:from?`translate(${from.x-me.x}px,${from.y-me.y}px) scale(${from.w/me.w*.9}) rotate(-5deg)`:'scale(.5)',opacity:from?1:0},{transform:'scale(1.05)',opacity:1,offset:.75},{transform:'none',opacity:1}],{duration:calm?1:1500,easing:'cubic-bezier(.3,.9,.3,1)'});
}
function walls(v){
  if(v===body.classList.contains('walls')) return;
  if(v){build();void wall.offsetWidth;body.classList.add('walls');heroOf='';setTimeout(step,500)}
  else{body.classList.remove('walls');hero?.remove();hero=null;const w=wall;wall=null;setTimeout(()=>w?.remove(),1400)}
}
let was=false;
new MutationObserver(()=>{
  const on=body.classList.contains('listen');if(on===was) return;was=on;clearInterval(turnT);
  const kind=get('show','both');
  if(on&&kind!=='album'&&shelf.length>5){walls(true);if(kind==='both')turnT=setInterval(()=>walls(!body.classList.contains('walls')),180000)}
  if(!on)walls(false);
}).observe(body,{attributes:true,attributeFilter:['class']});
const pickShow=mk('select',{onchange:e=>set('show',e.target.value)});
[['both','Take turns'],['wall','Wall of records'],['album','One album']].forEach(([v,n])=>pickShow.append(new Option(n,v)));pickShow.value=get('show','both');pickShow.setAttribute('aria-label','What the display shows');pickShow.style.cssText='width:100%;border-radius:14px;min-height:44px';
lookB.append(mk('h3',{textContent:'What the display shows'}),pickShow);

/* ---------- your month in records ---------- */
const poster=mk('dialog',{id:'month'});$('app').append(poster);
const keyNow=()=>{const d=new Date(Date.now()-14*864e5);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')};
async function snap(){
  const [a,t1,t2]=await Promise.all(['/me/top/artists?limit=10&time_range=short_term','/me/top/tracks?limit=50&time_range=short_term','/me/top/tracks?limit=50&offset=50&time_range=short_term'].map(p=>api(p)));
  const T=[...(t1?.items||[]),...(t2?.items||[])],A={};
  T.forEach((t,i)=>{if(t.album.album_type==='single')return;const x=A[t.album.id]||={...slim(t.album),s:0};x.s+=110-i});
  const m=get('months',{}),k=keyNow();
  m[k]={at:Date.now(),albums:Object.values(A).sort((x,y)=>y.s-x.s).slice(0,6),artists:(a?.items||[]).slice(0,6).map(x=>x.name),songs:T.slice(0,6).map(t=>[t.name,t.artists.map(x=>x.name).join(', ')])};
  Object.keys(m).sort().slice(0,-24).forEach(x=>delete m[x]);set('months',m);return k;
}
async function show(k){
  const m=get('months',{}),d=m[k],keys=Object.keys(m).sort(),i=keys.indexOf(k),when=new Date(k+'-15T12:00'),name=x=>new Date(x+'-15T12:00').toLocaleDateString('en-US',{month:'long'});
  const pal=d.albums[0]?await sample(d.albums[0].img):null,v=pal&&pal.map(toHsl).sort((a,b)=>b[1]*(1-Math.abs(b[2]-.5))-a[1]*(1-Math.abs(a[2]-.5)))[0];
  const bg=v?hsl(v[0],Math.min(.85,v[1]),Math.max(.22,Math.min(.6,v[2]*.8))):[.55,.2,.12],lin=lum(bg.map(c=>c<=.04?c/12.9:((c+.055)/1.055)**2.4));
  poster.style.setProperty('--pb',rgb(bg));poster.style.setProperty('--pi',lin>.18?'#140d08':'#fffaf0');
  const nav=mk('nav');if(i>0)nav.append(mk('button',{className:'prev',textContent:name(keys[i-1]),onclick:()=>show(keys[i-1])}));if(i<keys.length-1)nav.append(mk('button',{textContent:name(keys[i+1]),onclick:()=>show(keys[i+1])}));nav.append(mk('button',{textContent:'Close',onclick:()=>poster.close()}));
  const list=(t,l,tag='ol')=>l.length?mk('section',{},mk('h2',{textContent:t}),mk(tag,{},...l.map(x=>{const li=mk('li',{textContent:Array.isArray(x)?x[0]:x});if(Array.isArray(x)&&x[1])li.append(mk('small',{textContent:x[1]}));return li}))):'';
  const finds=Object.values(get('radioFb',{}).up||{}).filter(x=>x.at&&x.at>d.at-31*864e5&&x.at<=d.at+864e5).sort((a,b)=>b.at-a.at).slice(0,6).map(x=>[x.song||x.n,x.song?x.n:'']);
  const top=d.albums[0];
  poster.replaceChildren(nav,mk('h1',{textContent:name(k)}),mk('p',{textContent:'What you played most in the four weeks up to '+new Date(d.at).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'})}),
    ...(top?[mk('div',{className:'sky5'},...d.albums.map((a,j)=>{const im=new Image();im.src=a.img;im.alt=a.name+' by '+a.by;const b=mk('button',{title:a.name+' by '+a.by,onclick:()=>{poster.close();const s=shelf.findIndex(x=>x.id===a.id);if(s>=0)go(s);else play(a)}},im);b.style.setProperty('--w',[10,6.6,5.2,4.2,3.5,3][j]);return b})),
      mk('p',{className:'cap5'},mk('b',{textContent:top.name}),' by '+top.by+(d.albums.length>1?', followed by '+d.albums.slice(1).map(a=>a.name).join(', '):''))]:[]),
    mk('div',{className:'lists'},list('Artists',d.artists),list('Songs',d.songs),list('Radio finds',finds,'ul')));
  poster.scrollTop=0;if(!poster.open)poster.showModal();
}
const head=q('header');
head.insertBefore(mk('button',{textContent:'Your month in records',onclick:run(async()=>{head.hidden=true;say('Printing your poster');let k;try{k=await snap()}catch(e){k=Object.keys(get('months',{})).sort().at(-1);if(!k)throw e}say('');await show(k)})}),q('#look'));
if(get('tok2',null)&&Date.now()-(get('months',{})[keyNow()]?.at||0)>20*36e5)setTimeout(()=>snap().catch(()=>{}),9000);

/* ---------- small upkeep ---------- */
setInterval(()=>{
  if($('app').hidden) return;
  const id=window.nowSt?.item?.album?.id;
  if(id&&!cache[id]&&fetching!==id){fetching=id;api('/albums/'+id).then(a=>cache[id]||=a.tracks.items).catch(()=>{})}
  $('recs').querySelectorAll('.noting').forEach(r=>{if(!q('.flip',r).classList.contains('on')&&!r.off){r.off=1;setTimeout(()=>{r.off=0;if(!q('.flip',r).classList.contains('on'))r.classList.remove('noting')},700)}});
  const want=table()&&!get('dropped',false)&&shelf.length&&!carry&&!q('.flip.on')&&!q('#guest')&&!q('.sheet.open');
  hint.hidden=!want;if(want){const m=mid(pt);hint.style.left=Math.max(130,Math.min(innerWidth-130,m.x))+'px';hint.style.top=m.y+'px'}
  const am=q('#amb');if(am)am.style.visibility=window.nowSt?.item?'':'hidden';
  step();
},400);
})();
