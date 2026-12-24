(()=>{
const ui=window.shelfUI;if(!ui) return;
const {mk,icon,sheet,open}=ui,$b=$('bar');
document.head.append(mk('style',{textContent:`
#rb{position:absolute;left:50%;top:0;transform:translate(-50%,-52%);display:flex;border-radius:99px;background:var(--acc);color:var(--on);box-shadow:0 8px 24px color-mix(in srgb,var(--acc) 40%,#0008);white-space:nowrap}
.sleek #bar #rb button{width:auto;height:40px;border-radius:99px;opacity:1;color:inherit;display:flex;align-items:center;gap:8px;font-weight:600;padding:0 6px 0 16px}
.sleek #bar #rb button+button{padding:0 14px 0 8px}
#bar.min #rb,#bar.air #rb{display:none}
.sleek #bar:not(.min):not(.air){padding-top:28px}
#dj{display:none;align-items:center;gap:4px;margin:-2px -6px 10px;padding:4px 4px 4px 14px;border-radius:18px;background:color-mix(in srgb,var(--acc) 17%,#0000)}
#bar.air:not(.min) #dj{display:flex}
#dj p{flex:1;min-width:0;margin:0;font-size:.92rem;line-height:1.25;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
#dj.quiet p{opacity:.7}
.onair{flex:none;display:flex;gap:2px;align-items:flex-end;height:16px;margin-right:8px}
.onair i{width:3px;height:100%;border-radius:2px;background:var(--acc);transform-origin:bottom;animation:eq 1.1s ease-in-out infinite alternate}.onair i:nth-child(2){animation-duration:.7s}.onair i:nth-child(3){animation-duration:.9s}
@keyframes eq{from{transform:scaleY(.25)}to{transform:scaleY(1)}}
.seg{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:6px}.seg button{padding:10px 6px;border-radius:14px;border:2px solid #0000;background:#7f7f7f1f;font-size:.92rem}.seg [aria-pressed=true]{border-color:var(--acc)}
#radio input[type=range]{width:100%;height:34px;padding:0;border:0;background:none;accent-color:var(--acc)}
#radio .ends{display:flex;justify-content:space-between;font-size:.86rem;opacity:.75}#radio p{font-size:.92rem;line-height:1.4}
#radio .main{width:100%;min-height:50px;margin-top:16px;font-weight:600}#radio .full{width:100%;margin-top:8px;border-radius:14px;min-height:44px}
#why{display:block;margin-top:8px;opacity:.8;font-size:1rem}
body:has(#bar.air:not(.min)):not(.listen) #stage{bottom:204px}body:has(#bar.air:not(.min)):not(.listen) #guest{top:calc(50% - 102px)}
@media(max-width:700px){.sleek:has(#bar.air:not(.min)) #stage{bottom:216px}.sleek:has(#bar.air:not(.min)) #guest{top:calc(50% - 108px)}#dj p{font-size:.84rem}.sleek #dj button{width:38px;height:38px}}
@media(prefers-reduced-motion:reduce){.onair i{animation:none}}
`}));

/* ---------- settings and memory ---------- */
const opt={kind:'new',dial:3,voice:true,...get('radioOpt',{})},keep=()=>set('radioOpt',opt);
const fb={up:{},down:{},seed:{},ref:{},...get('radioFb',{})},keepFb=()=>set('radioFb',fb);
const low=s=>s.toLowerCase().trim(),sleep=ms=>new Promise(r=>setTimeout(r,ms));
let past=get('radioPast',[]);
const HAND='Ratboys,Fust,Greg Freeman,Hotline TNT,Blondshell,Horsegirl,Merce Lemon,Florry,Wishy,Friko,Hovvdy,Bnny,Horse Jumper of Love,Rosali,Cryogeyser,Ducks Ltd.,villagerrr,Truth Club,Sun June,Lomelda,Hand Habits,Tomberlin,Skullcrusher,Hana Vu,Dehd,Pom Pom Squad,Ovlov,Shady Bug,Remember Sports,Sidney Gish,Why Bonnie,Katy Kirby,Tenci,Dazy,This Is Lorelei,MJ Lenderman,Nourished by Time,Ethel Cain,Big Thief,Hurray for the Riff Raff,Jess Williamson,Wild Pink,Cherry Glazerr,Sweeping Promises,Lambrini Girls,Nilüfer Yanya,Black Belt Eagle Scout'.split(',');

/* ---------- finding artists ---------- */
const wiki=async q=>(await(await fetch('https://query.wikidata.org/sparql?format=json&query='+encodeURIComponent(q))).json()).results.bindings;
const quote=l=>l.map(x=>'"'+x+'"').join(' ');
let calls=[];
async function lb(path,o){
  for(let n=0;n<3;n++){
    calls=calls.filter(t=>Date.now()-t<10500);
    if(calls.length>=24) await sleep(10600-(Date.now()-calls[0]));
    calls.push(Date.now());
    const r=await fetch('https://api.listenbrainz.org/1/'+path,o);
    if(r.ok) return r.json();
    if(r.status!==429) return null;
    await sleep(((+r.headers.get('x-ratelimit-reset-in')||5)+1)*1000);
  }
  return null;
}
async function taste(){
  const old=get('radioTaste',null);if(old&&Date.now()-old.at<864e5) return old;
  const R=['short_term','medium_term','long_term'],W=[3,2,1.5],A={},known={};
  await Promise.all(R.map(async(k,i)=>{
    (await api('/me/top/artists?limit=50&time_range='+k)).items.forEach((a,j)=>{(A[a.id]||={id:a.id,n:a.name,w:0}).w+=W[i]*(1-j/70);known[low(a.name)]=1});
    for(const off of [0,50]){const l=(await api('/me/top/tracks?limit=50&time_range='+k+'&offset='+off))?.items||[];l.forEach(t=>t.artists.forEach(a=>known[low(a.name)]=1));if(l.length<50)break}
  }));
  const ids=get('radioIds',{}),seeds=Object.values(A).sort((a,b)=>b.w-a.w),ask=seeds.filter(a=>!ids[a.id]);
  if(ask.length)try{(await wiki('SELECT ?s ?m WHERE{VALUES ?s{'+quote(ask.map(a=>a.id))+'} ?a wdt:P1902 ?s; wdt:P434 ?m}')).forEach(x=>ids[x.s.value]=x.m.value);set('radioIds',ids)}catch{}
  const t={at:Date.now(),known,seeds:seeds.map(a=>({...a,m:ids[a.id]}))};
  set('radioTaste',t);return t;
}
async function moreIds(t){
  const ids=get('radioIds',{}),tried=get('radioTried',{});
  for(const a of t.seeds.slice(0,25).filter(a=>!a.m&&!(Date.now()-tried[a.id]<6048e5)).slice(0,10)){
    await sleep(1300);
    try{const r=await fetch('https://musicbrainz.org/ws/2/url?fmt=json&inc=artist-rels&resource='+encodeURIComponent('https://open.spotify.com/artist/'+a.id));
      if(r.status===503) return;
      tried[a.id]=Date.now();const m=r.ok&&(await r.json()).relations?.find(x=>x.artist)?.artist.id;if(m)ids[a.id]=a.m=m}catch{return}
    set('radioIds',ids);set('radioTried',tried);set('radioTaste',t);
  }
}
const MODES=[,['easy'],['easy'],['easy','medium'],['medium','hard'],['hard']];
const pools=get('radioPools',{});
async function dig(mode,seeds){
  const p=pools[mode]&&Date.now()-pools[mode].at<4*864e5?pools[mode]:pools[mode]={at:Date.now(),done:{},c:{}};
  const todo=seeds.filter(s=>s.m&&!p.done[s.m]);
  const work=async()=>{for(let s;s=todo.shift();){
    const j=await lb('lb-radio/artist/'+s.m+'?mode='+mode+'&max_similar_artists=20&max_recordings_per_artist=1&pop_begin=50&pop_end=100').catch(()=>null);
    if(!j) continue;
    p.done[s.m]=1;
    Object.values(j).forEach(l=>{if(!l?.length)return;const c=p.c[low(l[0].similar_artist_name)]||={n:l[0].similar_artist_name,m:l[0].similar_artist_mbid,by:[]};if(!c.by.includes(s.n))c.by.push(s.n)});
  }};
  await Promise.all([work(),work(),work(),work()]);
}
async function sizes(){
  const need=[...new Map(Object.values(pools).flatMap(p=>Object.values(p.c)).filter(c=>c.u==null).map(c=>[c.m,c])).keys()].slice(0,400);
  if(!need.length) return;
  const j=await lb('popularity/artist',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({artist_mbids:need})}).catch(()=>null);
  const u=new Map((j||[]).map?.(x=>[x.artist_mbid,x.total_user_count||0]));
  Object.values(pools).forEach(p=>Object.values(p.c).forEach(c=>{if(c.u==null&&u.has(c.m))c.u=u.get(c.m)}));
}
async function gather(quick){
  const t=await taste(),lone=Object.values(fb.up).filter(x=>!x.m&&x.sid&&!x.tried);
  if(lone.length)try{const s=new Map((await wiki('SELECT ?s ?m WHERE{VALUES ?s{'+quote(lone.map(x=>x.sid))+'} ?a wdt:P1902 ?s; wdt:P434 ?m}')).map(x=>[x.s.value,x.m.value]));lone.forEach(x=>{x.tried=1;const m=s.get(x.sid);if(m)x.m=m});keepFb()}catch{}
  const liked=Object.values(fb.up).filter(x=>x.m).map(x=>({n:x.n,m:x.m,w:3}));
  const seeds=[...liked.slice(-6),...t.seeds.filter(s=>s.m)].slice(0,quick?10:20);
  for(const m of MODES[opt.dial]) await dig(m,seeds);
  await sizes();set('radioPools',pools);
  if(!Object.keys(pools[MODES[opt.dial][0]]?.c||{}).length&&!HAND.length) throw Error('The station could not find similar artists right now. Try again in a minute.');
  return t;
}
function line(t){
  const w={};t.seeds.forEach(s=>w[s.n]=s.w*(fb.seed[s.n]||1));Object.values(fb.up).forEach(x=>w[x.n]=Math.max(w[x.n]||0,3));
  const own=new Set(shelf.flatMap(s=>low(s.by).split(', '))),recent=new Set(past.slice(-70).map(x=>x.a)),bad=n=>t.known[n]||own.has(n)||fb.down[n]||recent.has(n);
  const all={};
  MODES[opt.dial].forEach(m=>Object.entries(pools[m]?.c||{}).forEach(([k,c])=>{if(bad(k))return;const x=all[k]||={...c,by:[]};c.by.forEach(b=>{if(!x.by.includes(b))x.by.push(b)})}));
  const pw=[0,0,.12,.28,.42,.55][opt.dial],top=[0,30,50,80,120,170][opt.dial];
  const l=Object.values(all).map(c=>{c.by.sort((a,b)=>(w[b]||0)-(w[a]||0));c.s=c.by.reduce((s,b)=>s+(w[b]||.5),0)*(1+.25*c.by.length)/Math.pow(Math.max(c.u||400,60)/1000,pw)*(fb.up[low(c.n)]?1.4:1);return c}).sort((a,b)=>b.s-a.s).slice(0,top);
  const mix=l.map(c=>[Math.pow(Math.random(),1/Math.max(.01,c.s)),c]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
  const hand=HAND.filter(n=>!bad(low(n))&&!all[low(n)]).sort(()=>Math.random()-.5).map(n=>({n,by:[],hand:1})),out=[],share=[0,.12,.25,.3,.3,.2][opt.dial];
  while(mix.length||hand.length)out.push((Math.random()<share&&hand.length)||!mix.length?hand.shift():mix.shift());
  return out;
}
const JUNK=/\b(live|remix|demo|karaoke|instrumental|commentary|sped up|slowed|acoustic version|interlude|intro|skit|session|cover)\b/i;
async function song(c,fresh){
  const y=new Date().getFullYear();
  const l=(await api('/search?type=track&limit=10&q='+encodeURIComponent('artist:"'+c.n+'"'+(fresh?' year:'+(y-1)+'-'+y:''))))?.tracks?.items||[],was=new Set(past.map(x=>x.u));
  const ok=l.filter(t=>low(t.artists[0].name)===low(c.n)&&(!c.sid||t.artists[0].id===c.sid)&&!JUNK.test(t.name)&&t.duration_ms>85e3&&t.duration_ms<54e4&&!was.has(t.uri)&&(!fresh||Date.now()-new Date(t.album.release_date)<366*864e5));
  if(!ok.length) return null;
  const t=ok[Math.floor(Math.pow(Math.random(),1.6)*Math.min(ok.length,6))];
  return{uri:t.uri,id:t.id,name:t.name,artist:c.n,album:t.album.name,date:t.album.release_date,albumId:t.album.id,img:t.album.images?.[0]?.url||'',m:c.m,by:c.by.slice(0,2),hand:!!c.hand,fresh};
}
async function find(count,quick,each){
  const t=await gather(quick),list=line(t),got=[];
  const check=list.slice(0,60).filter(c=>c.m&&!c.sid);
  if(check.length)try{const s=new Map((await wiki('SELECT ?s ?m WHERE{VALUES ?m{'+quote(check.map(c=>c.m))+'} ?a wdt:P434 ?m; wdt:P1902 ?s}')).map(x=>[x.m.value,x.s.value]));check.forEach(c=>c.sid=s.get(c.m))}catch{}
  let n=0,misses=0;
  const work=async()=>{while(got.length<count&&list.length&&misses<70){
    const c=list.shift(),fresh=opt.kind==='fresh'||(opt.kind==='mix'&&n++%2===0);
    const s=await song(c,fresh).catch(e=>{if(/rate|429/i.test(e.message))return sleep(2500).then(()=>null);return null});
    if(!s){misses++;continue}
    if(got.length<count){got.push(s);await each?.(s)}
  }};
  await Promise.all([work(),work(),work()]);
  return got;
}

/* ---------- what the DJ says ---------- */
const and=l=>l.length>1?l[0]+' and '+l[1]:l[0];
const any=l=>l[Math.floor(Math.random()*l.length)];
function when(s){const d=new Date(s.date+(s.date.length===4?'-07-01':''));return Date.now()-d<366*864e5&&s.date.length>4?'out '+(Date.now()-d<30*864e5?'this month':'last '+d.toLocaleDateString('en-US',{month:'long'})):'from '+s.date.slice(0,4)}
function talk(s){
  const why=s.by.length?(s.liked?'You liked them last time.':s.by.length>1?any(['Fans of '+and(s.by)+' keep landing here.','If '+and(s.by)+' had a mutual friend.','Because you play '+and(s.by)+'.']):any(['Because you play '+s.by[0]+'.','One step over from '+s.by[0]+'.','For the '+s.by[0]+' fan in you.'])):any(['A hand-picked one for your shelf.','Hand-picked, and worth a full listen.','Hand-picked. Give this one a minute.']);
  return{text:why,say:any(['This is '+s.name+', by '+s.artist+', '+when(s)+'. '+why,why+' Here is '+s.artist+', with '+s.name+'.','Up now, '+s.artist+'. The song is '+s.name+', '+when(s)+'. '+why])};
}
let ducked=null,duckT=0;
const voices=()=>window.speechSynthesis?.getVoices().filter(v=>/^en/i.test(v.lang))||[];
voices();
function speak(words){
  if(!opt.voice||!window.speechSynthesis||document.hidden) return;
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(words),l=voices();
  u.voice=l.find(v=>/natural|premium|enhanced/i.test(v.name))||l.find(v=>/google us|samantha|aria|jenny/i.test(v.name))||l.find(v=>/en[-_]US/i.test(v.lang))||l[0]||null;u.rate=1.02;
  const d=window.nowSt?.device,vol=ducked??d?.volume_percent;
  const up=()=>{if(ducked==null)return;const v=ducked;ducked=null;api('/me/player/volume?volume_percent='+v,{method:'PUT'}).catch(()=>{})};
  if(d?.supports_volume&&vol>15){ducked=vol;api('/me/player/volume?volume_percent='+Math.round(vol*.45),{method:'PUT'}).catch(()=>{})}
  u.onend=u.onerror=up;clearTimeout(duckT);duckT=setTimeout(up,14000);
  speechSynthesis.speak(u);
}

/* ---------- running the station ---------- */
let S=get('radioNow',null),busy=false,away=0,now=null,run_=0;
if(S&&Date.now()-S.at>432e5) S=null;
const keyOf=(n,a)=>low(n)+'|'+low(a),save=()=>set('radioNow',S);
const remember=s=>{past.push({u:s.uri,a:low(s.artist)});past=past.slice(-400);set('radioPast',past)};
async function start(){
  if(busy) return;
  busy=true;const me=++run_;open(null);show('Tuning your station');
  try{
    if(opt.voice)speak(any(['Finding you something new.','Okay. Let me dig through the crates.','New music, coming up.']));
    const on=await pickDevice();if(!on){busy=false;show(S?.list&&now?now.text:null);return}
    const first=await find(5,true);
    if(!first.length) throw Error('Nothing new turned up. Move the dial toward Adventurous or switch to New to me.');
    S={at:Date.now(),list:first.map(s=>({...s,...talk(s)}))};
    await api('/me/player/play?device_id='+on.id,{method:'PUT',body:JSON.stringify({uris:first.map(s=>s.uri)})});
    first.forEach(remember);save();away=-3;now=null;show('Starting '+first[0].artist);setTimeout(()=>window.pollNow?.(),700);
    busy=false;
    await sleep(1500);if(me===run_)await more(10);
    taste().then(moreIds);
  }catch(e){busy=false;if(me===run_&&!S?.list)show(null);else if(me===run_)show(now?.text||null);say(e.message);setTimeout(()=>say(''),6000)}
}
async function more(n){
  if(busy||!S) return;
  busy=true;const mine=S;
  try{await find(n,false,async s=>{if(S!==mine)return;remember(s);await api('/me/player/queue?uri='+encodeURIComponent(s.uri),{method:'POST'});S.list.push({...s,...talk(s)});save()})}catch{}
  busy=false;
}
function stop(){S=null;now=null;run_++;set('radioNow',null);show(null);window.speechSynthesis?.cancel()}
const thumb=(id,label,d)=>{const b=mk('button',{id,title:label,innerHTML:icon(d)});b.setAttribute('aria-label',label);return b};
const TUNE='M4 7h9M17 7h3M4 17h3M11 17h9M15 4.500v5M9 14.500v5',UP='M7 11v9H4v-9zM7 11l4-8c1.500 0 2.500 1 2.500 2.500V9H19a1.500 1.500 0 0 1 1.500 1.800l-1.300 7A2 2 0 0 1 17.200 20H7',DOWN='M17 13V4h3v9zM17 13l-4 8c-1.500 0-2.500-1-2.500-2.500V15H5a1.500 1.500 0 0 1-1.500-1.800l1.300-7A2 2 0 0 1 6.800 4H17';
const TALK='M4 9v6h4l5 4V5L8 9zM16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11',HUSH='M4 9v6h4l5 4V5L8 9zM17 9.500l5 5M22 9.500l-5 5';
const text=mk('p',{}),yes=thumb('ry','More like this',UP),no=thumb('rn','Never play this artist',DOWN),mute=thumb('rm','DJ voice',TALK),tune=thumb('rt','Radio settings',TUNE);
text.setAttribute('role','status');
const bar=mk('div',{id:'dj'},mk('span',{className:'onair',ariaHidden:'true'},mk('i'),mk('i'),mk('i')),text,yes,no,mute,tune);
const go_=mk('button',{innerHTML:icon('M12 13v8M8.500 16.500a5 5 0 1 1 7 0M5.500 19a9 9 0 1 1 13 0M12 12h0')+'<span>Play my radio</span>',onclick:start}),set_=thumb('rs','Radio settings',TUNE);
$b.prepend(bar);$b.append(mk('div',{id:'rb'},go_,set_));
const why=mk('span',{id:'why'});document.querySelector('#amb')?.append(why);
function show(t){
  $b.classList.toggle('air',t!=null);text.textContent=t||'';why.textContent=t&&now?t:'';
  [yes,no].forEach(b=>b.hidden=!now);yes.setAttribute('aria-pressed',!!(now&&fb.up[low(now.artist)]));paintMute();
}
function paintMute(){mute.innerHTML=icon(opt.voice?TALK:HUSH);mute.title=opt.voice?'Mute the DJ voice':'Turn on the DJ voice';mute.setAttribute('aria-label',mute.title);voiceBox&&(voiceBox.checked=opt.voice)}
mute.onclick=()=>{opt.voice=!opt.voice;keep();paintMute();if(!opt.voice)window.speechSynthesis?.cancel()};
function like(s){fb.up[low(s.artist)]={n:s.artist,m:s.m,at:Date.now(),song:s.name,img:s.img};fb.ref[low(s.artist)]=s.uri;s.by.forEach(b=>fb.seed[b]=Math.min(2.5,(fb.seed[b]||1)*1.15));keepFb();yes.setAttribute('aria-pressed',true)}
yes.onclick=()=>{if(!now)return;if(fb.up[low(now.artist)]){delete fb.up[low(now.artist)];keepFb();yes.setAttribute('aria-pressed',false);return}like(now);say('More like '+now.artist);setTimeout(()=>say(''),2200)};
no.onclick=run(async()=>{if(!now)return;const s=now;delete fb.up[low(s.artist)];fb.down[low(s.artist)]=s.artist;fb.ref[low(s.artist)]=s.uri;s.by.forEach(b=>fb.seed[b]=Math.max(.4,(fb.seed[b]||1)*.88));keepFb();names();
  await window.skipSong(1);say(s.artist+' will not come up again');setTimeout(()=>say(''),2600);setTimeout(()=>window.pollNow?.(),700)});
const added=add;
add=function(a){added(a);if(now&&a.id===now.albumId)like(now)};
setInterval(()=>{
  if(!S?.list) return;
  const t=window.nowSt?.item;if(!t) return;
  const i=S.list.findIndex(s=>s.uri===t.uri||s.uri===t.linked_from?.uri||keyOf(s.name,s.artist)===keyOf(t.name,t.artists?.[0]?.name||''));
  if(i<0){if(!busy&&++away>5)stop();return}
  away=0;const s=S.list[i];
  if(now!==s){
    const begin=!now;now=s;s.played=1;S.n=(S.n||0)+1;save();show(s.text);
    if(window.nowSt.is_playing&&!s.said&&(S.n%3===1)&&!(begin&&S.n>1)){s.said=1;save();setTimeout(()=>speak(s.say),900)}
  }
  if(S.list.filter(x=>!x.played).length<5)more(8);
},1200);

/* ---------- settings sheet ---------- */
const [rs,box]=sheet('radio','Your radio');
const seg=mk('div',{className:'seg'});
[['new','New to me'],['fresh','Just released'],['mix','Both']].forEach(([v,n])=>{const b=mk('button',{textContent:n,onclick:()=>{opt.kind=v;keep();[...seg.children].forEach(x=>x.setAttribute('aria-pressed',x===b));again()}});b.setAttribute('aria-pressed',opt.kind===v);seg.append(b)});
const WORDS=[,'Artists closest to your favorites, big names included.','Close to home, leaning less famous.','Same feel, names you probably do not know.','Further out, mostly smaller artists.','Neighboring genres and real surprises.'];
const hint=mk('p',{textContent:WORDS[opt.dial]}),dial=mk('input',{type:'range',min:1,max:5,step:1,value:opt.dial,oninput:()=>{opt.dial=+dial.value;hint.textContent=WORDS[opt.dial]},onchange:()=>{keep();again()}});
dial.setAttribute('aria-label','How far from your usual taste');
const voiceBox=mk('input',{type:'checkbox',checked:opt.voice,onchange:()=>{opt.voice=voiceBox.checked;keep();paintMute()}});
const main=mk('button',{className:'main',textContent:'Play my radio',onclick:start}),end=mk('button',{className:'full',textContent:'Turn off the radio',onclick:()=>{stop();api('/me/player/pause',{method:'PUT'}).catch(()=>{});open(null)}}),ban=mk('div');
const again=()=>{main.textContent=S?'Start over with these settings':'Play my radio';end.hidden=!S};
function names(){
  const l=Object.entries(fb.down);
  ban.replaceChildren(...(l.length?[mk('h3',{textContent:'Never play'}),...l.map(([k,n])=>{const b=mk('button',{textContent:'Allow'});b.setAttribute('aria-label','Allow '+n+' again');b.onclick=()=>{delete fb.down[k];keepFb();names()};return mk('div',{className:'sg'},mk('span'),mk('div',{},mk('b',{textContent:n})),b)})]:[]));
}
box.append(mk('h3',{textContent:'What to play'}),seg,mk('h3',{textContent:'How far from your usual taste'}),dial,mk('div',{className:'ends'},mk('span',{textContent:'Close'}),mk('span',{textContent:'Adventurous'})),hint,mk('label',{},'DJ talks between songs',voiceBox),main,end,ban,mk('p',{textContent:'It skips artists you already play or have on your shelf. To find similar ones, it looks up your top artists on ListenBrainz, Wikidata and MusicBrainz, without your name or account.'}));
tune.onclick=set_.onclick=()=>{again();names();open(rs)};
show(null);
window.shelfRadio={find,line,opt,pools,fb,keepFb,refresh(){
  keep();dial.value=opt.dial;hint.textContent=WORDS[opt.dial];[...seg.children].forEach((b,i)=>b.setAttribute('aria-pressed',['new','fresh','mix'][i]===opt.kind));
  names();yes.setAttribute('aria-pressed',!!(now&&fb.up[low(now.artist)]));
}};
})();
