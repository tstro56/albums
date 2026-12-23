(()=>{
const head=document.querySelector('header'),mk=(tag,props)=>Object.assign(document.createElement(tag),props);
const classic=get('look','sleek')==='classic';
head.append(mk('button',{id:'look',textContent:classic?'Try the new design':'Switch to classic design',onclick:()=>{set('look',classic?'sleek':'classic');location.reload()}}));
if(classic) return;
document.body.classList.add('sleek');
document.head.append(mk('style',{textContent:`
@import url('https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;700;800&display=swap');
body.sleek{--S:min(70vw,47vh,520px);--ink:#f5f6f4;--acc:#f5f6f4;font-family:'Schibsted Grotesk',system-ui,sans-serif;background:#101214}
.sleek button,.sleek select,.sleek input{border-color:#ffffff1f;border-radius:10px}
.sleek .main,.sleek #guest footer .main{background:#f5f6f4;border-color:#f5f6f4;color:#111315}
.sleek #photo,.sleek #glow,.sleek #fx,.sleek #scene,.sleek #niche{display:none}
.sleek #tint{background-color:color-mix(in srgb,rgb(var(--tint)) 58%,#15171a);background-image:radial-gradient(ellipse 75% 65% at 50% 34%,#ffffff1f,#0000 70%),linear-gradient(#0000 55%,#0008);transition:background-color .9s}
.sleek.graphite #tint{background-color:#1b1e21}
.sleek #plank{height:9px;background:linear-gradient(#fbfcfd,#b9bec4 30%,#777d84);box-shadow:0 20px 28px #0008}
.sleek .face{border-radius:3px;box-shadow:0 2px 3px #0006,0 30px 50px -14px #000b}
.sleek .rec.playing.front-most .disc{transform:translateZ(-3px) translateX(30%)}
.sleek #cap{top:calc(22px + env(safe-area-inset-top));left:28px;right:190px;padding:0;text-align:left;text-shadow:none}
.sleek #title{font:800 clamp(1.4rem,3.4vw,2.5rem)/1.05 'Schibsted Grotesk',sans-serif;letter-spacing:-.025em}
.sleek #by{margin-top:6px;font-size:1.05rem}
.sleek #more,.sleek .top{position:fixed;top:calc(14px + env(safe-area-inset-top));z-index:5;width:44px;height:44px;padding:0;border-radius:12px;background:#0000004d;opacity:.9;display:grid;place-items:center}
.sleek .top svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}
.sleek header{background:#14171af2;border-radius:14px;box-shadow:0 18px 50px #0009}
.sleek dialog{background:#15181b;border-color:#ffffff1f}
.sleek #bar{left:0;transform:none;bottom:0;width:100%;border:0;border-top:1px solid #ffffff1a;border-radius:0;background:#0e1012eb;box-shadow:none;padding:8px 18px calc(10px + env(safe-area-inset-bottom));display:flex;flex-wrap:wrap;column-gap:28px}
.sleek #bar .r{flex:1 1 100%}.sleek #times{order:-1;margin:0 0 6px}
.sleek #bar button{border-radius:10px}.sleek #bar #pp{border-radius:50%;background:#f5f6f4;color:#111315;box-shadow:none}
.sleek #bar input{accent-color:#f5f6f4}
.sleek #art{width:50px;height:50px;border-radius:3px}
.sleek #bar.min{width:100%;border-radius:0}.sleek #bar.min #art{border-radius:3px}
.sleek #guest{background:#111315;border-radius:3px}
.sleek #guest:not(.back):not(.singing) header{display:block;top:auto;bottom:calc(100% + 10px)}
.sleek #guest canvas,.sleek #guest .cover{border-radius:3px}
@media(min-width:900px){.sleek #bar:not(.min) .r:not(#times){flex:1 1 0}.sleek #bar:not(.min) #ctl{flex:0 0 auto}}
@media(max-width:600px){.sleek #cap{top:calc(50% + var(--S)*.5 + 30px);left:16px;right:16px;text-align:center}.sleek #by{margin-top:2px;font-size:.95rem}}
#grid{width:100vw;height:100%;max-width:100vw;max-height:100%;margin:0;border:0;padding:20px;background:#101214f7;color:#f5f6f4}
#grid h2{margin:4px 0 18px;font-size:1.6rem}#grid .x{float:right}
#grid div{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:22px 16px}
#grid .al button{all:unset;cursor:pointer;display:block;width:100%}#grid .al button:focus-visible{outline:2px solid #fff}
#grid img{width:100%;aspect-ratio:1;border-radius:3px}#grid b,#grid small{display:block;line-height:1.3}#grid small{opacity:.65}
#done{position:fixed;right:14px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:6;display:none;opacity:.6}
body.listen{--S:min(72vw,64vh,720px)}
.listen #bar,.listen #more,.listen .top,.listen header{display:none!important}
.listen #stage{bottom:0!important}.listen #done{display:block}
`}));
const icon=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>';
const top=(label,d,right,fn)=>{const b=mk('button',{className:'top',title:label,innerHTML:icon(d),onclick:fn});b.setAttribute('aria-label',label);b.style.right=right+'px';$('app').append(b)};
const grid=mk('dialog',{id:'grid'});$('app').append(grid);
top('All records','M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',68,()=>{
  const list=mk('div');
  list.append(...shelf.map((a,i)=>tile(a,()=>{grid.close();go(i)})));
  grid.replaceChildren(mk('button',{className:'x',textContent:'Close',onclick:()=>grid.close()}),mk('h2',{textContent:shelf.length+' records'}),list);
  grid.showModal();
});
let lock=null;
const wake=async()=>{try{lock=await navigator.wakeLock?.request('screen')}catch{}};
const listen=v=>{
  document.body.classList.toggle('listen',v);
  if(v){document.documentElement.requestFullscreen?.()?.catch(()=>{});wake()}
  else{if(document.fullscreenElement)document.exitFullscreen();lock?.release();lock=null}
  setTimeout(kick,80);
};
top('Listening mode','M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',122,()=>listen(true));
$('app').append(mk('button',{id:'done',textContent:'Done',onclick:()=>listen(false)}));
addEventListener('keydown',e=>{if(e.key==='Escape')listen(false)});
addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&document.body.classList.contains('listen'))listen(false)});
addEventListener('visibilitychange',()=>{if(!document.hidden&&document.body.classList.contains('listen'))wake()});
const wall=mk('select');wall.setAttribute('aria-label','Wall color');
wall.append(new Option('Album color wall',''),new Option('Graphite wall','graphite'));
wall.value=get('wall','');document.body.classList.toggle('graphite',wall.value==='graphite');
wall.onchange=()=>{set('wall',wall.value);document.body.classList.toggle('graphite',wall.value==='graphite')};
head.insertBefore(wall,$('dev'));
const flipStyle=[...head.querySelectorAll('option')].find(o=>o.value==='flip');
if(flipStyle) flipStyle.textContent='Gallery';
const before=render;
render=function(){
  if(get('style','flip')!=='flip') return before();
  const S=parseFloat(getComputedStyle(stage.querySelector('.rec')||stage).width);
  [...$('recs').children].forEach((el,i)=>{
    const d=i-pos,a=Math.min(Math.abs(d),1),g=Math.sign(d),x=g*(a*S*.95+Math.max(0,Math.abs(d)-1)*S*.66);
    el.style.transform=`translate3d(${x}px,${a*S*.21}px,0) rotateY(${-g*a*16}deg) scale(${1-a*.42})`;
    el.style.zIndex=1000-Math.round(Math.abs(d)*10);
    el.classList.remove('as-spine');
    el.hidden=Math.abs(d)>5;
  });
};
kick();
})();
