/* Keeps the look, radio settings, radio thumbs and past months in step across devices.
   Everything lives in the person's own Spotify: short codes in the shelf playlist's description,
   and one private playlist that holds liked songs, blocked artists and past months. */
(()=>{
const ui=window.shelfUI,R=window.shelfRadio,M=window.monthKit;if(!ui||!R||!M) return;
const {mk,lookB}=ui,SHELF='My albums shelf',NAME='My albums sync';
const ABOUT='Keeps radio thumbs and past months in step across your devices. Deleting it turns that off until the next change.';
const low=s=>s.toLowerCase().trim(),b36=n=>Math.round(n).toString(36),un36=s=>parseInt(s,36)||0,DAY=864e5,EPOCH=Date.UTC(2026,0,1);
const OPTS={bg2:['color','room','cafe','lake','rain','ocean','smoke','city','stars'],mood:['album','amber','neon','airy'],ledge:['wood','glass','float','table','milk','wall','case'],style:['flip','spines','crate'],rider:['mix','dirt','road','surf','ski'],vinyl:['match','black']},FIRST=['color','album','wood','flip','mix','match'];
/* newer choices are written only when they differ, so older devices still read the code */
const code=v=>{v=v.slice();while(v.length>5&&v[v.length-1]===FIRST[v.length-1])v.pop();return v.join('.')};
const same=()=>get('sameLook',true);

/* ---------- look and radio settings ---------- */
const lookNow=()=>code(Object.keys(OPTS).map((k,i)=>get(k,FIRST[i])))+'~'+Object.entries(get('fonts',{})).filter(x=>x[1]).slice(0,14).map(([id,n])=>id.slice(0,5)+n).sort().join('_');
const radioNow=()=>R.opt.kind+'.'+R.opt.dial+(R.opt.vibe==='any'?'':'.'+R.opt.vibe);
const meta=get('syncMeta',null)||{look:lookNow(),lookAt:lookNow()===code(FIRST)+'~'?0:1,radio:radioNow(),radioAt:radioNow()==='new.3'?0:1};
const keepMeta=()=>set('syncMeta',meta);
function notice(){
  const l=lookNow(),r=radioNow();
  if(l!==meta.look){meta.look=l;meta.lookAt=Date.now();keepMeta()}
  if(r!==meta.radio){meta.radio=r;meta.radioAt=Date.now();keepMeta()}
}
function wear(code){
  const [a,f='']=code.split('~'),v=FIRST.map((x,i)=>a.split('.')[i]||x),PANEL={bg2:'Background',mood:'Color',ledge:'Shelf',vinyl:'Records'};
  Object.keys(OPTS).forEach((k,i)=>{
    if(!OPTS[k].includes(v[i])||get(k,FIRST[i])===v[i]) return;
    if(PANEL[k]) document.querySelector('#looks [data-k="'+PANEL[k]+'"] [data-v="'+v[i]+'"]')?.click();
    else{const s=document.querySelector('#looks select[aria-label="'+(k==='style'?'Shelf style':'Rider')+'"]');if(s){s.value=v[i];s.dispatchEvent(new Event('change'))}}
  });
  const fonts={};f.split('_').filter(Boolean).forEach(x=>{const a=shelf.find(s=>s.id.startsWith(x.slice(0,5))),n=+x.slice(5);if(a&&n>0&&n<4)fonts[a.id]=n});set('fonts',fonts);
}
async function settings(p){
  const m=(p.description||'').match(/\[1~([\w-]+)~([\w.-]+)~(\w*)~([\w-]+)~([\w.]+)\]/),r=m?{lookAt:un36(m[1]),look:m[2]+'~'+m[3],radioAt:un36(m[4]),radio:m[5]}:null;
  let lookAt=r?.lookAt||0,look=r?.look||code(FIRST)+'~',radioAt=r?.radioAt||0,radio=r?.radio||'new.3',write=false;
  if(same()){
    if(meta.lookAt>lookAt){lookAt=meta.lookAt;look=meta.look;write=true}
    else if(r&&lookAt&&look!==meta.look){wear(look);await new Promise(r=>setTimeout(r,900));meta.look=lookNow();meta.lookAt=lookAt;keepMeta()}
  }
  if(meta.radioAt>radioAt){radioAt=meta.radioAt;radio=meta.radio;write=true}
  else if(r&&radioAt&&radio!==meta.radio){const [k,d,vb]=radio.split('.');if(['new','fresh','mix'].includes(k)&&+d>0&&+d<6){R.opt.kind=k;R.opt.dial=+d;R.opt.vibe=['mellow','upbeat','focus'].includes(vb)?vb:'any';R.refresh()}meta.radio=radioNow();meta.radioAt=radioAt;keepMeta()}
  if(!write) return;
  const words=(p.description||'').replace(/\s*\[1~[^\]]*\]/,'').trim()||'Keeps the album shelf in step across devices. One song stands for each album.';
  await api('/playlists/'+p.id,{method:'PUT',body:JSON.stringify({description:words+' [1~'+b36(lookAt)+'~'+look+'~'+b36(radioAt)+'~'+radio+']'})});
}

/* ---------- thumbs and past months ---------- */
let far=null,farSnap='',odd=0;const lost=new Set();
async function read(p){
  const T=[];for(let off=0;off<700;off+=50){const l=await api('/playlists/'+p.id+'/items?limit=50&offset='+off);T.push(...l.items.map(x=>x.item||x.track));if(l.items.length<50)break}
  const m=(p.description||'').match(/\[1~L(\d+)~(\w*)~B(\d+)~M([\w.]*)\]/),out={up:{},down:{},months:{}};
  const L=+(m?.[1]||0),B=+(m?.[3]||0),ms=(m?.[4]||'').split('.').filter(Boolean).map(x=>x.split('x'));
  if(!m||L+B+ms.reduce((s,x)=>s+ +x[1],0)!==T.length) return T.length||m?null:out;
  T.slice(0,L).forEach((t,i)=>{if(!t)return;const a=t.artists[0],d=un36((m[2].slice(i*2,i*2+2)||'0').replace(/^0(?=.)/,''));out.up[low(a.name)]={n:a.name,sid:a.id,song:t.name,img:t.album.images[0]?.url||'',at:d?EPOCH+d*DAY+DAY/2:0,uri:t.uri}});
  T.slice(L,L+B).forEach(t=>{if(t)out.down[low(t.artists[0].name)]={n:t.artists[0].name,uri:t.uri}});
  let i=L+B;ms.forEach(([k,n])=>{out.months['20'+k.slice(0,2)+'-'+k.slice(2)]=T.slice(i,i+ +n).filter(Boolean);i+=+n});
  return out;
}
async function song(k,name,title){
  if(R.fb.ref?.[k]) return R.fb.ref[k];
  if(lost.has(k)) return '';
  const l=(await api('/search?type=track&limit=5&q='+encodeURIComponent('artist:"'+name+'"'+(title?' track:"'+title+'"':'')))).tracks.items,t=l.find(t=>low(t.artists[0].name)===k);
  if(!t){lost.add(k);return ''}
  (R.fb.ref||={})[k]=t.uri;R.keepFb();return t.uri;
}
const lastMonths=()=>Object.entries(get('months',{})).filter(([k,d])=>k<M.keyNow()&&d.uris?.length>=10);
async function thumbs(p){
  const fb=R.fb,had=get('syncBase',{up:[],down:[]});
  if(p&&p.snapshot_id!==farSnap){
    const r=await read(p);
    if(!r){if(++odd<3)return;far={up:{},down:{},months:{}};had.up=[];had.down=[]}
    else far=r;
    odd=0;farSnap=p.snapshot_id;
  }
  if(!p)far={up:{},down:{},months:{}};
  const up={...far.up},down={...far.down},gone={};
  for(const w of ['up','down'])for(const k of had[w])if(!fb[w][k]){delete (w==='up'?up:down)[k];gone[k]=1}
  for(const k in fb.up)if(!p||!had.up.includes(k)){const uri=await song(k,fb.up[k].n,fb.up[k].song);if(uri){up[k]={...fb.up[k],uri};delete down[k]}}
  for(const k in fb.down)if(!p||!had.down.includes(k)){const uri=await song(k,fb.down[k]);if(uri){down[k]={n:fb.down[k],uri};delete up[k]}}
  for(const k in down)delete up[k];
  const months={...far.months};lastMonths().forEach(([k,d])=>{if(!months[k])months[k]=d.uris.slice(0,30)});
  Object.keys(months).sort().slice(0,-12).forEach(k=>delete months[k]);
  const id=o=>[Object.keys(o.up).sort(),Object.keys(o.down).sort(),Object.keys(o.months).sort()].join('|'),next={up,down,months};
  if(id(next)!==id(far)){
    const U=Object.values(up).sort((a,b)=>(b.at||0)-(a.at||0)).slice(0,100),D=Object.values(down).slice(-200),K=Object.keys(months).sort();
    const uris=[...U,...D].map(x=>x.uri).concat(...K.map(k=>months[k].map(t=>t.uri||t)));
    const code='[1~L'+U.length+'~'+U.slice(0,30).map(x=>b36(Math.max(0,((x.at||EPOCH)-EPOCH)/DAY)).padStart(2,'0').slice(-2)).join('')+'~B'+D.length+'~M'+K.map(k=>k.slice(2,4)+k.slice(5)+'x'+months[k].length).join('.')+']';
    p||=await api('/me/playlists',{method:'POST',body:JSON.stringify({name:NAME,public:false,description:ABOUT})});
    await api('/playlists/'+p.id+'/items',{method:'PUT',body:JSON.stringify({uris:uris.slice(0,100)})});
    for(let i=100;i<uris.length;i+=100)await api('/playlists/'+p.id+'/items',{method:'POST',body:JSON.stringify({uris:uris.slice(i,i+100)})});
    await api('/playlists/'+p.id,{method:'PUT',body:JSON.stringify({description:ABOUT+' '+code})});
    farSnap='';
  }
  let fresh=false;
  for(const k in up)if(!fb.up[k]){fb.up[k]=up[k];fb.ref[k]=up[k].uri;fresh=true}
  for(const k in down)if(!fb.down[k]){fb.down[k]=down[k].n;fb.ref[k]=down[k].uri;fresh=true}
  for(const k in fb.up)if(!up[k]&&!lost.has(k)){delete fb.up[k];fresh=true}
  for(const k in fb.down)if(!down[k]&&!lost.has(k)){delete fb.down[k];fresh=true}
  if(fresh){R.keepFb();R.refresh()}
  set('syncBase',{up:Object.keys(up),down:Object.keys(down)});
  const mine=get('months',{});let more=false;
  for(const k in months){
    if(mine[k]?.v||typeof months[k][0]==='string') continue;
    const T=months[k],W={};T.forEach((t,i)=>{const a=t.artists[0];(W[a.id]||={id:a.id,n:a.name,s:0}).s+=40-i});
    const top=await Promise.all(Object.values(W).sort((a,b)=>b.s-a.s).slice(0,6).map(async a=>({n:a.n,img:M.face(await api('/artists/'+a.id).catch(()=>({})))})));
    const [y,m]=k.split('-');mine[k]={v:2,at:+new Date(+y,+m,14),...M.shape(T),artists:top,fresh:[]};more=true;
  }
  if(more)set('months',mine);
}

/* ---------- running it ---------- */
const box=mk('input',{type:'checkbox',id:'sameLook',checked:same(),onchange:()=>{set('sameLook',box.checked);if(box.checked&&meta.lookAt)meta.lookAt=Math.min(meta.lookAt,1);keepMeta();soon(100)}}),note=mk('p',{});
note.setAttribute('role','status');note.style.cssText='margin:6px 0 0;font-size:.88rem;opacity:.75';
lookB.append(mk('label',{},'Same look on every device',box),note);
let busy=false,again=false,timer=0,shelfSnap='',snapOf='',ok=0,bad='';
const paint=()=>{const m=Math.floor((Date.now()-ok)/6e4);note.textContent=bad?'Syncing is paused: '+bad:ok?'Synced '+(m<1?'just now':m===1?'1 minute ago':m+' minutes ago'):'Syncing'};
const soon=ms=>{clearTimeout(timer);timer=setTimeout(cycle,ms)};
async function cycle(){
  if(document.hidden||$('app').hidden) return;
  if(document.body.classList.contains('story')||document.querySelector('dialog[open]')){soon(5000);return}
  if(busy){again=true;return}
  busy=true;notice();
  try{
    let S=null,P=null,A=null,whole=false;const B=window.shelfBook,names=[],many=window.shelves?.on(),label=B.label();
    for(let off=0;off<300&&(many||!(S&&P));off+=50){const l=(await api('/me/playlists?limit=50&offset='+off)).items;S||=l.find(p=>p?.name===SHELF);P||=l.find(p=>p?.name===NAME);A||=l.find(p=>p?.name===label);
      l.forEach(p=>{if(p?.name?.startsWith(SHELF+': '))names.push(p.name.slice(SHELF.length+2))});if(l.length<50){whole=true;break}}
    if(many)await window.shelves.found(names,whole);
    if(snapOf!==label){snapOf=label;shelfSnap=''}
    if(A&&label===B.label()){
      if(shelfSnap&&A.snapshot_id!==shelfSnap&&!drag&&!document.querySelector('.flip.on')){await window.shelfSync?.();shelfSnap=A.snapshot_id}
      else if(!shelfSnap)shelfSnap=A.snapshot_id;
    }
    if(S){
      await settings(S);
    }
    if(P||Object.keys(R.fb.up).length||Object.keys(R.fb.down).length||lastMonths().length)await thumbs(P);
    ok=Date.now();bad='';
  }catch(e){bad=e.message}
  busy=false;paint();if(again){again=false;soon(1500)}
}
const marks=()=>lookNow()+radioNow()+Object.keys(R.fb.up)+'|'+Object.keys(R.fb.down);
let seen=marks();
setInterval(()=>{if(busy)return;const m=marks();if(m!==seen){seen=m;notice();soon(1800)}},1000);
setInterval(()=>{paint();cycle()},45000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)soon(1200)});
(function begin(){if($('app').hidden)setTimeout(begin,500);else soon(3500)})();
window.shelfSyncNow=cycle;paint();
})();
