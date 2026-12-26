import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from mock import *
import mock,io
from PIL import Image
class V(Spot):
    lock=False
    async def handle(s,r):
        if s.lock and urlparse(r.request.url).path=='/v1/me/player' and r.request.method=='GET':
            return await r.fulfill(json={'is_playing':True,'progress_ms':5000,'shuffle_state':False,'currently_playing_type':'track','device':{'id':'d1','name':'My phone','type':'Smartphone','is_active':True,'supports_volume':False,'volume_percent':100},'item':s.cur()},headers=H)
        return await super().handle(r)
async def main():
  async with async_playwright() as p:
    b=await launch(p);mock.DEV['small']=dict(viewport={'width':320,'height':568},has_touch=True,is_mobile=True,user_agent=IP);shots=[]
    for d in ('tablet','tabletup','iphone','iphoneside','small','desktop'):
      s=V(24);s.i=1;pg=await page(b,s,d,shelf=range(24),store={'dropped':True},wait=4500);J=pg.evaluate;W=pg.wait_for_timeout;print(d)
      def ok(n,c,x=''): print('  ok  ' if c else '  BAD ',n,'' if c else x)
      if d=='desktop': ok('PC unchanged',await J("!$('vb')&&$('vol').offsetWidth===70"));continue
      R=lambda q:J("q=>{const r=document.querySelector(q).getBoundingClientRect();return [r.left,r.top,r.right,r.bottom].map(Math.round)}",q)
      r=await R('#vb');ok('button big enough',r[2]-r[0]>=36 and r[3]-r[1]>=36,r)
      q=await J("[...document.querySelectorAll('#ctl button')].map(x=>{const r=x.getBoundingClientRect();return[r.left,r.right]}).filter(r=>r[1])");w=await J('innerWidth');ok('row fits, nothing overlaps',q[0][0]>=8 and q[-1][1]<=w-8 and all(q[i][1]<=q[i+1][0]+.5 for i in range(len(q)-1)),q)
      c=await pg.context.new_cdp_session(pg)
      async def drag(x,y,dy,n=12,ms=30):
        z=time.time()
        async def T(t,k,*pt): await c.send('Input.dispatchTouchEvent',{'type':t,'timestamp':z+k*ms/1e3,'touchPoints':[{'x':x,'y':yy,'id':1} for yy in pt]})
        await T('touchStart',0,y)
        for k in range(1,n+1): await T('touchMove',k,y+dy*k/n);await W(ms)
        await T('touchEnd',n+.3)
      O="$('vp').classList.contains('open')";X=(r[0]+r[2])/2;Y=(r[1]+r[3])/2;v0=s.vol
      await pg.touchscreen.tap(X,Y);await W(500);ok('tap opens it',await J(O));ok('opening changes nothing',s.vol==v0)
      t=await R('#vt');g=await R('#vp');ok('on screen, above the button',g[0]>=0 and g[1]>=0 and g[2]<=w and g[3]<=r[1],[g,r]);print('    slider',t[2]-t[0],'x',t[3]-t[1],'volume',v0)
      im=Image.open(io.BytesIO(await pg.screenshot())).convert('RGB');im.thumbnail((620,560));shots.append(im)
      H0=t[3]-t[1];tx=(t[0]+t[2])/2;n0=len([1 for x in s.calls if '/volume' in x[2]])
      tv=time.time();await drag(tx,(t[1]+t[3])/2,H0*.25);await W(500);n1=len([1 for x in s.calls if '/volume' in x[2]])-n0
      ok('drag down lowers it by that much',abs((v0-s.vol)-25)<=5,[v0,s.vol]);ok('few messages to Spotify',1<=n1<=3+(time.time()-tv)/.3,[n1,round(time.time()-tv,1)]);ok('stays open',await J(O))
      await pg.touchscreen.tap(tx,t[1]+H0*.4);await W(500);ok('tap on the slider goes there',abs(s.vol-60)<=2,s.vol)
      await W(4200);ok('closes by itself',not await J(O));ok('keeps the value',await J("+$('vol').value")==s.vol and await J("$('vt').getAttribute('aria-valuenow')")==str(s.vol))
      await drag(X,Y,-H0*.2);await W(500);ok('press and slide in one go',abs(s.vol-80)<=5 and await J(O),s.vol)
      g0=await J('target');await pg.touchscreen.tap(w/2 if d!='iphoneside' else 200,r[1]-(8 if d=='iphoneside' else 200)) ;await W(300);ok('tap elsewhere closes it',not await J(O))
      await drag(X,Y,-400);await W(500);ok('stops at 100',s.vol==100,s.vol);await drag(X,Y,300);await W(500);ok('stops at 0',s.vol==0,s.vol)
      await W(4000);s.lock=True;await W(3800);await pg.touchscreen.tap(X,Y);await W(400);ok('fixed-volume device is explained',not await J(O) and 'volume buttons' in await J("$('msg').textContent"),await J("$('msg').textContent"))
      im=Image.open(io.BytesIO(await pg.screenshot())).convert('RGB');im.thumbnail((620,560));
      if d in('iphone',):shots.append(im)
      e=[x for x in pg.errs if 'vibr' not in x];ok('no errors',not e,e[:3]);await pg.context.close()
    x=y=h=0;pos=[]
    for i in shots:
      if x+i.width>1900:x=0;y+=h+8;h=0
      pos.append((x,y));x+=i.width+8;h=max(h,i.height)
    o=Image.new('RGB',(1900,y+h),'white')
    for i,q in zip(shots,pos):o.paste(i,q)
    o.save(OUT+'/vol.png');await b.close()
asyncio.run(main())
