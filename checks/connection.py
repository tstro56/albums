import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from mock import *
R=ROOT
def ok(n,good,x=''): print(('  ok   ' if good else '  BUG  ')+n,x)
async def main():
  async with async_playwright() as p:
    b=await launch(p)
    want=sys.argv[1:] 
    async def T(name,f):
        if want and name not in want: return
        try: await asyncio.wait_for(f(),90)
        except Exception as e: print('  FAIL ',name,type(e).__name__,str(e)[:200])
    async def refresh():
        s=Spot();pg=await page(b,s,shelf=range(24));s.need='zzz';await pg.evaluate("set('tok2',{...get('tok2'),x:0});Promise.allSettled([api('/me/player'),api('/me/player/queue'),api('/me/player/devices'),api('/me/playlists')])");await pg.wait_for_timeout(1500)
        ok('several requests at once when the sign-in expires',s.badrefresh==0 and await pg.evaluate("!!get('tok2',null)"),'rejected refreshes %d, still signed in %s'%(s.badrefresh,await pg.evaluate("!!get('tok2',null)")));await pg.context.close()
    async def refresh500():
        s=Spot();pg=await page(b,s,shelf=range(24));s.fault='refresh500';await pg.evaluate("set('tok2',{...get('tok2'),x:0})");await pg.wait_for_timeout(4500);k=await pg.evaluate("!!get('tok2',null)");s.fault=None;await pg.wait_for_timeout(4500)
        ok('Spotify sign-in server hiccup',k,'still signed in %s'%k);await pg.context.close()
    async def token401():
        s=Spot();pg=await page(b,s,shelf=range(24));s.need='new';s.i=3;await pg.wait_for_timeout(5500);t=await pg.evaluate("$('now').children[0].textContent")
        ok('sign-in cancelled early by Spotify recovers',t==s.cur()['name'],t);await pg.context.close()
    async def big():
        s=Spot(130);s.store(range(130));pg=await page(b,s,shelf=range(130),wait=6000);n=await pg.evaluate('shelf.length')
        await pg.evaluate("shelf.push({...shelf[0],id:'alb00140xxxxxxxxxxxxxx',uri:'spotify:track:t140_0',name:'New one'});set('shelf',shelf);draw()");await pg.wait_for_timeout(3500);r=len(next(iter(s.lists.values()))['items'])
        ok('shelf of 130 albums survives syncing',n==130 and r==131,'on screen %d of 130, saved %d of 131'%(n,r));await pg.context.close()
    async def offadd():
        s=Spot();s.store(range(10));pg=await page(b,s,shelf=range(10),wait=5000);s.fault='offline';await pg.evaluate("add({id:'alb00050xxxxxxxxxxxxxx',name:'Added offline',by:'x',img:'https://i.scdn.co/c3',uri:'spotify:track:t50_0'})");await pg.wait_for_timeout(800);s.fault=None
        await pg.evaluate("window.shelfSync()");await pg.wait_for_timeout(2500);n=await pg.evaluate("shelf.length");ok('album added while Wi-Fi is down is kept',n==11,'%d of 11'%n);await pg.context.close()
    async def twodev():
        s=Spot();s.store(range(10));a=await page(b,s,'tablet',shelf=range(10),wait=4500);c=await page(b,s,'iphone',shelf=range(10),wait=4500)
        A="add({id:'alb000%dxxxxxxxxxxxxxx',name:'New %d',by:'x',img:'https://i.scdn.co/c3',uri:'spotify:track:t%d_0'})"
        await asyncio.gather(a.evaluate(A%(50,50,50)),c.evaluate(A%(51,51,51)));await a.wait_for_timeout(2500)
        for z in(a,c,a): await z.evaluate("window.shelfSync()");await z.wait_for_timeout(1800)
        n=[await z.evaluate('shelf.length') for z in(a,c)];ok('two devices adding at the same moment both keep their album',n==[12,12],n);await a.context.close();await c.context.close()
    async def hang():
        s=Spot();pg=await page(b,s,shelf=range(24));s.hang=True;await pg.wait_for_timeout(4000);s.hang=False;s.i=4;await pg.wait_for_timeout(16000);t=await pg.evaluate("$('now').children[0].textContent")
        ok('a stuck request does not freeze the player',t==s.cur()['name'],t+' / '+s.cur()['name']);await pg.context.close()
    async def rate():
        s=Spot();pg=await page(b,s,shelf=range(24));s.fault='429';await pg.wait_for_timeout(500);k=len(s.calls);await asyncio.sleep(4);n=len(s.calls)-k;s.fault=None;ok('backs off when Spotify says slow down',n<=2,'%d requests in 4.5 s'%n);await pg.context.close()
    async def podcast():
        s=Spot();s.songs=[{'id':'e1','uri':'spotify:episode:e1','type':'episode','name':'Episode one','duration_ms':1800000,'images':[{'url':img(4)}],'show':{'id':'sh','name':'Some show','publisher':'P','images':[{'url':img(4)}]}},s.track(3)];pg=await page(b,s,shelf=range(24),wait=4500)
        t=await pg.evaluate("$('now').textContent+'|'+$('art').src.slice(-3)+'|'+$('add').hidden");ok('podcast shows up',t.startswith('Episode oneSome show|/c4') and t.endswith('true') and not pg.errs,t+str(pg.errs[:2]));await pg.context.close()
    async def local():
        s=Spot();L=lambda n:{'id':None,'uri':'spotify:local:a:b:'+n+':200','is_local':True,'name':n,'duration_ms':200000,'artists':[{'name':'Me','id':None}],'album':{'id':None,'name':'','images':[],'artists':[]}}
        s.songs=[L('mine1'),L('mine2')];pg=await page(b,s,shelf=range(24),wait=4500);a=await pg.evaluate("$('now').children[0].textContent+'|'+!!document.querySelector('#guest .cover')?.naturalWidth");await pg.evaluate("$('next').click()");await pg.wait_for_timeout(3000);c=await pg.evaluate("$('now').children[0].textContent+'|'+!!document.querySelector('#guest .cover')?.naturalWidth+'|'+$('add').hidden")
        await pg.screenshot(path=OUT+'/local.png');ok('songs from your own files',a=='mine1|true' and c=='mine2|true|true',a+' '+c+str(pg.errs[:2]));await pg.context.close()
    async def long50():
        s=Spot(24,tracks=73);pg=await page(b,s,shelf=range(24));await pg.evaluate("s=>{flip()}",0);await pg.wait_for_timeout(1500);n=await pg.evaluate("document.querySelectorAll('.front-most .back .t').length");ok('albums with more than 50 songs show them all',n==73,n);await pg.context.close()
    async def failtracks():
        s=Spot();pg=await page(b,s,shelf=range(24),wait=4000);s.fault='offline';await pg.evaluate("window.touched=Date.now();go(5)");await pg.wait_for_timeout(1500);await pg.evaluate("flip()");await pg.wait_for_timeout(700);s.fault=None;await pg.wait_for_timeout(7000);await pg.evaluate("flip()");await pg.wait_for_timeout(500);await pg.evaluate("flip()");await pg.wait_for_timeout(1500);n=await pg.evaluate("document.querySelectorAll('.front-most .back .t').length")
        ok('track list loads after a Wi-Fi blip',n>0,'%d songs, message: %s'%(n,await pg.evaluate("$('msg').textContent")));await pg.context.close()
    async def msg():
        s=Spot();pg=await page(b,s,shelf=range(24));await pg.evaluate("add({id:'alb00050xxxxxxxxxxxxxx',name:'X',by:'x',img:'https://i.scdn.co/c3',uri:'spotify:track:t50_0'})");await pg.wait_for_timeout(9000);t=await pg.evaluate("$('msg').textContent");ok('messages clear themselves',t=='',repr(t));await pg.context.close()
    async def wakes():
        s=Spot();pg=await page(b,s,shelf=range(24),wait=300);await pg.evaluate("window.N=0;Object.defineProperty(navigator,'wakeLock',{configurable:true,value:{request:async()=>{N++;await new Promise(r=>setTimeout(r,900));throw Error('low battery')}}})");await pg.wait_for_timeout(5000);n=await pg.evaluate('N');ok('keep-screen-on is asked for calmly',n<=2,'%d requests in 5 s'%n);await pg.context.close()
    async def displaytap():
        s=Spot();pg=await page(b,s,'tablet',shelf=range(24),wait=3500);bx=await pg.evaluate("(()=>{const r=$('next').getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]})()");await pg.evaluate("document.querySelector('.top[title=\"Display mode\"]').click()");await pg.wait_for_timeout(1500);i=s.i;await pg.touchscreen.tap(*bx);await pg.wait_for_timeout(1500);ok('waking the display does not press the button underneath',s.i==i);await pg.context.close()
    async def pausefast():
        s=Spot();s.lat=.35;pg=await page(b,s,shelf=range(24),wait=3500);t=await pg.evaluate("(async()=>{const h=$('pp').innerHTML,t=performance.now();$('pp').click();while($('pp').innerHTML===h&&performance.now()-t<4000)await new Promise(r=>setTimeout(r,10));return Math.round(performance.now()-t)})()");await pg.wait_for_timeout(200);seen=set()
        for _ in range(14): seen.add(await pg.evaluate("$('pp').innerHTML.includes('M8 5l11')"));await pg.wait_for_timeout(200)
        ok('pause reacts at once',t<150 and seen=={True},'%d ms, flicker %s'%(t,len(seen)>1));await pg.context.close()
    async def tabkey():
        s=Spot();pg=await page(b,s,'desktop',shelf=range(24));off=[]
        for _ in range(45):
            await pg.keyboard.press('Tab');x=await pg.evaluate("(()=>{const e=document.activeElement,r=e.getBoundingClientRect();return e.closest('.sheet:not(.open)')?(e.textContent||e.id||e.tagName).slice(0,20):''})()")
            if x: off.append(x)
        ok('Tab key never lands on hidden panels',not off,off[:4]);await pg.context.close()
    async def glloss():
        s=Spot();pg=await page(b,s,shelf=range(24),wait=3500);await pg.evaluate("window.X=document.querySelector('#sky').getContext('webgl').getExtension('WEBGL_lose_context');X.loseContext()");await pg.wait_for_timeout(600);await pg.evaluate("try{X.restoreContext()}catch{}");await pg.wait_for_timeout(1500);k=await pg.evaluate("!!document.querySelector('#sky')&&!document.querySelector('#sky').getContext('webgl').isContextLost()");await pg.screenshot(path=OUT+'/gl.png');ok('moving background comes back if the phone drops it',k);await pg.context.close()
    async def wallbig():
        s=Spot(200);pg=await page(b,s,'tablet',shelf=range(200),store={'show':'wall'},wait=3500);await pg.evaluate("document.querySelector('.top[title=\"Display mode\"]').click()");await pg.wait_for_timeout(1500);n=await pg.evaluate("document.querySelectorAll('#wall img').length");ok('wall of records with a big shelf stays light',n<400,'%d pictures'%n);await pg.context.close()
    async def denied():
        s=Spot();pg=await page(b,s);await pg.evaluate("localStorage.removeItem('tok2')");await pg.goto('https://app.test/?error=access_denied');await pg.wait_for_timeout(800);t=await pg.evaluate("$('setup').textContent");ok('cancelled sign-in says what happened','cancel' in t.lower() or 'did not finish' in t.lower());await pg.context.close()
    async def nothing():
        s=Spot();s.fault='nothing';pg=await page(b,s,shelf=range(24),wait=3500)
        for i in('seek','next','prev','shuf','mic','art'): await pg.evaluate("i=>{const e=$(i);e.type==='range'?(e.value=1,e.dispatchEvent(new Event('change'))):e.click()}",i);await pg.wait_for_timeout(250)
        ok('every button is safe when nothing is playing',not pg.errs,pg.errs[:3]);await pg.context.close()
    for f in (refresh,refresh500,token401,big,offadd,twodev,hang,rate,podcast,local,long50,failtracks,msg,wakes,displaytap,pausefast,tabkey,glloss,wallbig,denied,nothing): await T(f.__name__,f)
    await b.close()
asyncio.run(main())
