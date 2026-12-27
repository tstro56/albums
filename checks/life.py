"""Podcasts, music that is not on the shelf, lost connection, updates, undo, tips, the roll-out button, a device that fell asleep"""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from mock import *
import mock
mock.DEV['laptop']=dict(viewport={'width':1272,'height':692})
mock.DEV['small']=dict(viewport={'width':320,'height':568},has_touch=True,is_mobile=True,user_agent=IP)
class Life(Spot):
    pod=False;down=False;dead=False;ms=100000;seeks=None;plays=None
    async def handle(s,r):
        u=urlparse(r.request.url);p=u.path;m=r.request.method;s.seeks=s.seeks if s.seeks is not None else [];s.plays=s.plays if s.plays is not None else []
        if s.down: return await r.abort()
        if p.endswith('/player/seek') and m=='PUT': s.ms=int(re.search(r'position_ms=(\d+)',u.query)[1]);s.seeks.append(s.ms)
        if p.endswith('/player/play') and m=='PUT':
            s.plays.append(u.query)
            if s.dead and 'd1' in u.query: return await r.fulfill(status=404,json={'error':{'message':'Device not found'}},headers=H)
        if p.endswith('/player/devices') and s.dead: return await r.fulfill(json={'devices':[{'id':'d1','name':'My phone','type':'Smartphone','is_active':False,'supports_volume':True,'volume_percent':50},{'id':'d3','name':'PC','type':'Computer','is_active':False,'supports_volume':True,'volume_percent':50}]},headers=H)
        if s.pod and p=='/v1/me/player' and m=='GET':
            im=[{'url':s.album(3)['images'][0]['url'],'width':640,'height':640}]
            return await r.fulfill(json={'is_playing':True,'progress_ms':s.ms,'shuffle_state':False,'currently_playing_type':'episode','context':{'uri':'spotify:show:abc','type':'show'},'device':{'id':'d1','name':'My iPhone','type':'Smartphone','is_active':True,'supports_volume':False,'volume_percent':100},'item':{'id':'ep1','type':'episode','uri':'spotify:episode:ep1','name':'What Does Everyone Know About the NBA, 90s TV, and Presidents?','duration_ms':985000,'images':im,'show':{'id':'abc','name':'Morning Somewhere','images':im,'uri':'spotify:show:abc'}}},headers=H)
        return await super().handle(r)
async def main():
  async with async_playwright() as p:
    b=await launch(p)
    for d in (sys.argv[1].split(',') if len(sys.argv)>1 else ('iphone','tablet','iphoneside','small','desktop')):
      print(d)
      def ok(n,c,x=''): print('  ok  ' if c else '  BAD ',n,'' if c else x)
      R="q=>{const e=document.querySelector(q);if(!e||!e.getClientRects().length)return null;const r=e.getBoundingClientRect();return [r.left,r.top,r.right,r.bottom].map(Math.round)}"
      def errs(pg): return [x for x in pg.errs if 'vibrat' not in x and 'Failed to fetch' not in x]
      # podcast, shelf in view
      s=Life(24);s.pod=True;pg=await page(b,s,d,shelf=range(24),store={'dropped':True},wait=5500);J=pg.evaluate;W=pg.wait_for_timeout;vw=DEV[d]['viewport']['width']
      t=await J("()=>['prev','next'].map(i=>$(i).title+'|'+$(i).textContent)");ok('podcast buttons',t==['Back 15 seconds|15','Ahead 30 seconds|30'],t)
      ok('no shuffle, lyrics or dead volume',await J("()=>['shuf','mic'].every(i=>!$(i).getClientRects().length)&&(!$('vb')||!$('vb').getClientRects().length)"))
      await J("()=>$('next').click()");await W(700);ok('ahead 30 seconds',s.seeks and 128000<=s.seeks[-1]<=138000,s.seeks);a=s.ms;await J("()=>$('prev').click()");await W(300);await J("()=>$('prev').click()");await W(700);ok('back 15 seconds, twice',-32000<=s.ms-a<=-24000,[a,s.ms]);ok('did not skip the episode',not any(c[2].endswith('/next') or c[2].endswith('/previous') for c in s.calls))
      sides=await J("()=>{const g=$('guest').getBoundingClientRect();return [...$('recs').children].filter(r=>!r.hidden&&+getComputedStyle($('recs')).opacity>.9).map(r=>r.querySelector('.front').getBoundingClientRect()).filter(r=>r.right>4&&r.left<innerWidth-4).map(r=>r.left+r.width/2<g.left+g.width/2?'left':'right')}")
      ok('albums on both sides of it','left' in sides and 'right' in sides,[sides,await J("()=>[document.body.className,guestGap,guestAt,target,pos,document.body.dataset.ledge]")]);await pg.screenshot(path=OUT+f'/life_{d}_pod.png')
      over=await J("()=>{const g=$('guest'),c=g.querySelector('.cover').getBoundingClientRect(),out=new Set;for(let i=1;i<8;i++)for(let j=1;j<8;j++){const e=document.elementFromPoint(c.left+c.width*i/8,c.top+c.height*j/8);if(e&&!g.contains(e)&&!e.closest('#bar,#tb,#rs'))out.add(e.id||e.className)}return [...out]}");ok('nothing covers it',not over,over)
      g=await J(R,'#guest .cover');ft=[await J("i=>{const r=document.querySelectorAll('#guest footer button')[i].getBoundingClientRect();return r.width?[r.left,r.top,r.right,r.bottom].map(Math.round):null}",i) for i in (1,2)];rb=await J(R,'#rb');ti=await J(R,'#title');hit=lambda a,b:a and b and a[0]<b[2] and b[0]<a[2] and a[1]<b[3] and b[1]<a[3]
      ok('its buttons are not behind the radio button',not any(hit(x,rb) for x in ft),[ft,rb]);ok('a long title does not touch the cover',not hit(ti,g),[ti,g])
      if ENGINE=='chromium' and d not in('desktop','laptop'):
        c=await pg.context.new_cdp_session(pg);X=(g[0]+g[2])/2;Y=(g[1]+g[3])/2
        async def T(k,*q): await c.send('Input.dispatchTouchEvent',{'type':k,'touchPoints':[{'x':x,'y':y,'id':1} for x,y in q]})
        await T('touchStart',(X,Y));
        for k in range(1,9): await T('touchMove',(X-k*vw*.05,Y));await W(16)
        mid=await J(R,'#guest .cover');ok('follows the finger',mid and g[0]-mid[0]>vw*.2,[g,mid]);await T('touchEnd')
      else: await J("()=>go(target+1)")
      await W(1800);ok('pushing it aside shows the next album',not await J("()=>!!$('guest')") and await J('()=>target')==1,await J('()=>[!!$("guest"),target]'))
      f=await J(R,'.front-most .front');ok('that album is in the middle',f and (abs((f[0]+f[2])/2-vw/2)<14 or d=='iphoneside'),f);await W(4000);ok('it stays away',not await J("()=>!!$('guest')"))
      # lost connection
      n0=await J("()=>songAt()");s.down=True;await W(10500);a=await J("()=>[document.body.classList.contains('lost'),songAt()]");await W(1500);z=await J("()=>songAt()");ok('says it lost the connection and stops the clock',a[0] and a[1]==z,[a,z])
      await pg.screenshot(path=OUT+f'/life_{d}_lost.png');s.down=False;await W(4500);ok('comes back by itself',not await J("()=>document.body.classList.contains('lost')"))
      # a song again: everything returns
      s.pod=False;await W(4500);ok('music buttons return',await J("()=>$('next').title")=='Next' and await J("()=>$('shuf').getClientRects().length>0"),await J("()=>$('next').title"));e=errs(pg);ok('no errors',not e,e[:3]);await pg.context.close()
      # roll-out button, menu, undo, tips, updates
      s=Life(24);s.i=1;pg=await page(b,s,d,shelf=range(24),store={'dropped':True,'tips':{}},wait=4500);J=pg.evaluate;W=pg.wait_for_timeout
      vis="()=>[...document.querySelectorAll('#tb button')].filter(x=>{const r=x.getBoundingClientRect(),e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return e&&x.contains(e)}).map(x=>x.title||x.id)"
      ok('one button at first',await J(vis)==['Settings'],await J(vis));cap=await J(R,'#cap');tb=await J(R,'#tb');await pg.screenshot(path=OUT+f'/life_{d}_closed.png')
      await pg.mouse.click((tb[0]+tb[2])/2,(tb[1]+tb[3])/2);await W(600);v=await J(vis);ok('rolls out the rest',len(v)>=5 and v[-1]=='Close',v);q=await J(R,'#tb');ok('all on screen',q[0]>=0 and q[2]<=vw,q);await pg.screenshot(path=OUT+f'/life_{d}_open.png')
      await J("()=>$('more').click()");await W(400);m=await J("()=>[...document.querySelectorAll('.mg button,.mg a')].filter(x=>x.getClientRects().length).map(x=>x.textContent+(x.querySelector('svg')?'':' NO PICTURE'))");ok('menu order and pictures',m[-1]=='Switch to classic design' and m[-2]=='Open Spotify' and not any('NO PIC' in x for x in m),m);await pg.screenshot(path=OUT+f'/life_{d}_menu.png')
      await J("()=>gear.click()");await W(600);ok('one tap puts it all away',await J(vis)==['Settings'] and await J("()=>document.querySelector('header').hidden"),await J(vis))
      await J("()=>{window.touched=Date.now()+9e6;$('gear').click()}");await W(500);await J("()=>document.querySelector('.top[title=\"All records\"]').click()");await W(700)
      ids="()=>shelf.map(a=>a.id).join()";o=await J(ids);bx=await J("()=>[0,2].map(i=>{const r=document.querySelectorAll('#grid .g .al')[i].getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/3]})")
      await pg.mouse.move(*bx[0]);await pg.mouse.down();await pg.mouse.move(bx[0][0]+12,bx[0][1]+4);await W(100);await pg.mouse.move(bx[1][0],bx[1][1],steps=8);await W(500);await pg.mouse.move(bx[1][0]+4,bx[1][1],steps=2);await W(100);await pg.mouse.up();await W(700)
      n=await J(ids);r=await J(R,'#undo');H_=DEV[d]['viewport']['height'];ok('moving an album offers undo',n!=o and r and r[1]>=0 and r[3]<=H_ and 'Moved' in await J("()=>$('undo').textContent"),[n==o,r]);await pg.screenshot(path=OUT+f'/life_{d}_undo.png')
      ok('undo can be pressed',await J("()=>{const u=document.querySelector('#undo button'),r=u.getBoundingClientRect();return document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)===u}"));await J("()=>document.querySelector('#undo button').click()");await W(500)
      ok('undo puts it back',await J(ids)==o and await J("()=>[...document.querySelectorAll('#grid .g .al')].map(x=>x.dataset.id).join()")==o);await J("()=>$('grid').close()");await W(400);ok('undo note is back in place',await J("()=>$('undo').parentElement===$('app')"))
      if d not in('desktop','laptop'):
        await J("()=>flip()")
        try: await pg.wait_for_function("()=>!!document.querySelector('#tip')",timeout=20000);await W(500)
        except Exception: pass
        t=await J("()=>$('tip')?.textContent");tr=await J(R,'#tip');ok('tip shows, on screen',t and 'Swipe sideways' in t and tr[0]>=0 and tr[2]<=vw and tr[1]>=0,[t,tr]);await pg.screenshot(path=OUT+f'/life_{d}_tip.png');await W(6000);ok('tip leaves',not await J("()=>!!$('tip')"));await J("()=>flip()");await W(900);await J("()=>flip()");await W(6000);ok('and never returns',not await J("()=>!!$('tip')"));await J("()=>flip()");await W(700)
      # updates: only when idle, then back to the same album
      await J("()=>go(7)");await W(1200);real=open(ROOT+'/index.html').read()
      async def newpage(r): await r.fulfill(body=real.replace('</body>','<script>window.NEW=1</script></body>') if '</body>' in real else real+'<script>window.NEW=1</script>',content_type='text/html')
      await pg.route(re.compile(r'https://app\.test/(\?u=.*)?$'),newpage)
      await J("()=>checkNew()");await W(1500);ok('no reload while in use',not await J("()=>window.NEW"))
      await J("()=>{const n=Date.now;Date.now=()=>n()+2e5;checkNew()}");await W(6000);ok('updates when idle, same album in front',await J("()=>window.NEW===1") and await J("()=>target")==7,await J("()=>[window.NEW,target]"));k=len(errs(pg));ok('no errors',not k,errs(pg)[:3]);await pg.context.close()
      # the device is listed but no longer answers
      s=Life(24);s.playing=False;s.dead=True;pg=await page(b,s,d,shelf=range(24),store={'dropped':True,'here':'d1','manyshelves':True},wait=4500);J=pg.evaluate;W=pg.wait_for_timeout
      await J("()=>{play(shelf[3])}");await W(1500);x=await J("()=>[document.querySelector('.sheet.open')?.id,document.querySelector('#where p').textContent,$('msg').textContent]");ok('a sleeping device opens the list, not an error',x[0]=='where' and 'went to sleep' in x[1] and not x[2],x)
      await J("()=>[...document.querySelectorAll('.dvs button')].at(-1).click()");await W(1200);ok('then plays on the one picked',s.plays and 'd3' in s.plays[-1],s.plays)
      await J("()=>say('Spotify is asleep on all your devices. Open the Spotify app, then try again.')");await W(200);mr=await J(R,'#msg');lows=[await J(R,q) for q in('#tb','#title','#pill')];ok('messages do not cover the title or buttons',all(not l or l[3]<=mr[1]+1 or l[0]>=mr[2] or l[2]<=mr[0] for l in lows) and mr[0]>=0 and mr[2]<=vw,[mr,lows]);await pg.context.close()
      s=Life(24);pg=await page(b,s,d,shelf=[],store={'dropped':True},wait=5000);ok('empty shelf note is not half hidden',await pg.evaluate("()=>!$('guest')||getComputedStyle($('empty')).visibility==='hidden'"));await pg.context.close()
    await b.close()
asyncio.run(main())
