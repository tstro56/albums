"""Every shelf style and album layout on every screen: is anything drawn over the album, cut off, or under the buttons?"""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from mock import *
import mock,io
from PIL import Image,ImageChops
mock.DEV['small']=dict(viewport={'width':320,'height':568},has_touch=True,is_mobile=True,user_agent=IP)
def ok(n,c,x=''): print('  ok  ' if c else '  BAD ',n,'' if c else x)
BOX="q=>{const e=typeof q==='string'?document.querySelector(q):q;if(!e)return null;const r=e.getBoundingClientRect();return [r.left,r.top,r.right,r.bottom].map(Math.round)}"
# every point of the open sleeve must belong to the sleeve itself
OVER="""()=>{const b=document.querySelector('.flip.on .back.lyr')?.offsetWidth?document.querySelector('.flip.on .back.lyr'):document.querySelector('.flip.on .back');if(!b)return ['nothing is open'];const r=b.getBoundingClientRect(),out=new Set;
for(let i=1;i<16;i++)for(let j=1;j<24;j++){const x=r.left+r.width*i/16,y=r.top+r.height*j/24;if(x<0||y<0||x>innerWidth||y>innerHeight)continue;const e=document.elementFromPoint(x,y);if(e&&!b.contains(e)&&!e.closest('#bar,#tb'))out.add((e.id||e.className||e.tagName)+' at '+i+','+j)}return [...out].slice(0,4)}"""
SHADOW="()=>{const r=document.querySelector('.rec:has(.flip.on)'),out=[];if(!r)return out;for(const p of ['::before','::after']){const c=getComputedStyle(r,p);if(c.content!=='none'&&c.content!=='normal'&&+c.opacity>.02&&c.display!=='none')out.push(p+' is drawn over the album')}return out}"
async def main():
  async with async_playwright() as p:
    b=await launch(p)
    for d in (sys.argv[1].split(',') if len(sys.argv)>1 else ('tablet','tabletup','iphone','iphoneside','small','desktop')):
      s=Spot(24);s.i=1;pg=await page(b,s,d,shelf=range(24),store={'dropped':True},wait=4500);J=pg.evaluate;W=pg.wait_for_timeout;print(d);vp=DEV[d]['viewport'];phone=d in('iphone','small')
      await J("()=>{window.touched=Date.now()+9e6;document.querySelector('#guest')&&document.querySelectorAll('#guest footer button')[1].click();go(4)}");await W(1300);ref=None
      ledges=await J("()=>[...document.querySelectorAll('#looks .opts')].find(g=>g.dataset.k==='Shelf')?[...[...document.querySelectorAll('#looks .opts')].find(g=>g.dataset.k==='Shelf').children].map(x=>x.dataset.v):[]")
      ok('shelf styles found',len(ledges)>=7,ledges)
      for l in ledges:
        await J("v=>[...document.querySelectorAll('#looks .opts')].find(g=>g.dataset.k==='Shelf').querySelector('[data-v='+v+']').click()",l);await W(1500);bad=[]
        f=await J(BOX,'.front-most .front');bar=await J(BOX,'#bar');tb=await J(BOX,'#tb')
        if bar[0]<0 or bar[2]>vp['width'] or bar[3]>vp['height'] or bar[1]<0: bad.append('player off screen %s'%bar)
        if tb and (tb[0]<0 or tb[2]>vp['width'] or tb[1]<0): bad.append('top buttons off screen %s'%tb)
        if not f or f[2]-f[0]<60 or f[0]<-20 or f[1]<-10 or f[3]>bar[1]+30 and d!='iphoneside': bad.append('front album badly placed %s, player %s'%(f,bar))
        await J("()=>flip()");await W(1200);k=await J(BOX,'.flip.on .back')
        bad+=await J(OVER);bad+=await J(SHADOW)
        if not k: bad.append('did not flip')
        else:
          if k[0]<-2 or k[2]>vp['width']+2 or k[1]<-2: bad.append('sleeve off screen %s'%k)
          if phone and tb and k[1]<tb[3]: bad.append('top buttons cover the sleeve: %s and %s'%(tb,k))
          if d!='iphoneside' and k[3]>bar[1]+34: bad.append('sleeve runs under the player: %s and %s'%(k,bar))
          a=[max(0,k[0]+4),max(0,k[1]+4),min(vp['width'],k[2]-4),min(vp['height'],k[3]-4)];im=Image.open(io.BytesIO(await pg.screenshot(clip=dict(x=a[0],y=a[1],width=a[2]-a[0],height=a[3]-a[1])))).convert('L')
          if l!='table':
            if ref is None: ref=im
            elif abs(ref.width-im.width)<6 and abs(ref.height-im.height)<14:
              w,h=min(ref.width,im.width),min(ref.height,im.height);n=ImageChops.difference(ref.crop((0,0,w,h)).resize((w//6,h//6),Image.BOX),im.crop((0,0,w,h)).resize((w//6,h//6),Image.BOX)).point(lambda v:255 if v>34 else 0);q=n.histogram()[255]/(n.width*n.height)
              if q>.02: bad.append('sleeve looks different from the other styles (%.1f%% of it)'%(q*100));im.save(OUT+f'/looks_{d}_{l}.png');ref.save(OUT+f'/looks_{d}_ref.png')
        await J("()=>flip()");await W(900)
        if await J("()=>!!document.querySelector('.flip.on')"): bad.append('did not flip back')
        ok('%s shelf, album front and back'%l,not bad,bad)
      for l in ('wood','float'):
        await J("v=>[...document.querySelectorAll('#looks .opts')].find(g=>g.dataset.k==='Shelf').querySelector('[data-v='+v+']').click()",l);await W(900)
        if d!='iphoneside':
          await J("()=>{window.touched=0;$('mic').click()}");await W(2600);x=await J(OVER)+await J(SHADOW);ok('lyrics on the %s shelf'%l,not x,x);await J("()=>{$('mic').click();window.touched=Date.now()+9e6}");await W(900)
        await J("()=>$('fold').click()");await W(1100);await J("()=>flip()");await W(1200);k=await J(BOX,'.flip.on .back');x=await J(OVER)+await J(SHADOW)
        if not k or k[0]<-2 or k[2]>vp['width']+2: x.append('sleeve off screen %s'%k)
        ok('small player on the %s shelf'%l,not x,x);await J("()=>{flip();$('fold').click()}");await W(1100)
      e=[x for x in pg.errs if 'vibrat' not in x];ok('no errors',not e,e[:3]);await pg.context.close()
    await b.close()
asyncio.run(main())
