/* Records pressed in the album's colors, and the shelf waking up when the page opens */
(()=>{
const ui=window.shelfUI;if(!ui) return;
const {mk,sample,toHsl,hsl,rgb}=ui,body=document.body,recs=$('recs'),still_=matchMedia('(prefers-reduced-motion:reduce)').matches;
const GROOVE='conic-gradient(#0000,#ffffff5c 34deg,#0000 74deg,#0000 180deg,#ffffff5c 214deg,#0000 254deg),repeating-radial-gradient(circle,#0000 0 2px,#0000002e 3px 4px)';
document.head.append(mk('style',{textContent:`
[data-vinyl=match] .rec[style*="--vf"] .disc i{background:radial-gradient(circle,#111 0 1.5%,#f7ecd7 2% 5%,rgb(var(--tint)) 5.5% 16.5%,#0003 17% 18%,#0000 18.5%),${GROOVE},var(--vf);box-shadow:0 8px 20px #000a,inset 0 0 0 2px #ffffff2e}
[data-vinyl=match][style*="--pvf"] #deck .vin{background:${GROOVE},var(--pvf)}
[data-vinyl=match][style*="--pvf"] .spun i{background:radial-gradient(circle,#0b0b0b 0 3%,#f7ecd7 3.5% 10%,var(--acc) 10.5% 31%,#0000 31.5%),${GROOVE},var(--pvf)}
#dawn{position:fixed;inset:0;z-index:1;background:#080605;pointer-events:none}
body.asleep #recs,body.asleep #plank,body.asleep #deck,body.asleep #cap,body.asleep #bar,body.asleep .top,body.asleep #more,body.asleep #guest{opacity:0!important}`}));

/* ---------- colored vinyl ---------- */
const num=s=>[...s].reduce((n,c)=>(n*31+c.charCodeAt(0))>>>0,7),fills={};
async function fill(id,img){
  if(!img) return '';
  if(fills[id]) return fills[id];
  const pal=await sample(img);if(!pal) return '';
  const s=pal.map(toHsl),v=s.slice().sort((a,b)=>b[1]*(1-Math.abs(b[2]-.5))-a[1]*(1-Math.abs(a[2]-.5))),plain=v[0][1]<.14;
  const A=plain?[.62,.60,.57]:hsl(v[0][0],Math.min(.92,v[0][1]*1.1),Math.max(.36,Math.min(.56,v[0][2]))),far=v.slice(1).find(x=>x[1]>.2&&Math.abs(x[0]-v[0][0])>24);
  const B=plain?[.16,.16,.17]:far?hsl(far[0],Math.min(.9,far[1]*1.1),Math.max(.3,Math.min(.72,far[2]))):hsl(v[0][0]+12,Math.min(.8,v[0][1]),A.reduce((x,y)=>x+y)/3>.42?.24:.74);
  const a=rgb(A),b=rgb(B),k=num(id),turn=k%360;
  /* each album keeps its own pressing: clear color, marble or splatter */
  const style=k%3;
  if(style===1) return fills[id]=`conic-gradient(from ${turn}deg,${a},${b} 11%,${a} 24%,${a} 38%,${b} 49%,${a} 63%,${b} 78%,${a} 90%)`;
  if(style===2){let n=k;const next=()=>(n=(n*1103515245+12345)>>>0)/4294967296;
    return fills[id]=Array.from({length:16},()=>{const w=next()*6.283,d=22+next()*25,z=1.2+next()*3.6;return `radial-gradient(ellipse ${(z*(1+next())).toFixed(1)}% ${z.toFixed(1)}% at ${(50+Math.cos(w)*d).toFixed(1)}% ${(50+Math.sin(w)*d).toFixed(1)}%,${b} 88%,#0000)`}).join(',')+`,linear-gradient(${a},${a})`}
  return fills[id]=`radial-gradient(circle at 34% 28%,#ffffff40,#0000 46%),linear-gradient(${a},${a})`;
}
let nowKey='';
window.paintVinyl=async()=>{
  if(get('vinyl','match')!=='match'||$('app').hidden||document.hidden||window.gliding) return;
  const list=[...recs.children];
  for(let i=Math.max(0,target-2);i<=Math.min(list.length-1,target+2);i++){
    const a=shelf[i],el=list[i];if(!a||!el||el.dataset.vf===a.id) continue;
    el.dataset.vf=a.id;fill(a.id,a.img).then(f=>{if(f&&el.dataset.vf===a.id)el.style.setProperty('--vf',f);else if(!f)delete el.dataset.vf});
  }
  const al=window.nowSt?.item?.album,id=al?.id||'';
  if(id&&id!==nowKey){nowKey=id;const f=await fill(id,al.images?.[0]?.url);if(nowKey===id){if(f)body.style.setProperty('--pvf',f);else{body.style.removeProperty('--pvf')}}}
};
setInterval(window.paintVinyl,500);

/* ---------- opening ---------- */
if(still_) return;
const dark=mk('div',{id:'dawn'});$('bg').after(dark);body.classList.add('asleep');
let done=false;const began=Date.now();
function rise(){
  if(done) return;done=true;clearInterval(wait);
  const ease='cubic-bezier(.2,.9,.25,1)',show=(e,o,t)=>e?.animate(o,{easing:ease,fill:'backwards',...t}),on=getComputedStyle(body);
  dark.animate([{opacity:1},{opacity:.55,offset:.3},{opacity:0}],{duration:1500,easing:'ease-in-out',fill:'forwards'}).finished.catch(()=>{}).then(()=>dark.remove());
  body.classList.remove('asleep');
  const plank=$('plank'),lit=getComputedStyle(plank).opacity;
  show(plank,[{opacity:0,filter:'brightness(.2)'},{opacity:lit,filter:'brightness(1.9)',offset:.6},{opacity:lit,filter:'none'}],{duration:900,easing:'ease-out'});
  const S=recs.firstElementChild?.offsetWidth||300;
  [...recs.children].filter(e=>!e.hidden).forEach(e=>{const i=[...recs.children].indexOf(e),d=Math.abs(i-target);
    e.animate([{translate:innerWidth*.75+S+'px 0px',rotate:'9deg'},{translate:'0px 0px',rotate:'0deg'}],{duration:900,delay:380+Math.min(d,6)*95,easing:'cubic-bezier(.16,1.08,.32,1)',fill:'backwards'})});
  for(const [e,t] of [[$('cap'),1050],[$('more'),1150],...[...document.querySelectorAll('.top')].map(x=>[x,1150]),[$('bar'),900],[$('guest'),700],[$('deck'),700]])if(e&&getComputedStyle(e).opacity>0)show(e,[{opacity:0},{opacity:getComputedStyle(e).opacity}],{duration:600,delay:t});
}
/* start once records are there (or the sign-in page shows); never keep anyone waiting */
const wait=setInterval(()=>{
  if($('app').hidden){if(!$('setup').hidden||Date.now()-began>1500){if(!$('setup').hidden){done=true;clearInterval(wait);body.classList.remove('asleep');dark.remove()}}return}
  const img=document.querySelector('.front-most .front img,.front-most img');
  if((shelf.length&&(!img||img.complete))||Date.now()-began>2600)rise();
},60);
addEventListener('pointerdown',()=>rise(),{once:true,capture:true});
})();
