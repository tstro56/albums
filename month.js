(()=>{
const ui=window.shelfUI;if(!ui) return;
const {mk,silk}=ui,body=document.body,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.head.append(mk('style',{textContent:`
#month{width:100vw;height:100%;max-width:100vw;max-height:100%;margin:0;border:0;border-radius:0;padding:0;color:var(--ink);background:#0000004a;overflow:hidden auto;-webkit-backdrop-filter:none;backdrop-filter:none;outline:0;overscroll-behavior:contain;scrollbar-width:none;font-family:'Bricolage Grotesque',system-ui,sans-serif}
#month::-webkit-scrollbar{display:none}#month::backdrop{background:none}
[data-mood=airy] #month{background:#fffaf250}
.story #app>*:not(#month){opacity:0!important;pointer-events:none}
#month .big{font-weight:800;letter-spacing:-.045em;line-height:.92;margin:0;text-wrap:balance}
#month .x{position:fixed;z-index:9;right:18px;top:calc(16px + env(safe-area-inset-top));height:46px;padding:0 18px;border-radius:99px;background:var(--card);border-color:var(--line)}
#pr{position:fixed;z-index:9;left:0;top:0;height:4px;width:100%;background:var(--acc);transform-origin:0 0;transform:scaleX(0)}
.ch{position:relative}.pin{position:sticky;top:0;height:100vh;height:100dvh;overflow:hidden}
.pin img{display:block;border-radius:3px;box-shadow:0 24px 60px #0009}
.c1 .big{position:absolute;inset:0;display:grid;place-items:center;font-size:min(23vw,46vh);letter-spacing:-.05em;will-change:transform,opacity;white-space:nowrap}
.c1 .fl{position:absolute;left:50%;top:50%;width:min(23vw,25vh);margin:calc(min(23vw,25vh)/-2);will-change:transform}.c1 .fl img{width:100%}
.c1 p{position:absolute;left:0;right:0;bottom:7vh;margin:0;text-align:center;font-size:1.15rem}.c1 p b{display:block;font-size:1.9rem;font-weight:400;animation:nod 1.6s ease-in-out infinite alternate}@keyframes nod{to{transform:translateY(9px)}}
.c2 .pile{position:absolute;left:8vw;top:50%;width:min(42vw,64vh);aspect-ratio:1;translate:0 -50%}
.c2 .card{position:absolute;inset:0;will-change:transform}.c2 .card img{width:100%;position:relative}
.c2 .card i{position:absolute;inset:3%;border-radius:50%;background:radial-gradient(circle,#111 0 1.5%,var(--acc) 2% 17%,#0000 17.5%),conic-gradient(#0000,#fff3 40deg,#0000 80deg,#0000 180deg,#fff3 220deg,#0000 260deg),repeating-radial-gradient(circle,#0c0c0c 0 2px,#232323 3px 4px)}
.c2 .tx{position:absolute;left:calc(8vw + min(42vw,64vh) + 6vw);right:5vw;top:50%;translate:0 -50%;will-change:transform,opacity}
.c2 .n{font-size:min(20vw,40vh);display:block;color:var(--acc)}.c2 .s{font-size:clamp(2rem,5vw,4.6rem)}.c2 .tx p,.c4 p{font-size:1.35rem;margin:14px 0 0}
.c2 .hd,.c3 .hd,.c4 .hd,.c5 .hd,.c6 .hd{position:absolute;left:5vw;right:200px;top:calc(24px + env(safe-area-inset-top));font-size:clamp(1.3rem,2.6vw,2.1rem);font-weight:600;letter-spacing:-.02em;line-height:1.1;margin:0;z-index:3}
.c3 .row{position:absolute;left:5vw;right:5vw;bottom:20vh;display:flex;align-items:flex-end;gap:1.4vw}.c3 .row div{flex:var(--w) 1 0;min-width:0;will-change:transform}.c3 .row img{width:100%}.c3 .row div:first-child{z-index:2}
.c3 .cap{position:absolute;left:5vw;right:5vw;bottom:5vh;font-size:clamp(1.1rem,2vw,1.6rem);line-height:1.3;margin:0}.c3 .line{position:absolute;left:5vw;right:5vw;bottom:calc(20vh - 8px);height:8px;background:currentColor;transform-origin:0 50%}
.c4 ol{position:absolute;left:5vw;top:50%;margin:0;padding:0;list-style:none;will-change:transform;width:60vw}.c4 li{font-weight:800;letter-spacing:-.045em;font-size:clamp(2.6rem,9vw,9rem);line-height:1.02;white-space:nowrap;transform-origin:0 50%}
.c4 .ph{position:absolute;right:6vw;top:50%;width:min(34vw,56vh);aspect-ratio:1;translate:0 -50%}.c4 .ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;will-change:transform,opacity}
.c5 canvas{position:absolute;inset:0;width:100%;height:100%}.c5 .yr{position:absolute;left:0;right:0;top:15vh;text-align:center;font-size:min(34vw,50vh);opacity:.24}
.c5 .st{position:absolute;left:0;top:0;width:min(24vw,26vh);will-change:transform}.c5 .st img{width:100%}.c5 .st span{display:block;margin-top:0;font-size:.95rem;line-height:1.2;font-weight:600;position:absolute;bottom:calc(100% + 8px);left:0;right:0;text-align:center}
.c6 .rw{position:absolute;left:0;display:flex;gap:3vw;will-change:transform;white-space:nowrap;align-items:center}.c6 .rw img{height:min(26vh,34vw);width:min(26vh,34vw);object-fit:cover;border-radius:50%}.c6 .rw b{font-size:min(18vh,17vw);font-weight:800;letter-spacing:-.05em;line-height:1}
.end{min-height:100vh;padding:16vh 5vw 8vh;box-sizing:border-box}.end .big{font-size:clamp(2.8rem,9vw,8rem)}
.end .go{display:flex;flex-wrap:wrap;gap:10px;margin:26px 0 44px}.end .go button{padding:14px 24px;font-size:1.1rem;background:var(--card)}.end .go .main{background:var(--acc);font-weight:600}
.lists{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:30px 44px}.lists h3{margin:0 0 8px;font-size:1.6rem;letter-spacing:-.02em}.lists ol,.lists ul{margin:0;padding:0;list-style:none}
.lists li{padding:9px 0;border-top:1px solid color-mix(in srgb,currentColor 32%,#0000);line-height:1.3;font-weight:600}.lists small{display:block;font-weight:400;opacity:.8;font-size:.92rem}
@media(max-aspect-ratio:1/1){
.c2 .pile{left:50%;top:36%;width:min(66vw,44vh);translate:-50% -50%}.c2 .tx{left:6vw;right:6vw;top:auto;bottom:7vh;translate:none;text-align:center}.c2 .n{font-size:min(26vw,17vh);line-height:.8}.c2 .s{font-size:clamp(1.8rem,8vw,4rem)}
.c4 ol{width:auto;top:70%}.c4 li{font-size:clamp(2.3rem,11.5vw,7rem)}.c4 .ph{right:auto;left:50%;top:33%;translate:-50% -50%;width:min(60vw,38vh)}
.c3 .row{bottom:34vh;gap:2vw}.c3 .line{bottom:calc(34vh - 8px)}.c3 .cap{bottom:auto;top:calc(66vh + 26px)}.c2 .hd,.c3 .hd,.c4 .hd,.c5 .hd,.c6 .hd{right:120px}}
`}));

/* ---------- the numbers ---------- */
const small=u=>(u||'').replace('ab67616d0000b273','ab67616d00001e02');
const keyNow=()=>{const d=new Date(Date.now()-14*864e5);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')};
const face=x=>x.images?.[1]?.url||x.images?.[0]?.url||'';
function shape(T){
  const A={},Y={},want=6;
  T.forEach((t,i)=>{const al=t.album,y=+al.release_date?.slice(0,4);if(y&&!Y[y])Y[y]={y,n:al.name,by:al.artists[0]?.name,img:al.images[0]?.url};
    if(al.album_type==='single')return;const x=A[al.id]||={...slim(al),s:0};x.s+=110-i});
  const ys=Object.values(Y).sort((x,y)=>x.y-y.y);
  return{albums:Object.values(A).sort((x,y)=>y.s-x.s).slice(0,6),
    songs:T.slice(0,6).map(t=>[t.name,t.artists.map(x=>x.name).join(', '),t.album.images[0]?.url]),uris:T.slice(0,40).map(t=>t.uri),
    covers:[...new Set(T.map(t=>t.album.images[0]?.url).filter(Boolean))].slice(0,14),
    years:ys.length<=want?ys:[...new Set(Array.from({length:want},(_,i)=>Math.round(i*(ys.length-1)/(want-1))))].map(i=>ys[i])};
}
window.monthKit={shape,face,keyNow};
async function snap(){
  const top=(k,r,o=0,n=50)=>api('/me/top/'+k+'?limit='+n+'&time_range='+r+(o?'&offset='+o:''));
  const [a,t1,t2,long]=await Promise.all([top('artists','short_term'),top('tracks','short_term'),top('tracks','short_term',50),top('artists','long_term').catch(()=>null)]);
  const old=new Set((long?.items||[]).map(x=>x.id)),m=get('months',{}),k=keyNow();
  m[k]={v:2,at:Date.now(),...shape([...(t1?.items||[]),...(t2?.items||[])]),artists:(a?.items||[]).slice(0,6).map(x=>({n:x.name,img:face(x)})),
    fresh:long?(a?.items||[]).filter(x=>!old.has(x.id)).slice(0,6).map(x=>({n:x.name,img:face(x)})):[]};
  Object.keys(m).sort().slice(0,-24).forEach(x=>delete m[x]);set('months',m);return k;
}

/* ---------- scroll engine ---------- */
const box=mk('dialog',{id:'month',tabIndex:-1});$('app').append(box);
box.setAttribute('aria-label','Your month in records');
let acts=[],now=0,loop=0,seenC='';
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),part=(p,a,b)=>clamp((p-a)/(b-a)),ease=t=>t*t*(3-2*t),out=t=>1-Math.pow(1-t,3),mixn=(a,b,t)=>a+(b-a)*t;
const colour=u=>{if(u&&u!==seenC){seenC=u;window.skyCover=u}};
function chapter(cls,vh,pin,fn){const c=mk('section',{className:'ch '+cls},pin);pin.classList.add('pin');c.style.height=vh+'vh';box.append(c);acts.push({c,fn,last:-1});return c}
function measure(){const H=box.clientHeight;acts.forEach(a=>{a.top=a.c.offsetTop;a.len=Math.max(1,a.c.offsetHeight-H);a.last=-1;a.size?.()})}
function run_(){
  loop=requestAnimationFrame(run_);
  const y=box.scrollTop,d=y-now;now=Math.abs(d)<.4?y:now+d*.17;
  const H=box.clientHeight;bar.style.transform='scaleX('+y/Math.max(1,box.scrollHeight-H)+')';
  for(const a of acts){const raw=(now-a.top)/a.len;if(raw<-H/a.len||raw>1+H/a.len)continue;const p=clamp(raw);if(p!==a.last){a.last=p;a.fn(p)}}
}
const bar=mk('div',{id:'pr'});
let clickAt=-1;const beat=k=>{if(k!==clickAt){clickAt=k;tick()}};

/* ---------- the bike ---------- */
function bike(c,x,y,rot,wheel,s,acc){
  const line=(pts,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke()},dot=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
  c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);c.lineCap=c.lineJoin='round';
  for(const w of [-44,46]){c.strokeStyle='#efe9de';c.lineWidth=9;c.setLineDash([5,4]);c.beginPath();c.arc(w,0,27,0,7);c.stroke();c.setLineDash([]);for(let k=0;k<6;k++){const a=wheel+k*1.047;line([[w,0],[w+Math.cos(a)*22,Math.sin(a)*22]],'#a79f93',2)}dot(w,0,5,acc)}
  line([[-44,0],[-8,-8],[18,-4]],'#cfc6b8',6);line([[46,0],[30,-40],[24,-52]],'#cfc6b8',6);
  c.fillStyle='#e2572b';c.beginPath();[[-52,-36],[-14,-34],[10,-44],[32,-38],[14,-14],[-12,-14]].forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fill();
  line([[34,-38],[62,-32]],'#e2572b',7);line([[-12,-36],[8,-56],[4,-24],[14,-10]],'#3f6f8f',11);line([[-12,-38],[2,-70]],'#f0b35a',15);line([[0,-66],[18,-52],[28,-52]],'#f0b35a',8);
  dot(8,-84,14,'#f6ecdd');line([[8,-86],[24,-84]],'#1d1512',7);line([[0,-97],[26,-93]],'#e2572b',5);c.restore();
}

/* ---------- chapters ---------- */
const pic=(u,big)=>{const i=new Image();i.alt='';i.decoding='async';i.src=big?u:small(u);if(!big)i.onerror=()=>{i.onerror=null;i.src=u};return i};
function opening(d,name){
  const h=mk('h2',{className:'big',textContent:name}),fl=(d.covers||d.albums.map(a=>a.img)).map((u,i,l)=>{const f=mk('div',{className:'fl'},pic(u)),a=i*2.4+.5,r=.55+(i%4)*.17;f.at=[Math.cos(a)*r,Math.sin(a)*r*.86,.55+(i*37%50)/80,(i%5-2)*5];if(f.at[2]>.8&&Math.abs(f.at[1])<.45)f.at[1]=f.at[1]<0?-.52:.52;return f});
  h.style.fontSize=`min(${Math.min(32,148/name.length)}vw,46vh)`;
  const cue=mk('p',{},'Your month in records',mk('b',{textContent:'↓',ariaHidden:'true'}));
  chapter('c1',300,mk('div',{},...fl,h,cue),p=>{
    const W=innerWidth,H=innerHeight,z=ease(p);colour(d.covers?.[0]||d.albums[0]?.img);
    h.style.transform=`scale(${1+Math.pow(p,2.4)*13})`;h.style.opacity=1-part(p,.62,.9);cue.style.opacity=1-part(p,0,.12);
    fl.forEach(f=>{const [x,y,s,r]=f.at,k=1+z*z*4.5*s;f.style.transform=`translate(${x*W*.62*k}px,${y*H*.62*k}px) scale(${s*k}) rotate(${r+z*r*3}deg)`;f.style.zIndex=s>.8?2:0});
    h.style.zIndex=1;h.style.position='absolute';
  });
}
function songs(d){
  const l=d.songs.filter(s=>s[2]).slice(0,5).reverse(),n=l.length;if(n<2) return;
  const cards=l.map((s,i)=>mk('div',{className:'card'},...(i===n-1?[mk('i')]:[]),pic(s[2],i===n-1))),disc=cards[n-1].querySelector('i');
  const num=mk('span',{className:'big n'}),nm=mk('h2',{className:'big s'}),by=mk('p'),tx=mk('div',{className:'tx'},num,nm,by);let on=-1;
  chapter('c2',n*95+60,mk('div',{},mk('p',{className:'hd',textContent:'The songs you kept going back to'}),mk('div',{className:'pile'},...cards),tx),p=>{
    const t=p*(n-.2)-.12,H=innerHeight;
    cards.forEach((c,i)=>{const a=clamp(t-i+1),e=out(a),deep=clamp(t-i,0,4),r=[-7,5,-4,8,0][i+5-n]*(i===n-1?0:1);
      c.style.transform=`translateY(${(1-e)*H*1.05}px) translate(${-deep*7}px,${-deep*5}px) rotate(${r+(1-e)*24}deg) scale(${1+(1-e)*.25-deep*.012})`;c.style.visibility=a>0?'':'hidden'});
    const last=ease(clamp((t-(n-1))/.7));disc.style.transform=`translateX(${last*46}%) rotate(${p*1500}deg)`;
    const k=clamp(Math.floor(t+.45),0,n-1),f=Math.abs(((t+.45)%1)-.5)*2;
    if(k!==on){on=k;num.textContent=n-k;nm.textContent=l[k][0];by.textContent=l[k][1];colour(l[k][2]);beat('s'+k)}
    const v=k===n-1||t<.05?1:1-Math.pow(f,5);tx.style.opacity=v;tx.style.transform=`translateY(${(1-v)*(((t+.45)%1)>.5?-40:40)}px) scale(${1+last*.06})`;
  });
}
function albums(d){
  const l=d.albums;if(l.length<2) return;
  const cells=l.map((a,i)=>{const x=mk('div',{},pic(a.img,i===0));x.style.setProperty('--w',[10,6.6,5.2,4.2,3.5,3][i]);return x}),hero=cells[0];
  const hd=mk('p',{className:'hd',textContent:'Your record of the month'}),line=mk('div',{className:'line'}),cap=mk('p',{className:'cap'},mk('b',{textContent:l[0].name}),' by '+l[0].by+', then '+l.slice(1).map(a=>a.name).join(', '));
  const c=chapter('c3',340,mk('div',{},hd,mk('div',{className:'row'},...cells),line,cap),p=>{
    const W=innerWidth,H=innerHeight,b=me.b,big=Math.min(W*.86,H*.76)/b.w,t=ease(part(p,.22,.6)),inn=out(part(p,0,.16));
    if(p>.02){colour(l[0].img)}
    const s=mixn(big*(.75+inn*.25),1,t),x=(W/2-b.x)*(1-t),y=(H/2-b.y+14)*(1-t);
    hero.style.transform=`translate(${x}px,${y}px) scale(${s}) rotate(${(1-inn)*-6}deg)`;
    cells.slice(1).forEach((e,i)=>{const a=out(part(p,.5+i*.055,.72+i*.055));e.style.transform=`translateY(${(1-a)*H}px) rotate(${(1-a)*(i%2?14:-14)}deg)`;if(a>=1)beat('a'+i)});
    line.style.transform=`scaleX(${ease(part(p,.4,.7))})`;cap.style.opacity=part(p,.84,.94);
  });
  const me=acts[acts.length-1];me.size=()=>{hero.style.transform='none';const r=hero.getBoundingClientRect(),q=c.firstChild.getBoundingClientRect();me.b={x:r.left+r.width/2,y:r.top-q.top+r.height/2,w:r.width}};
}
function artists(d){
  const l=d.artists.map(a=>typeof a==='string'?{n:a}:a);if(l.length<3) return;
  const li=l.map(a=>mk('li',{textContent:a.n})),ol=mk('ol',{},...li),ph=l.map(a=>a.img?pic(a.img,true):null),n=l.length;let on=-1;
  chapter('c4',n*62+70,mk('div',{},mk('p',{className:'hd',textContent:'The artists who ran the month'}),mk('div',{className:'ph'},...ph.filter(Boolean)),ol),p=>{
    const t=clamp(p*(n-.4)-.3,0,n-1),k=Math.round(t),row=li[0].offsetHeight;
    ol.style.transform=`translateY(${-(t+.5)*row}px)`;
    li.forEach((e,i)=>{const f=clamp(1-Math.abs(i-t));e.style.opacity=.16+.84*f*f;e.style.transform=`scale(${.86+.14*f})`});
    ph.forEach((e,i)=>{if(!e)return;const f=i-t;e.style.opacity=clamp(1.5-Math.abs(f)*2);e.style.transform=`translateY(${f*34}%) rotate(${f*9}deg)`;e.style.zIndex=10-Math.round(Math.abs(f))});
    if(k!==on){on=k;colour(l[k].img);beat('r'+k)}
  });
}
function years(d){
  const l=d.years||[],n=l.length;if(n<3) return;
  const cv=mk('canvas'),yr=mk('div',{className:'big yr'}),st=l.map(a=>mk('div',{className:'st'},mk('span',{textContent:a.n}),pic(a.img)));let on=-1;
  const hd=mk('p',{className:'hd',textContent:'A ride from '+l[0].y+' to '+l[n-1].y});
  chapter('c5',n*85+80,mk('div',{},hd,yr,cv,...st),p=>{
    const W=innerWidth,H=innerHeight,r=Math.min(devicePixelRatio||1,1.5),gap=Math.max(W*.62,H*.42),s=clamp(Math.min(W/760,H/560),.7,1.5),home=W*.32;
    if(cv.width!==Math.round(W*r)||cv.height!==Math.round(H*r)){cv.width=Math.round(W*r);cv.height=Math.round(H*r)}
    const wx=gap*(-.55+p*(n+.1)),u=wx/gap,c=cv.getContext('2d'),acc=getComputedStyle(body).getPropertyValue('--acc').trim();
    const land=x=>H*.79+Math.sin(x/gap*6.283+1.2)*H*.035+Math.sin(x/gap*2.1)*H*.03;
    const f=u-Math.floor(u),air=clamp((f-.22)/.56),lift=u>0&&u<n-1?Math.sin(air*Math.PI)*H*.24:0,spin=u>0&&u<n-1&&Math.floor(u)%2===1?-ease(air)*6.283:0;
    c.setTransform(r,0,0,r,0,0);c.clearRect(0,0,W,H);
    [[.35,.12,'44'],[.6,.06,'77']].forEach(([k,o,al])=>{c.strokeStyle=acc.startsWith('rgb(')?acc.replace('rgb(','rgba(').replace(')',','+parseInt(al,16)/255+')'):acc;c.lineWidth=3;c.beginPath();for(let x=0;x<=W+10;x+=10){const y=land((x+wx*k)*1.3)-H*o;x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()});
    c.beginPath();c.moveTo(0,H);for(let x=0;x<=W+8;x+=8)c.lineTo(x,land(x-home+wx));c.lineTo(W+8,H);c.closePath();c.fillStyle='#0a0706e6';c.fill();
    c.beginPath();for(let x=0;x<=W+8;x+=8){const y=land(x-home+wx);x?c.lineTo(x,y):c.moveTo(x,y)}c.strokeStyle=acc;c.lineWidth=6;c.stroke();
    const y=land(wx),sl=Math.atan2(land(wx+40)-land(wx-40),80);
    if(air>0&&air<.3&&lift)for(let k=0;k<9;k++){c.globalAlpha=(1-air/.3)*.8;c.fillStyle=acc;c.beginPath();c.arc(home-30*s-k*13*s*(1+air*3),y-6-((k*7)%5)*9*s*air*3,4*s,0,7);c.fill()}c.globalAlpha=1;
    bike(c,home,y-32*s-lift,sl*(1-Math.sin(air*Math.PI))+spin-Math.cos(air*Math.PI)*(lift?.28:0),wx/(27*s),s,acc);
    st.forEach((e,i)=>{const w=e.offsetWidth,x=home+i*gap-wx,near=clamp(1-Math.abs(u-i)*1.6);e.style.transform=`translate(${x-w/2}px,${H*.40-w*.5-near*14}px) scale(${.82+near*.3}) rotate(${(i-u)*5}deg)`;e.style.visibility=x<-w||x>W+w?'hidden':''});
    const k=clamp(Math.round(u),0,n-1);if(k!==on){on=k;yr.textContent=l[k].y;colour(l[k].img);beat('y'+k)}
  });
}
function fresh(d){
  const l=(d.fresh||[]).filter(a=>a.img);if(l.length<2) return;
  const row=(l,top)=>{const r=mk('div',{className:'rw'},...[...l,...l,...l].flatMap(a=>[pic(a.img,true),mk('b',{textContent:a.n})]));r.style.top=top;return r},half=Math.ceil(l.length/2);
  const r=[row(l.slice(0,half),'19%'),row(l.slice(half).length?l.slice(half):l,'46%'),row([...l].reverse(),'73%')];
  chapter('c6',260,mk('div',{},mk('p',{className:'hd',textContent:'New faces. None of these were in your top 50 for the year.'}),...r),p=>{
    colour(l[Math.min(l.length-1,Math.floor(p*l.length))].img);
    r.forEach((e,i)=>{const w=e.scrollWidth/3,x=i%2?-w*1.3+p*w*1.1:-w*.1-p*w*1.1;e.style.transform=`translateX(${x}px) skewX(${(now-box.scrollTop)*(i%2?-.012:.012)}deg)`});
  });
}
function finale(d,k){
  const m=get('months',{}),keys=Object.keys(m).sort(),i=keys.indexOf(k),name=x=>new Date(x+'-15T12:00').toLocaleDateString('en-US',{month:'long'});
  const list=(t,l,tag='ol')=>l.length?mk('section',{},mk('h3',{textContent:t}),mk(tag,{},...l.map(x=>{const e=mk('li',{textContent:x[0]});if(x[1])e.append(mk('small',{textContent:x[1]}));return e}))):'';
  const finds=Object.values(get('radioFb',{}).up||{}).filter(x=>x.at&&x.at>d.at-31*864e5&&x.at<=d.at+864e5).sort((a,b)=>b.at-a.at).slice(0,6).map(x=>[x.song||x.n,x.song?x.n:'']);
  const go=mk('div',{className:'go'}),msg=mk('p',{});msg.setAttribute('role','status');
  if(d.uris?.length)go.append(mk('button',{className:'main',textContent:'Play my month',onclick:async()=>{try{const on=await findDevices();if(!on)throw Error(NOWHERE);await api('/me/player/play?device_id='+on.id,{method:'PUT',body:JSON.stringify({uris:d.uris})});msg.textContent='Playing your top '+d.uris.length+' songs on '+on.name;setTimeout(()=>window.pollNow?.(),700)}catch(e){msg.textContent=e.message}}}));
  go.append(mk('button',{textContent:'Watch it again',onclick:()=>box.scrollTo({top:0,behavior:'instant'})}));
  if(i>0)go.append(mk('button',{textContent:'See '+name(keys[i-1]),onclick:()=>show(keys[i-1])}));if(i<keys.length-1)go.append(mk('button',{textContent:'See '+name(keys[i+1]),onclick:()=>show(keys[i+1])}));
  box.append(mk('section',{className:'end'},mk('h2',{className:'big',textContent:'That was '+name(k)}),mk('p',{textContent:'From your top songs and artists on Spotify over the four weeks up to '+new Date(d.at).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'})}),go,msg,
    mk('div',{className:'lists'},list('Albums',d.albums.map(a=>[a.name,a.by])),list('Artists',d.artists.map(a=>[a.n||a])),list('Songs',d.songs),list('Radio finds',finds,'ul'))));
}
function show(k){
  const d=get('months',{})[k];acts=[];seenC='';clickAt=-1;cancelAnimationFrame(loop);
  box.replaceChildren(bar,mk('button',{className:'x',textContent:'Close',onclick:()=>box.close()}));
  if(!calm){opening(d,new Date(k+'-15T12:00').toLocaleDateString('en-US',{month:'long'}));songs(d);albums(d);artists(d);years(d);fresh(d)}
  finale(d,k);
  if(!box.open){box.showModal();body.classList.add('story');silk(true)}
  box.focus();box.scrollTop=now=0;measure();loop=requestAnimationFrame(run_);if(calm)colour(d.albums[0]?.img);
}
box.addEventListener('close',()=>{cancelAnimationFrame(loop);body.classList.remove('story');window.skyCover=null;silk(false);box.replaceChildren();acts=[]});
addEventListener('resize',()=>{if(box.open)measure()});
const head=document.querySelector('header');
head.insertBefore(mk('button',{textContent:'Your month in records',onclick:run(async()=>{head.hidden=true;ac||=new (window.AudioContext||window.webkitAudioContext)();ac.resume();say('Putting your month together');let k;try{k=await snap()}catch(e){k=Object.keys(get('months',{})).sort().at(-1);if(!k)throw e}say('');show(k)})}),document.querySelector('#look'));
const kept=get('months',{})[keyNow()];
if(get('tok2',null)&&(!kept?.v||Date.now()-kept.at>20*36e5))setTimeout(()=>snap().catch(()=>{}),9000);
})();
