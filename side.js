/* Live lyrics beside the album, only on an iPhone held sideways */
(()=>{
const W=window.songWords,mic=$('mic'),bar=$('bar');
if(!W||!/iPhone|iPod/.test(navigator.userAgent)) return;
const css=document.createElement('style');
css.textContent=`#side{display:none;--lc:#fff8ee;--ls:#000a}[data-mood=airy] #side{--lc:#1c1a22;--ls:#fffc}
@media(orientation:landscape) and (max-height:500px){
.sleek.sidelyr:not(.listen):not(.story) #side{display:block;position:fixed;z-index:2;left:calc(var(--mid) - 6px);right:var(--edge);overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;touch-action:pan-y;padding:0 16px;font:700 1.42rem/1.18 'Bricolage Grotesque',Inter,sans-serif;letter-spacing:-.015em;color:var(--lc);text-align:left;
-webkit-mask:linear-gradient(#0000,#000 20px,#000 calc(100% - 26px),#0000);mask:linear-gradient(#0000,#000 20px,#000 calc(100% - 26px),#0000);transition:opacity .4s}
#side::-webkit-scrollbar{display:none}
#side p{margin:0 0 11px;opacity:.5;text-wrap:balance;text-shadow:0 1px 10px var(--ls);transform-origin:0 50%;transition:opacity .35s,transform .35s}
#side p.sung{opacity:.32}
#side p.on{opacity:1;transform:scale(1.04);text-shadow:none;filter:drop-shadow(0 1px 5px var(--ls))}
#side p.on span{background:linear-gradient(90deg,var(--lc) var(--p,0%),color-mix(in srgb,var(--lc) 50%,#0000) var(--p,0%));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:#0000}
#side .pad{height:var(--pad,40px)}
#side p.plain{white-space:pre-wrap;opacity:.95;font-size:1.08rem;font-weight:600;line-height:1.4;text-wrap:wrap}
#side p.say.head{margin-bottom:8px;opacity:.8}#side .un{display:flex;gap:10px;align-items:center;margin-bottom:9px;letter-spacing:0}#side .un img{width:40px;height:40px;border-radius:6px;flex:none}#side .un div{min-width:0;line-height:1.2}#side .un b,#side .un small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:0 1px 10px var(--ls)}#side .un b{font-size:1rem}#side .un small{font-size:.82rem;font-weight:500;opacity:.8}
#side.tight .head{display:none}#side.tight .un small::before{content:'Up next: '}
#side p.say{font-size:1rem;font-weight:500;opacity:.75}
.sleek.sidelyr:not(.listen):not(.story) #side.tight{font-size:1.3rem;-webkit-mask:linear-gradient(#0000,#000 8px,#000 calc(100% - 16px),#0000);mask:linear-gradient(#0000,#000 8px,#000 calc(100% - 16px),#0000)}#side.tight p{margin-bottom:8px}
.sleek.sidelyr.capoff #cap{opacity:0!important}
}
@media(prefers-reduced-motion:reduce){#side p{transition:none!important}}`;
document.head.append(css);
const side=document.createElement('div');side.id='side';side.setAttribute('aria-label','Lyrics');$('app').append(side);
const mq=matchMedia('(orientation:landscape) and (max-height:500px)');
let on=true;try{on=localStorage.getItem('sideLyrics')!=='off'}catch{}
let key='',w=null,rows=[],line=-2,held=0,retry=0,was=null,box='';
const sideways=()=>mq.matches&&document.body.classList.contains('sleek');
const p=(t,c)=>{const e=document.createElement('p'),s=document.createElement('span');s.textContent=t;e.append(s);if(c)e.className=c;return e};
const pad=()=>{const d=document.createElement('div');d.className='pad';return d};
function fill(...x){side.replaceChildren(pad(),...x,pad());side.scrollTop=0;rows=x;line=-2}
async function load(t){
  key=t.id;w=null;fill(p('Finding lyrics','say'));
  try{
    const got=await W.find(t);if(key!==t.id) return;
    w=got;
    if(w.timed) fill(...w.timed.map(x=>p(x[1])));
    else if(w.plain) fill(p(w.plain,'plain'));else instead(true);
  }catch{if(key===t.id){key='';retry=Date.now()+15000;fill(p('Lyrics could not load. Trying again soon.','say'))}}
}
/* no lyrics: show the next songs in that space, unless that is switched off */
let wish=get('sideNext',true),shownNext='';
function instead(force){
  const l=wish?(window.upNext?.()||[]).slice(0,6):[],k=wish+l.map(t=>t.id).join();
  if(!force&&k===shownNext) return;
  shownNext=k;
  if(!l.length){fill(p('No lyrics found for this song.','say'));return}
  const h=document.createElement('p');h.className='say head';h.textContent='Up next';
  fill(h,...l.map(t=>{const d=document.createElement('div'),i=new Image(),x=document.createElement('div'),n=document.createElement('b'),a=document.createElement('small');
    d.className='un';i.alt='';i.src=(t.album?.images||[]).at(-1)?.url||BLANK;n.textContent=t.name;a.textContent=(t.artists||[]).map(y=>y.name).join(', ');x.append(n,a);d.append(i,x);return d}));
}
if(window.shelfUI){
  const {mk,lookB}=shelfUI,c=mk('input',{type:'checkbox',id:'nextOn',checked:wish,onchange:()=>{wish=c.checked;set('sideNext',wish);if(w&&!w.timed&&!w.plain)instead(true)}});
  lookB.append(mk('label',{},'Phone on its side: show the next songs when there are no lyrics',c));
}
/* sit between the title and whatever the player looks like right now */
function fit(){
  const cap=$('cap').getBoundingClientRect(),low=bar.getBoundingClientRect().top,same=!!$('guest')||$('title').textContent===window.nowSt.item.album?.name,off=same&&low-cap.bottom<120;
  /* the player already names the song, so with the full player open the lyrics take the title's place */
  document.body.classList.toggle('capoff',off);
  const top=off?cap.top-4:cap.bottom+4,rb=$('rb'),r=rb?.offsetWidth&&getComputedStyle(rb).visibility!=='hidden'?rb.getBoundingClientRect().top:1e4;
  const h=Math.max(0,Math.min(low,r)-6-top),k=Math.round(top)+'/'+Math.round(h);
  if(k===box) return;
  box=k;side.style.top=top+'px';side.style.height=h+'px';side.style.visibility=h<34?'hidden':'';
  side.classList.toggle('tight',h<130);side.style.setProperty('--pad',Math.min(22,h*.2)+'px');line=-2;
}
for(const e of ['touchstart','touchmove','wheel'])side.addEventListener(e,()=>held=Date.now(),{passive:true});
mic.addEventListener('click',e=>{
  if(!sideways()) return;
  e.stopImmediatePropagation();on=!on;try{localStorage.setItem('sideLyrics',on?'on':'off')}catch{}tick();
},true);
function tick(){
  const s=sideways();
  if(s!==was){if(s)W.stop();if(s||was)mic.setAttribute('aria-pressed',s&&on);was=s;box=''}
  const t=window.nowSt?.item,show=s&&on&&!!t?.artists?.length;
  document.body.classList.toggle('sidelyr',show);
  if(s)mic.setAttribute('aria-pressed',on);
  if(!show||document.hidden||document.body.classList.contains('listen')) return;
  fit();
  if(t.id!==key&&Date.now()>retry) load(t);
  if(w&&!w.timed&&!w.plain){instead();return}
  if(!w?.timed) return;
  const ms=W.at()+250;let n=-1;while(n+1<w.timed.length&&w.timed[n+1][0]<=ms)n++;
  if(n!==line){
    const jump=line===-2;line=n;
    rows.forEach((r,i)=>{r.classList.toggle('on',i===n);r.classList.toggle('sung',i<n)});
    const r=rows[Math.max(0,n)];
    if(r&&Date.now()-held>4000)side.scrollTo({top:r.offsetTop-Math.max(10,(side.clientHeight-r.offsetHeight)*(side.clientHeight<130?.3:.34)),behavior:jump?'auto':'smooth'});
  }
  if(n>=0){const a=w.timed[n][0],end=w.timed[n+1]?.[0]??a+4000;rows[n].style.setProperty('--p',Math.min(100,(ms-a)/Math.max(600,(end-a)*.9)*100)+'%')}
}
setInterval(tick,100);mq.addEventListener('change',tick);
})();
