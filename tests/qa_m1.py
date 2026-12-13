
import asyncio, json, os, sys, re
from playwright.async_api import async_playwright
BASE=os.environ.get('RTP_BASE','http://127.0.0.1:18931/')
SHOTS=os.environ.get('RTP_SHOTS','/workspace/rtp-qa-m1/shots')
RED=[(1024,690),(1180,740),(768,920)]
os.makedirs(SHOTS,exist_ok=True)
PAGES=['index.html','toys.html','checkrides.html','chapters/ch1/index.html',
 'chapters/ch1/f1/index.html#story','chapters/ch1/f2/index.html#story','chapters/ch1/f3/index.html#story','chapters/ch1/f4/index.html#story',
 'chapters/ch1/f1/index.html#toy','chapters/ch1/f2/index.html#toy','chapters/ch1/f3/index.html#toy','chapters/ch1/f4/index.html#toy',
 'chapters/ch1/f1/index.html#field','chapters/ch1/f2/index.html#field','chapters/ch1/f3/index.html#field','chapters/ch1/f4/index.html#field',
 'chapters/ch1/f1/index.html#code','chapters/ch1/f2/index.html#code','chapters/ch1/f3/index.html#log','chapters/ch1/f4/index.html#log',
 'chapters/ch1/ride.html','deck/index.html','archive/index.html','archive/record.html?id=CS1-1','admin/index.html']
SHOTSET={'index.html':'hub','toys.html':'toys','checkrides.html':'checkrides','chapters/ch1/index.html':'ch1','chapters/ch1/f1/index.html#story':'f1-story','chapters/ch1/f2/index.html#toy':'f2-toy','chapters/ch1/f3/index.html#toy':'f3-toy','chapters/ch1/f4/index.html#toy':'f4-toy','chapters/ch1/f1/index.html#toy':'f1-toy','chapters/ch1/f3/index.html#field':'f3-field','chapters/ch1/f2/index.html#code':'f2-manualtab','chapters/ch1/ride.html':'ride','deck/index.html':'deck','archive/index.html':'archive','admin/index.html':'admin'}
VPS=[(768,1024),(1024,768),(1180,820),(1440,900)]
CHECK="""()=>({ov:document.documentElement.scrollWidth-document.documentElement.clientWidth,
 kerr:document.querySelectorAll('.katex-error').length, katex:document.querySelectorAll('.katex').length,
 body:document.body.innerText.length,
 small:[...document.querySelectorAll('button,a.btn,a.abtn,.build-label,select,input,a.ctile,a.acard,[role=button]')].filter(e=>{const b=e.getBoundingClientRect();const cs=getComputedStyle(e);return b.width>0&&b.height>0&&(b.height<44||b.width<44)&&cs.display!=='none'&&cs.visibility!=='hidden'&&!['range','checkbox','radio','hidden'].includes(e.type)&&!e.closest('.katex')}).map(e=>(e.tagName+':'+(e.textContent||e.getAttribute('aria-label')||e.className||'').trim().slice(0,24)+':'+Math.round(e.getBoundingClientRect().width)+'x'+Math.round(e.getBoundingClientRect().height))).slice(0,6),
 clipped:[...document.querySelectorAll('h1,h2,h3,.btn,.gname,.gstate,.ct,.cn')].filter(e=>e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).overflow!=='visible').map(e=>e.textContent.trim().slice(0,30)).slice(0,4)
})"""
def ext(u): return not (u.startswith(BASE) or u.startswith('data:') or u.startswith('blob:') or u.startswith('about:'))
async def sweep(b, mode, pages, shots):
    issues=[]; external=set(); loads=0
    for w,h in VPS:
        ctx=await b.new_context(viewport={'width':w,'height':h}, service_workers='block', has_touch=(w==768), reduced_motion='reduce')
        if mode: await ctx.add_init_script("try{sessionStorage.setItem('rtp.mode','%s')}catch(e){}"%mode)
        pg=await ctx.new_page(); errs=[]
        pg.on('pageerror', lambda e: errs.append('PAGEERR '+str(e)[:160]))
        pg.on('console', lambda m: errs.append('CONSOLE '+m.text[:160]) if m.type=='error' else None)
        pg.on('requestfailed', lambda r: errs.append('REQFAIL '+r.url))
        pg.on('request', lambda r: external.add(r.url) if ext(r.url) else None)
        for u in pages:
            n0=len(errs)
            resp=await pg.goto(BASE+u); await pg.wait_for_timeout(450); loads+=1
            r=await pg.evaluate(CHECK)
            bad = (resp is None or resp.status!=200) or r['ov']>0 or r['kerr'] or len(errs)>n0 or r['small'] or r['body']<40 or r['clipped']
            if bad: issues.append(f"[{mode or 'student'}] {w}x{h} {u} status={resp.status if resp else None} ov={r['ov']} kerr={r['kerr']} body={r['body']} small={r['small']} clipped={r['clipped']} errs={errs[n0:][:3]}")
            if shots and (w,h) in [(768,1024),(1180,820)] and u in SHOTSET:
                await pg.screenshot(path=f"{SHOTS}/{SHOTSET[u]}-{w}x{h}{'-'+mode if mode else ''}.png", full_page=False)
        await ctx.close()
    return issues, external, loads

STORYFIT_JS="""()=>{const vh=innerHeight, vw=innerWidth, R=e=>e&&e.getBoundingClientRect();
 const bannerH=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--banner-h'))||0;
 const hdr=R(document.querySelector('.appbar')), tabs=R(document.querySelector('.ltabs')), art=R(document.querySelector('.story img.art, .story .art')), nx=R(document.querySelector('.story-nav [data-next], .story-nav [data-done]')), pv=R(document.querySelector('.story-nav [data-prev]')), cnt=R(document.querySelector('.story-nav .cnt'));
 const lines=[...document.querySelectorAll('.story .line')].map(R); const dlg=document.querySelector('.story .dlg');
 const inside=r=>r&&r.top>=bannerH-1&&r.bottom<=vh+1&&r.left>=-1&&r.right<=vw+1;
 const bad=[]; if(!inside(hdr)) bad.push('header'); if(!inside(tabs)) bad.push('tabs'); if(!inside(art)) bad.push('art'); if(!inside(nx)) bad.push('next'); if(!inside(pv)) bad.push('prev'); if(!inside(cnt)) bad.push('counter');
 lines.forEach((r,i)=>{ if(!inside(r)) bad.push('line'+i)}); if(dlg.scrollHeight>dlg.clientHeight+1) bad.push('dlg-scroll');
 const de=document.scrollingElement; if(de.scrollHeight>vh+1) bad.push('page-scroll '+de.scrollHeight+'>'+vh);
 return {bad, artH:Math.round(art.height), artW:Math.round(art.width), tagIn:!!document.querySelector('.arttag')}}"""
async def storyfit(b, vps, mode):
    res=[]; worst={}
    for w,h in vps:
        ctx=await b.new_context(viewport={'width':w,'height':h}, service_workers='block', has_touch=True)
        if mode: await ctx.add_init_script("try{sessionStorage.setItem('rtp.mode','%s')}catch(e){}"%mode)
        pg=await ctx.new_page(); errs=[]
        pg.on('pageerror', lambda e: errs.append(str(e)[:120])); pg.on('console', lambda m: errs.append(m.text[:120]) if m.type=='error' else None)
        steps=0; fails=[]; minArt=9999
        for n in (1,2,3,4):
            await pg.goto(BASE+f'chapters/ch1/f{n}/index.html#story'); await pg.wait_for_timeout(350)
            await pg.evaluate("RTPStory&&0; ")
            cnt=await pg.evaluate("RTP_CH1_DATA.story[%d].length"%n)
            # restart at step 0
            await pg.evaluate("localStorage.removeItem('rtp.ui.v1')"); await pg.goto(BASE+f'chapters/ch1/f{n}/index.html#story'); await pg.wait_for_timeout(350)
            for k in range(cnt):
                await pg.wait_for_timeout(60)
                r=await pg.evaluate(STORYFIT_JS); steps+=1; minArt=min(minArt,r['artH'])
                if r['bad'] or not r['tagIn']: fails.append(f"I.{n} step {k+1}: {r['bad']}")
                if k<cnt-1: await pg.click('[data-next]')
        res.append(f"  {w}x{h} {mode or 'student'}: {steps} story steps, failures {len(fails)} {fails[:3]}, min art height {minArt}px, errors {errs[:2]}")
        await ctx.close()
    return res
async def flows(b):
    out=[]; ctx=await b.new_context(viewport={'width':1180,'height':820}, service_workers='block', has_touch=True)
    pg=await ctx.new_page(); errs=[]
    pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
    pg.on('console', lambda m: errs.append('CONSOLE '+m.text[:160]) if m.type=='error' else None)
    # HUB
    await pg.goto(BASE+'index.html'); await pg.wait_for_timeout(300)
    hub=await pg.evaluate("""()=>({gauges:document.querySelectorAll('.gauge').length, tiles:document.querySelectorAll('.ctile').length, globe:!!document.querySelector('canvas[data-globe]'), dial:!!document.querySelector('[data-dial]'), build:(document.querySelector('.build-label')||{}).textContent, demo:!!document.querySelector('[data-demo-btn]'), save:!!document.querySelector('[data-save]')})""")
    await pg.fill('[data-dial]','800'); await pg.dispatch_event('[data-dial]','input'); dr=await pg.inner_text('[data-dialread]')
    out.append(f"HUB {hub} dial@800 -> {dr!r}")
    # play lesson I.1 via UI story + toy CHECK/HINT button + field submit
    await pg.goto(BASE+'chapters/ch1/f1/index.html#story'); await pg.wait_for_timeout(300)
    n=await pg.evaluate("document.querySelectorAll('.story-nav .dots i').length")
    for i in range(n-1): await pg.click('[data-next]')
    await pg.click('[data-done]'); await pg.wait_for_timeout(250)
    out.append('I.1 story done -> tab '+await pg.evaluate("RTPLesson.current()"))
    await pg.click('[data-a=hint]'); h1=await pg.inner_text('.feedback')
    await pg.click('[data-a=check]'); c1=await pg.inner_text('.feedback')
    out.append(f"I.1 toy HINT -> {h1[:70]!r}; CHECK unsolved -> {c1[:70]!r}")
    brk=await pg.evaluate("(()=>{const l=[...document.querySelectorAll('label.switch')].find(x=>/Break One Rule/.test(x.textContent));return l?l.textContent.trim().slice(0,60):null})()")
    out.append(f"Break One Rule switch: {brk!r}")
    await pg.evaluate("RTP_TOY_COOLING.mission('M1'); RTP_TOY_COOLING.solve()"); s1=await pg.inner_text('.feedback')
    out.append(f"I.1 M1 solved feedback {s1[:60]!r}")
    await pg.evaluate("location.hash='field'"); await pg.wait_for_timeout(300)
    await pg.click('[data-a=score] >> visible=true'); fs=await pg.evaluate("([...document.querySelectorAll('.feedback')].filter(e=>e.offsetParent!==null).pop()||{}).textContent||''")
    out.append(f"I.1 Field Survey SUBMIT unsolved -> {fs[:80]!r}")
    # manual
    await pg.goto(BASE+'deck/index.html'); await pg.wait_for_timeout(300)
    dk=await pg.evaluate("({cards:document.querySelectorAll('.mcard').length, txt:document.body.innerText.slice(0,0)})")
    out.append(f"PLANET MANUAL cards rendered: {dk['cards']}")
    # checkride UI: tier 1 tile -> splash -> skip -> question
    await pg.goto(BASE+'chapters/ch1/ride.html'); await pg.wait_for_timeout(300)
    tiles=await pg.evaluate("[...document.querySelectorAll('[data-tier]')].map(b=>b.dataset.tier+(b.disabled?':locked':':open'))")
    await pg.click('[data-tier="1"]'); await pg.wait_for_timeout(250)
    sp=await pg.evaluate("RTP_SPLASH.state()"); 
    if await pg.query_selector('.splash .skip'): await pg.click('.splash .skip')
    await pg.wait_for_timeout(300); st=await pg.evaluate("JSON.stringify(RTP_RIDE.state())")
    out.append(f"RIDE tiles {tiles}; splash {sp}; after skip state {st[:160]}")
    # save / restore
    await pg.goto(BASE+'index.html'); await pg.wait_for_timeout(300)
    await pg.click('[data-save]'); code=await pg.input_value('.modal textarea.code')
    out.append(f"SAVE code prefix {code[:5]} len {len(code)}")
    ctx2=await b.new_context(viewport={'width':1180,'height':820}, service_workers='block'); p2=await ctx2.new_page()
    await p2.goto(BASE+'index.html'); await p2.wait_for_timeout(300)
    before=await p2.evaluate("JSON.stringify(RTPStore.get().ch[1]&&RTPStore.get().ch[1].story)")
    await p2.click('[data-save]'); await p2.fill('.modal textarea.in', code); await p2.click('[data-a=restore]'); await p2.wait_for_timeout(1500)
    after=await p2.evaluate("JSON.stringify(RTPStore.get().ch[1]&&RTPStore.get().ch[1].story)")
    toy=await p2.evaluate("RTPStore.toyStars(1,1,'M1')")
    await p2.click('[data-save]'); await p2.click('[data-a=undo]'); await p2.wait_for_timeout(1400)
    undone=await p2.evaluate("JSON.stringify(RTPStore.get().ch[1]&&RTPStore.get().ch[1].story)")
    await p2.click('[data-save]'); await p2.fill('.modal textarea.in', 'RTP1.garbage.000000'); await p2.click('[data-a=restore]'); await p2.wait_for_timeout(200)
    badmsg=await p2.inner_text('.modal .msg')
    out.append(f"RESTORE fresh device story before={before} after={after} toyI.1M1={toy}; UNDO -> {undone}; bad code -> {badmsg[:60]!r}")
    await ctx2.close()
    # heavy never shown (student)
    notes=await pg.evaluate("(()=>{const D=window.RTP_RIDE_CH1;return D?D.items.filter(i=>i.heavy).map(i=>i.heavyNote):null})()")
    if notes is None:
        await pg.goto(BASE+'chapters/ch1/ride.html'); await pg.wait_for_timeout(300)
        notes=await pg.evaluate("window.RTP_RIDE_CH1.items.filter(i=>i.heavy).map(i=>i.heavyNote)")
    leaks=[]
    for u in PAGES[:-1]:
        await pg.goto(BASE+u); await pg.wait_for_timeout(250)
        t=await pg.evaluate("document.body.innerText")
        if re.search(r'heavy', t, re.I) or any(nn and nn[:40] in t for nn in notes): leaks.append(u)
    # also every ride item rendered in a full tier run
    await pg.goto(BASE+'chapters/ch1/ride.html'); await pg.wait_for_timeout(200)
    await pg.evaluate("[1,2,3].forEach(t=>RTPStore.setRide(1,t,{score:99,pass:true,perfect:true}))")
    rides_checked=0
    for tier in [1,2,3,4]:
        for seed in range(1,9):
            await pg.goto(BASE+'chapters/ch1/ride.html'); await pg.wait_for_timeout(150)
            await pg.evaluate("localStorage.setItem('rtp.v1', localStorage.getItem('rtp.v1')||'')")
            ok=await pg.evaluate(f"(()=>{{RTP_RIDE.start({tier},{seed},{{noSplash:true}}); const st=RTP_RIDE.state(); if(!st) return 'locked'; let txt=''; for(let i=0;i<st.n;i++){{txt+=document.body.innerText; RTP_RIDE.solveCurrent(); txt+=document.body.innerText; RTP_RIDE.next();}} return txt}})()")
            if ok=='locked': leaks.append(f'ride t{tier} s{seed} LOCKED (not checked)'); continue
            rides_checked+=1
            if re.search(r'heavy', ok, re.I) or any(nn and nn[:40] in ok for nn in notes): leaks.append(f'ride t{tier} s{seed}')
    out.append(f"HEAVY notes in data: {len(notes)}; ride runs checked: {rides_checked}; student-visible leaks: {leaks or 0}")
    # admin in prof mode
    ctx3=await b.new_context(viewport={'width':1180,'height':820}, service_workers='block'); await ctx3.add_init_script("sessionStorage.setItem('rtp.mode','prof')"); p3=await ctx3.new_page()
    e3=[]; p3.on('pageerror', lambda e: e3.append(str(e)[:150]))
    await p3.goto(BASE+'admin/index.html'); await p3.wait_for_timeout(400)
    adm=await p3.evaluate("({heavyRows:document.querySelectorAll('#heavy tr').length, h2:[...document.querySelectorAll('h2')].map(x=>x.textContent).slice(0,8)})")
    out.append(f"ADMIN (prof) {adm} errs={e3}")
    await p3.goto(BASE+'chapters/ch1/f3/index.html#toy'); await p3.wait_for_timeout(300)
    ans=await p3.evaluate("(()=>{const b=document.querySelector('[data-ans]');return b?{hidden:b.hidden,text:b.textContent.trim().slice(0,30)}:null})()")
    if ans and not ans['hidden']:
        await p3.click('[data-ans]'); await p3.wait_for_timeout(300); ans['panel']=(await p3.evaluate("(document.querySelector('.modal')||document.body).innerText.slice(0,120)")).replace('\n',' ')
    out.append(f"Prof answers button on toy: {ans}")
    await ctx3.close()
    ctx4=await b.new_context(viewport={'width':1180,'height':820}, service_workers='block'); p4=await ctx4.new_page()
    await p4.goto(BASE+'admin/index.html'); await p4.wait_for_timeout(300)
    out.append('ADMIN (student, locked) text: '+(await p4.inner_text('main'))[:90].replace('\n',' '))
    await p4.goto(BASE+'index.html'); await p4.wait_for_timeout(300); await p4.click('[data-demo-btn]'); await p4.wait_for_timeout(200)
    out.append('DEMO MODE prompt: '+(await p4.evaluate("!!document.querySelector('.modal input[type=password]')")).__str__())
    await ctx4.close()
    out.append(f"FLOW page errors: {errs}")
    await ctx.close(); return out
async def offline(b):
    out=[]; ctx=await b.new_context(viewport={'width':1180,'height':820}); pg=await ctx.new_page(); errs=[]
    extreq=set(); pg.on('request', lambda r: extreq.add(r.url) if ext(r.url) else None)
    pg.on('pageerror', lambda e: errs.append(str(e)[:150]))
    await pg.goto(BASE+'sw.js'); await pg.evaluate("Promise.all([caches.open('rtp-v1').then(c=>c.put('/old.txt', new Response('old'))),caches.open('rtp-v1.1').then(c=>c.put('/old2.txt', new Response('old')))])")
    await pg.goto(BASE+'index.html'); 
    await pg.evaluate("navigator.serviceWorker.ready.then(()=>true)")
    await pg.wait_for_timeout(2500)
    info=await pg.evaluate("""async()=>{const ks=await caches.keys(); const c=await caches.open('rtp-v1.1.1'); const n=(await c.keys()).length; return {keys:ks,n, ctrl:!!navigator.serviceWorker.controller}}""")
    if not info['ctrl']:
        await pg.reload(); await pg.wait_for_timeout(800)
        info['ctrl_after_reload']=await pg.evaluate("!!navigator.serviceWorker.controller")
    pre=await pg.evaluate("fetch('sw.js').then(r=>r.text())")
    PRE=re.findall(r'"([^"]+)"', pre.split('const PRE = [')[1].split('];')[0])
    missing=await pg.evaluate("""async(P)=>{const c=await caches.open('rtp-v1.1.1'); const m=[]; for(const u of P){ if(!(await c.match(new URL(u,location.href).href,{ignoreSearch:true}))) m.push(u);} return m}""", PRE)
    out.append(f"OLD CACHES rtp-v1 and rtp-v1.1 deleted on activate: {'rtp-v1' not in info['keys'] and 'rtp-v1.1' not in info['keys']} (keys {info['keys']})")
    out.append(f"SW caches {info}; precache list {len(PRE)} entries; missing from cache: {missing}")
    await ctx.set_offline(True)
    fails=[]; nsw=0; ntot=0
    def onresp(r):
        nonlocal nsw, ntot
        ntot+=1
        if r.from_service_worker: nsw+=1
    pg.on('response', onresp)
    for u in PAGES:
        try:
            resp=await pg.goto(BASE+u); await pg.wait_for_timeout(400)
            r=await pg.evaluate("({body:document.body.innerText.length, kerr:document.querySelectorAll('.katex-error').length, katex:document.querySelectorAll('.katex').length})")
            if not resp or resp.status!=200 or r['body']<40 or r['kerr']: fails.append((u, resp.status if resp else None, r))
        except Exception as ex: fails.append((u,str(ex)[:120]))
    await pg.goto(BASE+'deck/index.html'); await pg.wait_for_timeout(400)
    ce=await pg.evaluate("""async()=>{let s=''; try{s=katex.renderToString('\\\\ce{^{238}U -> ^{206}Pb + 8 ^4He}',{throwOnError:true});}catch(e){return 'ERR '+e.message}
      const d=document.createElement('div'); d.innerHTML=s; document.body.appendChild(d); await document.fonts.ready;
      return {mhchem_ok: s.includes('katex'), fontsLoaded:[...document.fonts].filter(f=>f.family.includes('KaTeX')&&f.status==='loaded').map(f=>f.family).slice(0,6), katexOnPage:document.querySelectorAll('.katex').length}}""")
    out.append(f"OFFLINE: {len(PAGES)} pages, failures {fails or 0}; responses {ntot}, from SW {nsw}; mhchem/fonts {ce}; page errors {errs}")
    out.append(f"External requests during online+offline run: {sorted(extreq) or 0}")
    await ctx.close(); return out

async def demopass(b):
    # The Demo passcode is never written in this file: it is supplied in RTP_DEMO_PASS (the QA runner sets it).
    pw=os.environ.get('RTP_DEMO_PASS')
    if not pw: return ['DEMO PASSCODE CHECK skipped: set RTP_DEMO_PASS']
    out=[]; res=[]
    async def attempt(pg, text):
        await pg.goto(BASE+'index.html'); await pg.wait_for_timeout(300)
        await pg.click('[data-demo-btn]'); await pg.wait_for_timeout(200)
        await pg.fill('.modal input[type=password]', text); await pg.press('.modal input[type=password]', 'Enter'); await pg.wait_for_timeout(900)
        return await pg.evaluate("sessionStorage.getItem('rtp.mode')")
    async def fresh():
        ctx=await b.new_context(viewport={'width':1024,'height':768}, service_workers='block'); pg=await ctx.new_page(); return ctx, pg
    # right passcode
    ctx,pg=await fresh(); m=await attempt(pg,pw)
    banner=await pg.evaluate("(document.querySelector('.banner')&&!document.querySelector('.banner').hidden)?document.querySelector('.banner').innerText.slice(0,40):''")
    await pg.goto(BASE+'admin/index.html'); await pg.wait_for_timeout(300)
    res.append(('exact passcode unlocks Demo', m=='demo' and 'DEMO MODE' in banner, f"mode={m} banner={banner!r}"))
    await ctx.close()
    # wrong passcode
    ctx,pg=await fresh(); m=await attempt(pg,pw+'x')
    fb=await pg.evaluate("(document.querySelector('.modal .feedback')||{}).textContent||''")
    res.append(('wrong passcode does not unlock', m is None and 'Not accepted' in fb, f"mode={m} feedback={fb!r}"))
    await ctx.close()
    # empty
    ctx,pg=await fresh(); m=await attempt(pg,'')
    res.append(('empty passcode does not unlock', m is None, f"mode={m}"))
    await ctx.close()
    # Professor placeholder must not be openable with the Demo passcode... (Professor console stays locked for a student)
    ctx,pg=await fresh(); await pg.goto(BASE+'admin/index.html'); await pg.wait_for_timeout(300)
    res.append(('admin page locked for a student', 'Long-press' in await pg.inner_text('main'), ''))
    await ctx.close()
    # variants: normalization is not applied by the app; report behaviour
    for label,v in [('capitalized variant', pw.capitalize()), ('space-padded variant', ' '+pw+' ')]:
        ctx,pg=await fresh(); m=await attempt(pg,v); out.append(f"  info: {label} -> mode={m}"); await ctx.close()
    # magic link ?demo=
    ctx,pg=await fresh(); await pg.goto(BASE+'index.html?demo='+pw); await pg.wait_for_timeout(1200)
    m=await pg.evaluate("sessionStorage.getItem('rtp.mode')"); res.append(('?demo= link unlocks Demo', m=='demo', f"mode={m}")); await ctx.close()
    for n,ok,info in res: out.append(f"  {'PASS' if ok else 'FAIL'} {n} ({info})")
    out.insert(0, f"DEMO PASSCODE CHECK: {sum(1 for r in res if r[1])}/{len(res)} passed")
    return out
async def main():
    which=sys.argv[1:] or ['sweep','flows','offline']
    async with async_playwright() as p:
        b=await p.chromium.launch()
        if 'sweep' in which:
            i1,e1,l1=await sweep(b,'',PAGES,True)
            i2,e2,l2=await sweep(b,'prof',['index.html','admin/index.html','chapters/ch1/f3/index.html#toy','chapters/ch1/ride.html','deck/index.html'],True)
            i3,e3,l3=await sweep(b,'demo',['index.html','chapters/ch1/index.html','chapters/ch1/ride.html'],False)
            print(f"SWEEP page loads: {l1+l2+l3} ({len(PAGES)} student pages + 5 prof + 3 demo, x4 viewports)")
            print("SWEEP issues:", len(i1+i2+i3)); [print('  '+x) for x in (i1+i2+i3)]
            print("SWEEP external requests:", sorted(e1|e2|e3) or 0)
        if 'storyfit' in which:
            print('STORYFIT (header, tab row, art bottom edge, every dialogue line, prev/next, counter all inside the viewport; no page scroll):')
            for mode in ['','prof']:
                for x in await storyfit(b, VPS+RED, mode): print(x)
        if 'demopass' in which:
            for x in await demopass(b): print(x)
        if 'flows' in which:
            for x in await flows(b): print(x)
        if 'offline' in which:
            for x in await offline(b): print(x)
        await b.close()
asyncio.run(main())
