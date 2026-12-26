/* Finger scrolling for the shelf on phones and tablets. Computers never run this file's code. */
(()=>{
if(KIND==='Computer') return;
const SLOP=8,GRIP=.2,EDGE=.55;
const max=()=>Math.max(0,shelf.length-1),clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
let id=null,w=9,flung=null,prev=0,ticked=0,held=false;

/* The record stays under the finger: one album per width that a neighbour really travels. */
const step=()=>recSize()*(get('style','flip')==='flip'?.8:.62);
/* A light catch as each record passes the middle, and stretch past either end. */
const TAU=Math.PI*2,feel=r=>r-GRIP*Math.sin(TAU*r)/TAU;
const unfeel=p=>{let r=p;for(let k=0;k<6;k++)r-=(feel(r)-p)/(1-GRIP*Math.cos(TAU*r));return r};
const stretch=o=>EDGE*(1-1/(o/EDGE+1)),unstretch=s=>{s=Math.min(s,EDGE*.95);return EDGE*(1/(1-s/EDGE)-1)};
const toPos=r=>r<0?-stretch(-r):r>max()?max()+stretch(r-max()):feel(r);
const toRaw=p=>p<0?-unstretch(-p):p>max()?max()+unstretch(p-max()):unfeel(p);

frame=function(now){
  raf=0;
  const dt=prev?Math.min(.05,Math.max(0,(now-prev)/1000)):1/60;prev=now;
  window.gliding=!!drag||Math.abs(target-pos)>.02;
  if(!drag){
    if(flung!==target){w=8;flung=target}
    const e=pos-target,b=vel+w*e,k=Math.exp(-w*dt);
    pos=target+(e+b*dt)*k;vel=(vel-w*b*dt)*k;
  }
  const rest=!drag&&Math.abs(vel)<.02&&Math.abs(target-pos)<.002;
  if(rest){pos=target;vel=0;prev=0;window.gliding=false}
  render();
  const n=clamp(Math.round(pos),0,max());
  if(n!==last){
    last=n;if(now-ticked>45){ticked=now;tick()}
    $('title').textContent=shelf[n]?.name||'';$('by').textContent=shelf[n]?.by||'';
  }
  /* A finger that is holding still needs no redraw; the next move wakes it. */
  if(rest) info(); else if(!drag) kick(); else prev=0;
};

stage.onpointerdown=e=>{
  if(e.button||e.target.closest('.back')||(drag&&id!==e.pointerId)) return;
  ac||=new (window.AudioContext||window.webkitAudioContext)();ac.resume();
  stage.setPointerCapture(e.pointerId);id=e.pointerId;
  const caught=Math.abs(vel)>.3||Math.abs(target-pos)>.08;vel=0;held=false;
  drag={x:e.clientX,raw:toRaw(pos),moved:0,live:false,caught,track:[[e.timeStamp,pos]],el:e.target.closest('.rec'),corner:!!e.target.closest('.corner')};
  clearTimeout(hold);
  if(!caught)hold=setTimeout(()=>{if(drag&&!drag.live&&drag.el&&drag.el===$('recs').children[target]){drag=null;held=true;flip();kick()}},480);
};
/* Letting go after a press-and-hold must not flip the record straight back. */
stage.addEventListener('click',e=>{if(held){held=false;e.stopImmediatePropagation();e.preventDefault()}},true);
stage.onpointermove=e=>{
  const d=drag;if(!d||e.pointerId!==id) return;
  const dx=e.clientX-d.x;d.moved=Math.max(d.moved,Math.abs(dx));
  if(!d.live){
    const slop=d.caught?2:SLOP;if(Math.abs(dx)<slop) return;
    /* count from the edge of the dead zone, so a fast flick seen in only one or two updates still counts in full */
    d.live=true;d.x+=Math.sign(dx)*slop;clearTimeout(hold);
  }
  pos=toPos(d.raw-(e.clientX-d.x)/step());
  d.track.push([e.timeStamp,pos]);if(d.track.length>12)d.track.shift();
  kick();
};
stage.onpointerup=stage.onpointercancel=e=>{
  if(id!==null&&e.pointerId!==id) return;
  clearTimeout(hold);id=null;const d=drag;drag=null;if(!d) return;
  if(!d.live&&!d.caught&&e.type==='pointerup'){tapped(d,e.timeStamp);kick();return}
  const t=d.track.filter(s=>e.timeStamp-s[0]<100),a=t[0],z=t[t.length-1];
  let v=t.length>1&&e.timeStamp-z[0]<60?(z[1]-a[1])/Math.max(.008,(z[0]-a[0])/1000):0;
  v=clamp(v,-22,22);
  let to=Math.round(pos+v*(.26+.012*Math.abs(v)));
  /* A short flick always turns at least one record. */
  const from=Math.round(d.raw);
  if(Math.abs(v)>1.2&&to===from&&(pos-from)*v>=0)to=from+Math.sign(v);
  to=clamp(to,0,max());
  const D=to-pos;w=v*D>0?clamp(2*v/D,5,10):9;
  /* Carry the finger's speed into the glide, with only a small give at the ends. */
  const most=w*Math.abs(D)+w*.6;vel=clamp(v,-most,most);
  flung=to;go(to);
};
})();
