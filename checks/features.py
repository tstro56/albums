import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from mock import *
from PIL import Image
def ok(n,g,x=''): print('  ok  ' if g else '  BAD ',n,'' if g and not x else x)
R="(e=>{e=document.querySelector(e);if(!e)return null;const r=e.getBoundingClientRect();return [r.left,r.top,r.right,r.bottom].map(Math.round)})"
OFF="document.querySelector('#guest')&&document.querySelectorAll('#guest footer button')[1].click();window.touched=Date.now()+6e5;"
async def main():
  async with async_playwright() as p:
    b=await launch(p)
    async def shot(pg,n): await pg.screenshot(path=OUT+f'/n_{n}.png')
    for dev in ('desktop','tablet','tabletup','iphone','iphoneside'):
      print(dev);s=Spot(24);s.store(range(24));s.songs=[s.track(5,k) for k in range(12)]+[s.track(9,1)];s.i=7;pg=await page(b,s,dev,shelf=range(24),store={'dropped':True},wait=5000);J=pg.evaluate;W=pg.wait_for_timeout
      await J("window.touched=Date.now()+6e5;go(5)");await W(1200);await J("flip()");await W(1800)
      m="[...document.querySelectorAll('.front-most .back .t.now')].map(x=>x.children[1].textContent+'|'+x.className)";x=await J(m)
      vis=await J("(()=>{const t=document.querySelector('.front-most .back .t.now')?.getBoundingClientRect(),b=document.querySelector('.front-most .back').getBoundingClientRect();return t&&t.top>=b.top-2&&t.bottom<=b.bottom+4})()")
      ok('playing song marked and in view',len(x)==1 and x[0].startswith('Sample song 507') and vis,str(x)+str(vis));await shot(pg,dev+'_mark')
      await J("$('pp').click()");await W(900);ok('mark rests on pause','resting' in (await J(m))[0]);await J("$('pp').click()")
      s.i=8;await W(4200);x=await J(m);ok('mark follows the next song',len(x)==1 and '508' in x[0],x)
      s.i=12;await W(4200);ok('no mark when another album plays',await J(m)==[]);s.i=7
      await W(3500);await J("[...document.querySelectorAll('.front-most .acts button,.front-most .extra button')].find(x=>x.textContent=='Remove').click()");await W(700);n=await J('shelf.length');await shot(pg,dev+'_undo')
      u=await J(R+"('#undo')");bb=await J(R+"('#bar')");ok('undo appears above the player',n==23 and u[3]<=bb[1]+2 and u[0]>=0 and u[2]<=DEV[dev]['viewport']['width'],[n,u,bb])
      await W(2500);await J("document.querySelector('#undo button').click()");await W(2800);l=await J("shelf.map(a=>a.id)");srv=[t['album']['id'] for t in next(iter(s.lists.values()))['items']]
      ok('undo puts it back in the same place, also in Spotify',l==[s.album(i)['id'] for i in range(24)] and srv==l and await J('target')==5,[len(l),srv==l,await J('target')])
      k=len([c for c in s.calls if '/search' in c[2]]);await J("$('dlg').showModal()")
      await pg.focus('#q');await pg.keyboard.type('nirvana',delay=60);await W(1100);c=len([c for c in s.calls if '/search' in c[2]])-k;ok('search as you type',c==1 and await J("$('results').children.length")==6,c)
      await J("$('q').value='';$('q').dispatchEvent(new Event('input'))");await W(200);ok('clears',await J("$('results').children.length")==0);await J("$('dlg').close()")
      await J("$('qb').click()") if await J("$('qb').offsetWidth>0") else None;await W(900);await J("(q=>{q.value='abc';q.dispatchEvent(new Event('input'))})(document.querySelector('#qf input'))");await W(900);ok('song search as you type',await J("document.querySelectorAll('#queue .sg button').length")==6)
      sh=await J(R+"('.sheet.open')");bb=await J(R+"('#bar')");clear=bb[2]<=sh[0] or sh[3]<=bb[1]-10
      if dev in('desktop','tablet','tabletup'): ok('panel leaves the player free',clear and bb[0]>=0,[sh,bb])
      await shot(pg,dev+'_panel');await J("shelfUI.open(null)");await W(700)
      await J("$('more').click()");await W(300);ok('old device list gone',not await J("$('dev').offsetWidth||$('ref').offsetWidth"));await J("$('more').click()")
      await J(OFF);print('     player',bb[2]-bb[0],'x',bb[3]-bb[1])
      if pg.errs: print('ERR',[e for e in pg.errs if 'vibrate' not in e][:3])
      await pg.context.close()
    s=Spot(24);pg=await page(b,s,'desktop',shelf=range(24),store={'dropped':True},wait=5000);J=pg.evaluate;W=pg.wait_for_timeout;K=pg.keyboard.press
    print('keys');await J("window.touched=Date.now()+6e5;go(3)");await W(900)
    await K('Space');await W(400);ok('space pauses',not s.playing);await K('Space');await W(700);ok('space plays',s.playing)
    i=s.i;await pg.click('#next');await W(900);await K('Space');await W(600);ok('space after clicking Next pauses, not skips',s.i==i+1 and not s.playing,[s.i-i,s.playing]);await K('Space');await W(500)
    await J("window.touched=Date.now();go(3)");await W(900);await K('ArrowRight');await W(900);ok('arrow moves one',await J('target')==4,await J('target'))
    await pg.click('#stage',position={'x':720,'y':300});await W(900);t=await J('target');await K('ArrowRight');await W(700);ok('arrow moves one on the shelf too',await J('target')==t+1,[t,await J('target')])
    i=s.i;await K('Shift+ArrowRight');await W(900);ok('shift arrow skips',s.i==i+1);v=s.vol;await K('ArrowUp');await W(400);ok('volume',s.vol==v+5,s.vol)
    await K('Slash');await W(500);ok('slash opens search',await J("$('dlg').open&&document.activeElement.id=='q'"));await pg.keyboard.type('a b l q',delay=20);ok('letters type normally',await J("$('q').value")=='a b l q',await J("$('q').value"));await K('Escape');await W(300)
    await K('Shift+Slash');await W(800);ok('? shows the list',await J("$('keys').classList.contains('open')"));await shot(pg,'keys');await K('Escape');await K('q');await W(700);ok('q opens up next',await J("$('queue').classList.contains('open')"))
    await pg.focus('#queue input');await pg.keyboard.type('d l');ok('typing in a panel is safe',await J("document.querySelector('#queue input').value")=='d l');await K('Escape');await J('document.activeElement.blur()')
    await K('d');await W(700);ok('d opens display',await J("document.body.classList.contains('listen')"));await K('Escape');await W(500);await K('Tab');await W(100);print('     ',[e for e in pg.errs if 'vibrate' not in e][:3]);await pg.context.close()
    print('no lyrics, sideways');s=Spot(24);s.nolyrics=1;pg=await page(b,s,'iphoneside',shelf=range(24),store={'dropped':True},wait=7000);J=pg.evaluate;W=pg.wait_for_timeout
    q="[...document.querySelectorAll('#side .un b')].map(x=>x.textContent)";x=await J(q);ok('shows the next songs',x[:2]==[s.cur(1)['name'],s.cur(2)['name']],x);await shot(pg,'next1');await J("$('fold').click()");await W(900);await shot(pg,'next2')
    s.i+=1;await W(5500);x=await J(q);ok('moves along',x[:1]==[s.cur(1)['name']],x[:2]);await J("$('nextOn').click()");await W(400);ok('switch turns it off',await J(q)==[] and 'No lyrics' in await J("$('side').textContent"));await pg.reload();await W(6000);ok('stays off after reload',await J(q)==[] and not await J("$('nextOn').checked"))
    await J("document.querySelector('.top[title=\"Change the look\"]').click();document.querySelector('#looks').scrollTop=9999");await W(800);await shot(pg,'nextsw');print('     ',[e for e in pg.errs if 'vibrate' not in e][:3]);await pg.context.close()
    await b.close()
asyncio.run(main())
