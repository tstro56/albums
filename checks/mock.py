import sys,os
HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE)
ROOT=os.environ.get('SITE',os.path.dirname(HERE));OUT=os.path.join(HERE,'out');os.makedirs(OUT,exist_ok=True);ENGINE=os.environ.get('ENGINE','chromium');SLOW=float(os.environ.get('SLOW','1'))
import asyncio,json,random,time,re
from urllib.parse import urlparse,parse_qs
from playwright.async_api import async_playwright
import pics
CV=pics.CV;H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*','access-control-expose-headers':'Retry-After'}
IP='Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1'
TB='Mozilla/5.0 (Linux; Android 14; SM-X710) AppleWebKit/537.36 Chrome/130 Safari/537.36'
DEV={'desktop':dict(viewport={'width':1440,'height':900}),
 'tablet':dict(viewport={'width':1280,'height':752},has_touch=True,is_mobile=True,user_agent=TB),
 'tabletup':dict(viewport={'width':800,'height':1232},has_touch=True,is_mobile=True,user_agent=TB),
 'iphone':dict(viewport={'width':393,'height':740},has_touch=True,is_mobile=True,user_agent=IP),
 'iphoneside':dict(viewport={'width':852,'height':340},has_touch=True,is_mobile=True,user_agent=IP)}
def img(i): return 'https://i.scdn.co/c%d'%(i%12)
class Spot:
    """A pretend Spotify account shared by any number of pages"""
    def __init__(s,n=24,tracks=12,long=False):
        s.n=n;s.tracks=tracks;s.long=long;s.i=0;s.playing=True;s.shuffle=False;s.vol=60;s.t0=time.time();s.pos=20000
        s.lists={};s.pn=0;s.calls=[];s.fault=None;s.lat=.03;s.refresh='r0';s.rn=0;s.badrefresh=0;s.songs=None;s.token='x';s.hang=False;s.need=None
    def nm(s,i): return ['Sample record %d','An extremely long album title that just keeps going and going (Deluxe 20th Anniversary Remastered Edition) %d'][s.long and i%2]%i
    def album(s,i,full=False):
        a={'id':'alb%05d%s'%(i,'x'*14),'name':s.nm(i),'album_type':'album','artists':[{'id':'ar%d'%i,'name':'Sample artist %d'%i}],'images':[{'url':img(i)},{'url':img(i)},{'url':img(i)}],'release_date':'2020-05-01','release_date_precision':'day','total_tracks':s.tracks,'uri':'spotify:album:%d'%i,'label':'Label'}
        if full:a['tracks']={'items':[s.track(i,k,False) for k in range(min(50,s.tracks))],'total':s.tracks,'next':'x' if s.tracks>50 else None}
        return a
    def track(s,i,k=0,al=True):
        t={'id':'t%d_%d'%(i,k),'uri':'spotify:track:t%d_%d'%(i,k),'name':('A very long song name that will not fit anywhere at all, featuring everyone %d' if s.long else 'Sample song %d')%(i*100+k),'duration_ms':200000,'track_number':k+1,'disc_number':1,'artists':[{'id':'ar%d'%i,'name':'Sample artist %d'%i}]}
        if al:t['album']=s.album(i)
        return t
    def cur(s,o=0):
        if s.songs: return s.songs[(s.i+o)%len(s.songs)]
        k=s.i+o;return s.track((k*7)%(s.n+8),k%5)
    def progress(s): return int(s.pos+(time.time()-s.t0)*1000) if s.playing else int(s.pos)
    def store(s,albums):
        s.pn+=1;p={'id':'P%d'%s.pn,'name':'My albums shelf','description':'x','snapshot_id':'s1','items':[s.track(i) for i in albums]};s.lists[p['id']]=p;return p
    async def handle(s,r):
        u=r.request.url;m=r.request.method;p=urlparse(u);path=p.path.replace('/v1','',1);q={k:v[0] for k,v in parse_qs(p.query).items()}
        async def J(x,c=200,h={}): await r.fulfill(status=c,json=x,headers={**H,**h})
        async def no(): await r.fulfill(status=204,headers=H)
        if m=='OPTIONS': return await no()
        s.calls.append((time.time(),m,path+('?'+p.query if p.query else '')))
        await asyncio.sleep(s.lat*random.uniform(.5,1.5))
        if 'accounts.spotify' in u:
            b=parse_qs(r.request.post_data or '');rt=(b.get('refresh_token') or [''])[0]
            if s.fault=='refresh500': return await r.fulfill(status=503,body='<html>busy',headers=H)
            if rt!=s.refresh: s.badrefresh+=1;return await J({'error':'invalid_grant'},400)
            s.rn+=1;s.refresh='r%d'%s.rn;s.token='tok%d'%s.rn;s.need=s.token;return await J({'access_token':s.token,'refresh_token':s.refresh,'expires_in':3600})
        if s.hang: return
        if s.fault=='offline': return await r.abort()
        if s.fault=='500': return await r.fulfill(status=502,body='<html>bad gateway',headers=H)
        if s.fault=='429': return await J({'error':{'message':'API rate limit exceeded'}},429,{'Retry-After':'5'})
        if s.need and r.request.headers.get('authorization')!='Bearer '+s.need: return await J({'error':{'message':'The access token expired'}},401)
        if path=='/me/player' and m=='GET':
            if s.fault=='nothing': return await no()
            it=s.cur();ep=it and it.get('type')=='episode'
            if ep and 'episode' not in q.get('additional_types',''): it=None
            return await J({'is_playing':s.playing,'progress_ms':min(s.progress(),200000),'shuffle_state':s.shuffle,'currently_playing_type':'episode' if ep else 'track','device':{'id':'d1','name':'My phone','type':'Smartphone','is_active':True,'supports_volume':True,'volume_percent':s.vol},'item':it})
        if path=='/me/player' : return await no()
        if path=='/me/player/devices' and getattr(s,'nodev',0): return await J({'devices':[]})
        if path=='/me/player/devices': return await J({'devices':[{'id':'d1','name':'My phone','type':'Smartphone','is_active':True},{'id':'d2','name':'Tab','type':'Tablet'},{'id':'d3','name':'PC','type':'Computer'}]})
        if path=='/me/player/queue' and m=='GET': return await J({'currently_playing':s.cur(),'queue':[s.cur(k) for k in range(1,16)]})
        if path in('/me/player/next','/me/player/previous'): s.i=max(0,s.i+(1 if 'next' in path else -1));s.t0=time.time();s.pos=0;s.playing=True;return await no()
        if path=='/me/player/pause': s.pos=s.progress();s.playing=False;return await no()
        if path=='/me/player/play': s.t0=time.time();s.playing=True;return await no()
        if path=='/me/player/seek': s.pos=int(q['position_ms']);s.t0=time.time();return await no()
        if path=='/me/player/shuffle': s.shuffle=q['state']=='true';return await no()
        if path=='/me/player/volume': s.vol=int(q['volume_percent']);return await no()
        if path.startswith('/me/player'): return await no()
        if path=='/me/playlists':
            if m=='POST': s.pn+=1;b=json.loads(r.request.post_data);pl={'id':'P%d'%s.pn,'name':b['name'],'description':b['description'],'snapshot_id':'s0','items':[]};s.lists[pl['id']]=pl;return await J(pl)
            return await J({'items':[{k:v for k,v in l.items() if k!='items'} for l in s.lists.values()] if q.get('offset','0')=='0' else []})
        mm=re.match(r'/playlists/(\w+)(/items)?$',path)
        if mm:
            l=s.lists[mm[1]]
            if m=='GET': o=int(q.get('offset',0));return await J({'items':[{'track':t} for t in l['items'][o:o+min(50,int(q.get('limit',50)))]]})
            b=json.loads(r.request.post_data);l['snapshot_id']='s%f'%time.time()
            if mm[2]:
                assert len(b['uris'])<=100;new=[s.byuri(x) for x in b['uris']]
                l['items']=new if m=='PUT' else l['items']+new
            else: l.update(b)
            return await J({'snapshot_id':l['snapshot_id']})
        mm=re.match(r'/albums/alb(\d+)x*(/tracks)?$',path)
        if mm:
            i=int(mm[1])
            if mm[2]: o=int(q.get('offset',0));return await J({'items':[s.track(i,k,False) for k in range(o,min(s.tracks,o+50))],'total':s.tracks})
            return await J(s.album(i,True))
        if path=='/search':
            if q['type']=='album': return await J({'albums':{'items':[s.album(200+k) for k in range(6)]}})
            return await J({'tracks':{'items':[s.track(300+k) for k in range(6)]}})
        if path=='/me/top/tracks': return await J({'items':[s.track(k//3,k%3) for k in range(50)] if q.get('offset','0')=='0' else []})
        if path=='/me/top/artists': return await J({'items':[{'id':'ar%d'%k,'name':'Sample artist %d'%k,'images':[{'url':img(k)}]} for k in range(30)]})
        if path.startswith('/artists/'): return await J({'items':[s.album(100+k) for k in range(5)],'images':[{'url':img(3)}]})
        await J({'error':{'message':'Not mocked '+path}},404)
    def byuri(s,u): a,b=re.match(r'spotify:track:t(\d+)_(\d+)',u).groups();return s.track(int(a),int(b))
async def page(b,spot,dev='tablet',root=ROOT,shelf=None,store={},scale=1,ctx=None,wait=2500):
    root=root.rstrip('/')+'/'
    ctx=ctx or await b.new_context(**DEV[dev],device_scale_factor=scale,service_workers='block');pg=await ctx.new_page();pg.errs=[]
    # a slow machine gets longer to settle; the short waits inside a finger movement stay as they are
    if SLOW!=1:
        real=pg.wait_for_timeout
        async def longer(ms): await real(ms*SLOW if ms>=250 else ms)
        pg.wait_for_timeout=longer
    pg.on('pageerror',lambda e:pg.errs.append('ERR '+str(e)[:200]))
    pg.warn=[];pg.on('console',lambda m:pg.warn.append(m.text[:160]) if m.type=='warning' else None);pg.on('console',lambda m:pg.errs.append('CON '+m.text[:200]) if m.type=='error' and 'Failed to load resource' not in m.text else None)
    async def own(r):
        k=urlparse(r.request.url).path.strip('/') or 'index.html'
        try: await r.fulfill(body=open(root+k,'rb').read(),content_type={'js':'text/javascript','html':'text/html','json':'application/json','png':'image/png'}[k.split('.')[-1]])
        except FileNotFoundError: await r.fulfill(status=404)
    async def rest(r):
        u=r.request.url
        try:
            if 'i.scdn.co' in u: await r.fulfill(body=CV[int(re.search(r'/c(\d+)',u)[1])],content_type='image/jpeg',headers={**H,'cache-control':'max-age=99999'})
            elif 'unsplash' in u: await r.fulfill(body=pics.wood if '1576092' in u else pics.room,content_type='image/jpeg',headers=H)
            elif 'lrclib' in u:
                if spot.fault in('offline','500'): return await r.abort()
                await r.fulfill(json=[] if getattr(spot,'nolyrics',0) else [{'duration':200,'plainLyrics':'x','syncedLyrics':'\n'.join('[%02d:%02d.00] sample line %d'%(i*3//60,i*3%60,i) for i in range(66))}],headers=H)
            elif 'wikipedia' in u: await r.fulfill(json={'query':{'pages':{}}},headers=H)
            else: await r.abort()
        except Exception: pass
    async def sp(r):
        try: await spot.handle(r)
        except Exception as e:
            if 'closed' not in str(e): print('MOCK',type(e).__name__,str(e)[:120],r.request.url[:100])
    await pg.route('**/*',rest);await pg.route('https://app.test/**',own);await pg.route('https://api.spotify.com/**',sp);await pg.route('https://accounts.spotify.com/**',sp)
    st={'tok2':{'a':'x','r':spot.refresh,'x':9e15},'quality':.15,**store}
    if shelf is not None: st['shelf']=[{'id':(a:=spot.album(i))['id'],'name':a['name'],'by':a['artists'][0]['name'],'img':(a['images'] or [{'url':''}])[0]['url'],'uri':'spotify:track:t%d_0'%i} for i in shelf]
    await pg.add_init_script("if(!localStorage.getItem('seeded')){localStorage.setItem('seeded','1');"+''.join("localStorage.setItem(%s,%s);"%(json.dumps(k),json.dumps(json.dumps(v))) for k,v in st.items())+"}")
    # blur behind glass is very slow without a graphics card and no check looks at it
    await pg.add_init_script("addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='*{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}';document.head.append(s)})")
    await pg.goto('https://app.test/');await pg.wait_for_timeout(wait);return pg
async def launch(p):
    if ENGINE=='webkit': return await p.webkit.launch()
    return await p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--js-flags=--expose-gc','--enable-precise-memory-info'])
