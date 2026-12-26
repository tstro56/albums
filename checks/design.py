import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from mock import *
async def main():
  async with async_playwright() as p:
    b=await launch(p)
    for d in (sys.argv[1].split(',') if len(sys.argv)>1 else ('tablet','iphone','iphoneside','desktop')):
      s=Spot(24);s.i=1;pg=await page(b,s,d,shelf=range(24),store={'dropped':True},wait=4500);J=pg.evaluate;W=pg.wait_for_timeout;print(d)
      def ok(n,c,x=''): print('  ok  ' if c else '  BAD ',n,'' if c else x)
      M=lambda t:J("t=>[...document.querySelectorAll('.mg button')].find(x=>x.textContent===t).click()",t)
      ok('no dice in the player',await J("!$('rnd').getClientRects().length"))
      t0=await J('target');await M('Surprise me');await W(2500);ok('Surprise me works from the menu',await J('target')!=t0 or any('/play' in c[2] for c in s.calls))
      # switches
      await J("window.touched=Date.now()+9e6;go(6)");await W(1200)
      H="[getComputedStyle($('plank')).height,getComputedStyle($('cap'),'::before').content,$('recs').children[9].style.transform]"
      a=await J(H)
      for k in('thick','depth','shade'): await J("k=>$('o_'+k).click()",k)
      await W(500);z=await J(H);ok('switches change the look',a[0]!=z[0] and a[1]!=z[1] and a[2]!=z[2],[a,z])
      S0=await J('recSize()');await J("$('fold').click()");await W(900);S1=await J('recSize()');await J("$('o_grow').click()");await W(900);S2=await J('recSize()');await J("$('fold').click()");await W(700)
      if d!='iphoneside': ok('small player makes the album bigger, switch turns it off',S1>S0*1.1 and abs(S2-S0)<S0*.05,[S0,S1,S2])
      await pg.reload();await W(5000);ok('choices are remembered',await J("['thick','depth','shade','grow'].every(k=>!$('o_'+k).checked&&!document.body.classList.contains('o-'+k))"))
      for k in('thick','depth','shade','grow'): await J("k=>$('o_'+k).click()",k)
      ok('every look setting is in a tab',await J("[...$('looks').querySelectorAll('.tab')].map(t=>t.children.length)")and await J("!!$('looks').querySelector('.tab #sameLook')&&[...document.querySelectorAll('#looks select')].length>=2"))
      # sleeve
      await J("window.touched=Date.now()+9e6;go(5)");await W(1200);await J("flip()");await W(1200)
      F="[...document.querySelectorAll('.flip.on .back:not(.lyr):not(.notes) .acts button,.flip.on .extra button')].filter(x=>x.getClientRects().length).length"
      n=await J(F);await J("document.querySelector('.flip.on .mo').click()");await W(200);ok('4 buttons, 7 when opened',n==4 and await J(F)==7,[n,await J(F)])
      r=await J("(()=>{const b=document.querySelector('.flip.on .back').getBoundingClientRect();return [...document.querySelectorAll('.flip.on .acts button,.flip.on .extra button')].every(x=>{const r=x.getBoundingClientRect();return r.left>=b.left&&r.right<=b.right+1})})()");ok('all inside the sleeve',r)
      f0=await J("document.querySelector('.flip.on .back').style.getPropertyValue('--face')");E=lambda t:J("t=>[...document.querySelectorAll('.flip.on .extra button')].find(x=>x.textContent===t).click()",t)
      await E('Lettering');ok('lettering changes',await J("document.querySelector('.flip.on .back').style.getPropertyValue('--face')")!=f0)
      await E('Liner notes');await W(900);ok('liner notes open',await J("!!document.querySelector('.noting')"));await J("document.querySelector('.noting .notes .foot button').click()");await W(900)
      if not await J("!!document.querySelector('.flip.on')"): await J("flip()");await W(1000)
      if not await J("!!document.querySelector('.extra.open')"): await J("document.querySelector('.flip.on .mo').click()")
      k=await J("shelf.length");await E('Remove');await W(600);k2=await J("shelf.length");await J("document.querySelector('#undo button').click()");await W(700);ok('remove and undo',k2==k-1 and await J("shelf.length")==k)
      await J("flip()");await W(1100);await J("document.querySelector('.flip.on .fb').click()");await W(900);ok('Flip back',not await J("!!document.querySelector('.flip.on')"))
      # add
      await M('Search and add') if d!='x' else None;await W(500);await pg.keyboard.type('sample');await W(1400);c=await J("document.querySelectorAll('#results .al').length");await J("document.querySelector('#results button').click()");await W(300)
      v=await J("(()=>{const m=$('msg').getBoundingClientRect(),e=document.elementFromPoint(m.left+m.width/2,m.top+m.height/2);return [$('msg').textContent,e===$('msg')]})()");ok('type, results, added message on top',c>3 and 'Added' in v[0] and v[1],[c,v])
      ok('album is on the shelf',await J("shelf.length")==k+1);await J("$('close').click()");await W(300);ok('message back in place',await J("$('msg').parentElement===$('app')"))
      # lyrics
      if d!='iphoneside':
        await J("window.touched=0;$('mic').click()");await W(3500);ok('current line fits',await J("(()=>{const p=document.querySelector('.back.lyr p.on'),b=p?.closest('.lyr').getBoundingClientRect(),r=p?.getBoundingClientRect();return !!p&&r.left>=b.left&&r.right<=b.right&&r.top>b.top+30&&r.bottom<b.bottom-40})()"));await J("$('mic').click()");await W(600)
      await J("document.querySelector('.top[title=\"All records\"]').click()");await W(400);ok('top buttons work',await J("$('grid').open"));await J("$('grid').close()")
      e=[x for x in pg.errs if 'vibr' not in x];ok('no errors',not e,e[:3]);await pg.context.close()
    await b.close()
asyncio.run(main())
