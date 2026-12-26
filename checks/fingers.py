import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from mock import *
def ok(n,g,x=''): print('  ok  ' if g else '  BAD ',n,'' if g else x)
async def main():
  async with async_playwright() as p:
    b=await launch(p)
    for d in ('tablet','iphone','iphoneside'):
      print(d);s=Spot(24);s.store(range(24));sh={'on':True,'now':'','list':['Chill'],'stash':{'Chill':{'shelf':[{'id':s.album(k)['id'],'name':'N','by':'b','img':img(k),'uri':'spotify:track:t%d_0'%k} for k in (3,4,5)],'base':[]}}}
      pg=await page(b,s,d,shelf=range(24),store={'dropped':True,'shelves':sh},wait=5000);J=pg.evaluate;W=pg.wait_for_timeout;c=await pg.context.new_cdp_session(pg);vp=DEV[d]['viewport'];X,Y=vp['width']*(.25 if d=='iphoneside' else .5),vp['height']*.4
      clk=[0]
      async def T(t,*pt):
        a={'type':t,'touchPoints':[{'x':x,'y':y,'id':1} for x,y in pt]}
        if clk[0]: a['timestamp']=clk[0]
        await c.send('Input.dispatchTouchEvent',a)
      async def drag(x,y,dx,dy,n=8,ms=16,hold=0,mid=None,up=True):
        z=time.time();clk[0]=z;await T('touchStart',(x,y));await W(hold)
        for k in range(1,n+1): clk[0]=z+hold/1e3+k*ms/1e3;await T('touchMove',(x+dx*k/n,y+dy*k/n));await W(ms)
        r=await J(mid) if mid else None
        clk[0]+=.004
        if up: await T('touchEnd')
        clk[0]=0;return r
      await J("window.touched=Date.now()+9e6;document.querySelector('#guest')&&document.querySelectorAll('#guest footer button')[1].click();go(4)");await W(1200)
      ty="(()=>{const m=new DOMMatrix(getComputedStyle($('recs')).transform);return Math.round(m.f)})()";nm="$('pill').textContent.trim()"
      m=await drag(X,Y,0,-40,mid=ty,ms=30);ok('records sit under the finger',-42<=m<=-20,m);await W(700);ok('small slow pull springs back',await J(nm)=='Main shelf' and await J(ty)==0,[await J(nm),await J(ty)])
      await drag(X,Y,0,-60,n=5,ms=8);await W(1600);ok('quick flick up changes shelf',await J(nm)=='Chill' and await J(ty)==0 and await J("+getComputedStyle($('recs')).opacity")==1,await J(nm))
      await drag(X,Y,4,vp['height']*.3,ms=30);await W(1600);ok('long pull down changes back',await J(nm)=='Main shelf',await J(nm))
      t0=await J('target');await drag(X,Y,-120,-30,ms=14);await W(1500);ok('sideways swipe still flips albums',await J('target')>t0 and await J(nm)=='Main shelf' and await J(ty)==0,[t0,await J('target')]);ok('nothing flipped over',not await J("!!document.querySelector('.flip.on')"))
      t0=await J('target');await drag(X,Y,-90,0,n=1,ms=5);await W(1400);ok('fast flick seen in one update still flips an album',await J('target')>t0,[t0,await J('target')])
      t0=await J('target');await drag(X,Y,-70,2,n=6,ms=10);await W(20);await drag(X,Y,-70,2,n=6,ms=10);await W(1500);ok('catching it mid-glide works',await J('target')>t0+1,[t0,await J('target')])
      # panels
      down=d=='iphone';op="document.querySelector('#shelves').classList.contains('open')";R="(()=>{const r=document.querySelector('#shelves').getBoundingClientRect();return [r.left,r.top,r.width,r.height].map(Math.round)})()"
      await J("[...document.querySelectorAll('header button')].find(b=>b.textContent=='Shelves').click()");await W(700);r=await J(R);hx,hy=(r[0]+90,r[1]+30)
      m=await drag(hx,hy,0 if down else 70,70 if down else 0,ms=35,mid=R);mv=(m[1]-r[1]) if down else m[0]-r[0];ok('panel sits under the finger',42<=mv<=72,mv);await W(500);ok('let go early: it comes back',await J(op) and await J(R)==r,[await J(op),await J(R),r])
      sel=await J("shelves.now()");await drag(hx if down else r[0]+60,hy if down else r[1]+170,0 if down else 90,90 if down else 0,n=5,ms=8);await W(700);ok('flick pushes it away',not await J(op) and await J("document.querySelector('#shelves').style.cssText")=='',await J("document.querySelector('#shelves').style.cssText"));ok('no button pressed by the push',await J("shelves.now()")==sel)
      await J("[...document.querySelectorAll('header button')].find(b=>b.textContent=='Shelves').click()");await W(700);ok('opens again in place',await J(R)==r)
      if not down:
        await drag(r[0]+60,r[1]+170,0,-60,ms=20);await W(300);ok('up and down does not close it',await J(op))
      await J("shelfUI.open(null)")
      # rearrange
      await W(600);await J("document.querySelector('.top[title=\"All records\"]').click()");await W(500);q="(i=>{const r=document.querySelectorAll('#grid .g .al')[i].getBoundingClientRect();return [r.left+r.width/2,r.top+30]})"
      a=await J(q+'(0)');e=await J(q+'(2)' if d!='iphone' else q+'(1)');old=await J('shelf.slice(0,3).map(a=>a.id)')
      await T('touchStart',tuple(a));await W(420)
      for k in range(1,9): await T('touchMove',(a[0]+(e[0]-a[0])*k/8,a[1]+(e[1]-a[1])*k/8));await W(30)
      await W(250);await T('touchEnd');await W(100);mid=await J("document.querySelectorAll('.held').length");await W(500);new=await J('shelf.slice(0,3).map(a=>a.id)')
      ok('rearranged, and settled into place',new!=old and sorted(new)==sorted(old) and mid==1 and await J("document.querySelectorAll('.held,.gone').length")==0,[old,new,mid])
      a=await J(q+'(0)');await T('touchStart',tuple(a));await W(420);await T('touchMove',(a[0],vp['height']-30));st=await J("$('grid').scrollTop");await W(900);en=await J("$('grid').scrollTop");await T('touchEnd');ok('list keeps moving while held at the edge',en>st+80 or en>=await J("$('grid').scrollHeight-$('grid').clientHeight")-1,[st,en]);await W(500);await J("$('grid').close()")
      print('    toolbar color',await J("document.querySelector('meta[name=theme-color]').content"),[x for x in pg.errs if 'vibr' not in x][:3]);await pg.context.close()
    await b.close()
asyncio.run(main())
