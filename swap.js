/* Changing songs: the old sleeve slides off, a spinning record keeps its place, the new sleeve lands on it */
(()=>{
const app=$('app'),bar=$('bar'),art=$('art'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const css=document.createElement('style');
css.textContent=`.spun{position:absolute;pointer-events:none;border-radius:50%;box-shadow:0 10px 30px #0008}
.spun i{position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle,#0b0b0b 0 3%,var(--acc) 3.5% 31%,#0000 31.5%),conic-gradient(from 20deg,#0000,#ffffff47 30deg,#0000 65deg,#0000 180deg,#ffffff47 212deg,#0000 250deg),repeating-radial-gradient(circle,#0b0b0b 0 1.5px,#242424 2.5px 3px);animation:spin .9s linear infinite}
.spun i::after{content:"";position:absolute;left:47%;top:23%;width:6%;height:9%;border-radius:9px;background:var(--on,#111);opacity:.7}
#bar #art{position:relative;z-index:1}#bar .leaving{z-index:2}
.leaving{position:absolute;pointer-events:none;object-fit:cover}
.big{position:fixed;z-index:2}.leaving.big{z-index:3;box-shadow:0 30px 60px #000a;border-radius:4px}
@media(prefers-reduced-motion:reduce){.spun i{animation:none}}`;
document.head.append(css);
const OUT='cubic-bezier(.55,0,.85,.4)',IN='cubic-bezier(.2,1.25,.35,1)';
const rest=ms=>new Promise(r=>setTimeout(r,ms));
const ready=u=>{if(!u)return Promise.resolve();const i=new Image();i.src=u;return Promise.race([i.decode().catch(()=>{}),rest(4000)])};
const put=(e,b,host)=>{Object.assign(e.style,{left:b.left+'px',top:b.top+'px',width:b.width+'px',height:b.height+'px'});host.append(e);return e};
const disc=(cls='')=>{const d=document.createElement('div');d.className='spun '+cls;d.append(document.createElement('i'));return d};
const pic=(src,cls='')=>{const i=new Image();i.src=src;i.alt='';i.className='leaving '+cls;return i};
const gone=(e,ms)=>e.animate([{opacity:getComputedStyle(e).opacity},{opacity:0}],{duration:ms,fill:'forwards'}).finished.catch(()=>{}).then(()=>e.remove());

/* ---------- small cover in the player ---------- */
let small=null;
function artOut(dir){
  if(small){small.at=Date.now();return}
  const a=art.getBoundingClientRect(),b=bar.getBoundingClientRect();
  if(!art.getAttribute('src')||!a.width) return;
  const box={left:a.left-b.left-bar.clientLeft,top:a.top-b.top-bar.clientTop,width:a.width,height:a.height};
  const d=put(disc(),box,bar),old=put(pic(art.src),box,bar);old.style.borderRadius=getComputedStyle(art).borderRadius;
  const hide=art.animate([{opacity:0},{opacity:0}],{duration:1,fill:'forwards'});
  d.animate([{scale:.7,opacity:0},{scale:.94,opacity:1}],{duration:200,easing:'ease-out',fill:'forwards'});
  old.animate(calm?[{opacity:1},{opacity:0}]:[{opacity:1,transform:'none'},{opacity:0,transform:`translateX(${-34*dir}px) rotate(${-14*dir}deg)`}],{duration:240,easing:OUT,fill:'forwards'}).finished.catch(()=>{}).then(()=>old.remove());
  small={d,hide,dir,at:Date.now(),n:0};
}
async function artIn(url,dir){
  const s=small;if(!s)return;
  const n=++s.n;await ready(url);await rest(Math.max(0,300-(Date.now()-s.at)));
  if(small!==s||s.n!==n) return;
  small=null;s.hide.cancel();
  art.animate(calm?[{opacity:0},{opacity:1}]:[{opacity:0,transform:`translateX(${30*dir}px) rotate(${12*dir}deg) scale(.9)`},{opacity:1,offset:.4},{opacity:1,transform:'none'}],{duration:440,easing:IN});
  await rest(260);gone(s.d,160);
}

/* ---------- large cover on the shelf ---------- */
let big=null;
function clearBig(){if(!big)return;big.parts.forEach(x=>x.remove());big.anim?.cancel();big=null}
function stageNow(){
  const g=$('guest'),e=g?g.querySelector('.cover'):document.querySelector('.front-most .front'),b=e?.getBoundingClientRect();
  if(!b?.width||(g&&+getComputedStyle(g).opacity<.5)) return null;
  return {g,b,src:g?e.src:shelf[target]?.img};
}
window.turnTo=(was,now,dir=1,singing)=>{
  const same=was&&now&&was.album?.id===now.album?.id,url=now?.album?.images?.[0]?.url;
  if(!was||!now){window.turnStop();return}
  if(!same) artOut(dir);
  const before=same||singing||document.querySelector('dialog[open]')?null:stageNow(),wasGuest=$('guest');
  if(!same)clearBig();
  return ()=>{
    artIn(url,dir);
    [...$('now').children].forEach((x,i)=>x.animate(calm?[{opacity:0},{opacity:1}]:[{opacity:0,translate:18*dir+'px'},{opacity:1,translate:'0px'}],{duration:380,delay:i*50,easing:'cubic-bezier(.2,.8,.3,1)',fill:'backwards'}));
    const g=$('guest');
    if(same||singing||g===wasGuest) return;
    const me=big={parts:[],anim:null};
    if(before?.src){
      const o=put(pic(before.src,'big'),before.b,app);me.parts.push(o);
      const far=dir>0?-(before.b.right+80):innerWidth-before.b.left+80;
      o.animate(calm?[{opacity:1},{opacity:0}]:[{transform:'none'},{transform:`translateX(${far}px) rotate(${-9*dir}deg)`}],{duration:calm?200:380,easing:OUT,fill:'forwards'}).finished.catch(()=>{}).then(()=>o.remove());
    }
    if(!g) return;
    g.style.animation='none';
    const c=g.querySelector('.cover').getBoundingClientRect(),d=put(disc('big'),c,app),t0=Date.now();me.parts.push(d);
    d.animate([{scale:.8,opacity:0},{scale:.93,opacity:1}],{duration:260,easing:'ease-out',fill:'forwards'});
    me.anim=g.animate([{opacity:0},{opacity:0}],{duration:1,fill:'forwards'});
    ready(url).then(()=>rest(Math.max(0,330-(Date.now()-t0)))).then(async()=>{
      if(big!==me) return;
      me.anim.cancel();
      if(!g.isConnected){clearBig();return}
      const home='translate(-50%,-50%)',from=dir>0?innerWidth-c.left+60:-(c.right+60);
      me.anim=g.animate(calm?[{opacity:0},{opacity:1}]:[{transform:`${home} translateX(${from}px) rotate(${8*dir}deg)`},{transform:home}],{duration:calm?200:620,easing:calm?'ease':'cubic-bezier(.2,1.12,.36,1)'});
      await rest(calm?200:420);if(big===me)gone(d,200);
    });
  };
};
/* Next was tapped but the coming song is not known yet: let the record spin until Spotify answers */
let giveUp=0;
window.turnWait=dir=>{artOut(dir);clearTimeout(giveUp);giveUp=setTimeout(window.turnStop,6000)};
window.turnStop=()=>{clearTimeout(giveUp);if(small&&!small.n)artIn(art.src,small.dir)};
/* touching the shelf takes the off-shelf album away, so the record goes too */
$('stage').addEventListener('pointerdown',()=>clearBig(),{passive:true});
for(const [id,x] of [['next',5],['prev',-5]])$(id).addEventListener('click',e=>{if(!calm)$(id).firstElementChild.animate([{translate:'0px'},{translate:x+'px'},{translate:'0px'}],{duration:260,easing:'ease-out'})});
})();
