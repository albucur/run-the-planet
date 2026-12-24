
import asyncio, json, os, sys, re
from playwright.async_api import async_playwright
BASE=os.environ.get('RTP_BASE','http://127.0.0.1:18931/')
SHOTS=os.environ.get('RTP_SHOTS','/tmp/rtp-qa-shots')
CACHE_NAME=re.search(r"RTP_BUILD = '([^']+)'", open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'assets/js/store.js')).read()).group(1)
CACHE_NAME='rtp-'+CACHE_NAME
RED=[(1024,690),(1180,740),(768,920)]
os.makedirs(SHOTS,exist_ok=True)
PAGES=['index.html','toys.html','checkrides.html','chapters/ch1/index.html',
 'chapters/ch1/f1/index.html#story','chapters/ch1/f2/index.html#story','chapters/ch1/f3/index.html#story','chapters/ch1/f4/index.html#story',
 'chapters/ch1/f1/index.html#toy','chapters/ch1/f2/index.html#toy','chapters/ch1/f3/index.html#toy','chapters/ch1/f4/index.html#toy',
 'chapters/ch1/f1/index.html#field','chapters/ch1/f2/index.html#field','chapters/ch1/f3/index.html#field','chapters/ch1/f4/index.html#field',
 'chapters/ch1/f1/index.html#code','chapters/ch1/f2/index.html#code','chapters/ch1/f3/index.html#log','chapters/ch1/f4/index.html#log',
 'chapters/ch1/ride.html','deck/index.html','archive/index.html','archive/record.html?id=CS1-1','admin/index.html']
SHOTSET={'index.html':'hub','toys.html':'toys','checkrides.html':'checkrides','chapters/ch1/index.html':'ch1','chapters/ch1/f1/index.html#story':'f1-story','chapters/ch1/f2/index.html#toy':'f2-toy','chapters/ch1/f3/index.html#toy':'f3-toy','chapters/ch1/f4/index.html#toy':'f4-toy','chapters/ch1/f1/index.html#toy':'f1-toy','chapters/ch1/f3/index.html#field':'f3-field','chapters/ch1/f2/index.html#code':'f2-manualtab','chapters/ch1/ride.html':'ride','deck/index.html':'deck','archive/index.html':'archive','admin/index.html':'admin'}
# Chapter II (v1.3): same views as Chapter I, plus Chapter II CORE SAMPLES records
CH2_PAGES=['chapters/ch2/index.html',
 'chapters/ch2/f1/index.html#story','chapters/ch2/f2/index.html#story','chapters/ch2/f3/index.html#story','chapters/ch2/f4/index.html#story',
 'chapters/ch2/f1/index.html#toy','chapters/ch2/f2/index.html#toy','chapters/ch2/f3/index.html#toy','chapters/ch2/f4/index.html#toy',
 'chapters/ch2/f1/index.html#field','chapters/ch2/f2/index.html#field','chapters/ch2/f3/index.html#field','chapters/ch2/f4/index.html#field',
 'chapters/ch2/f1/index.html#code','chapters/ch2/f2/index.html#code','chapters/ch2/f3/index.html#log','chapters/ch2/f4/index.html#log',
 'chapters/ch2/ride.html','archive/record.html?id=CS2-1','archive/record.html?id=CS2-2']
PAGES=PAGES+CH2_PAGES
# Chapter III (v1.4): same views as Chapter II, plus Chapter III CORE SAMPLES records
CH3_PAGES=['chapters/ch3/index.html',
 'chapters/ch3/f1/index.html#story','chapters/ch3/f2/index.html#story','chapters/ch3/f3/index.html#story','chapters/ch3/f4/index.html#story',
 'chapters/ch3/f1/index.html#toy','chapters/ch3/f2/index.html#toy','chapters/ch3/f3/index.html#toy','chapters/ch3/f4/index.html#toy',
 'chapters/ch3/f1/index.html#field','chapters/ch3/f2/index.html#field','chapters/ch3/f3/index.html#field','chapters/ch3/f4/index.html#field',
 'chapters/ch3/f1/index.html#code','chapters/ch3/f2/index.html#code','chapters/ch3/f3/index.html#log','chapters/ch3/f4/index.html#log',
 'chapters/ch3/ride.html','archive/record.html?id=CS3-1','archive/record.html?id=CS3-2']
PAGES=PAGES+CH3_PAGES
SHOTSET.update({'chapters/ch3/index.html':'ch3','chapters/ch3/f2/index.html#story':'ch3-f2-story','chapters/ch3/f1/index.html#toy':'ch3-f1-toy','chapters/ch3/f1/index.html#field':'ch3-f1-field','chapters/ch3/ride.html':'ch3-ride'})
SHOTSET.update({'chapters/ch2/index.html':'ch2','chapters/ch2/f1/index.html#story':'ch2-f1-story','chapters/ch2/f1/index.html#toy':'ch2-f1-toy','chapters/ch2/f1/index.html#field':'ch2-f1-field','chapters/ch2/f3/index.html#toy':'ch2-f3-toy','chapters/ch2/ride.html':'ch2-ride'})
# Chapter IV (v1.5): same views as Chapter III, plus Chapter IV CORE SAMPLES records
CH4_PAGES=['chapters/ch4/index.html',
 'chapters/ch4/f1/index.html#story','chapters/ch4/f2/index.html#story','chapters/ch4/f3/index.html#story','chapters/ch4/f4/index.html#story',
 'chapters/ch4/f1/index.html#toy','chapters/ch4/f2/index.html#toy','chapters/ch4/f3/index.html#toy','chapters/ch4/f4/index.html#toy',
 'chapters/ch4/f1/index.html#field','chapters/ch4/f2/index.html#field','chapters/ch4/f3/index.html#field','chapters/ch4/f4/index.html#field',
 'chapters/ch4/f1/index.html#code','chapters/ch4/f2/index.html#code','chapters/ch4/f3/index.html#log','chapters/ch4/f4/index.html#log',
 'chapters/ch4/ride.html','archive/record.html?id=CS4-1','archive/record.html?id=CS4-2','archive/record.html?id=CS4-3']
PAGES=PAGES+CH4_PAGES
SHOTSET.update({'chapters/ch4/index.html':'ch4','chapters/ch4/f2/index.html#story':'ch4-f2-story','chapters/ch4/f1/index.html#toy':'ch4-f1-toy','chapters/ch4/f4/index.html#field':'ch4-f4-field','chapters/ch4/ride.html':'ch4-ride'})
# Chapter V (v1.6): same views as Chapter III, plus Chapter V CORE SAMPLES records
CH5_PAGES=['chapters/ch5/index.html',
 'chapters/ch5/f1/index.html#story','chapters/ch5/f2/index.html#story','chapters/ch5/f3/index.html#story','chapters/ch5/f4/index.html#story',
 'chapters/ch5/f1/index.html#toy','chapters/ch5/f2/index.html#toy','chapters/ch5/f3/index.html#toy','chapters/ch5/f4/index.html#toy',
 'chapters/ch5/f1/index.html#field','chapters/ch5/f2/index.html#field','chapters/ch5/f3/index.html#field','chapters/ch5/f4/index.html#field',
 'chapters/ch5/f1/index.html#code','chapters/ch5/f2/index.html#code','chapters/ch5/f3/index.html#log','chapters/ch5/f4/index.html#log',
 'chapters/ch5/ride.html','archive/record.html?id=CS5-1','archive/record.html?id=CS5-2','archive/record.html?id=CS5-3']
PAGES=PAGES+CH5_PAGES
SHOTSET.update({'chapters/ch5/index.html':'ch5','chapters/ch5/f2/index.html#story':'ch5-f2-story','chapters/ch5/f1/index.html#toy':'ch5-f1-toy','chapters/ch5/f4/index.html#field':'ch5-f4-field','chapters/ch5/ride.html':'ch5-ride'})
# Chapter VI (v1.8): same views as Chapter V, plus Chapter VI CORE SAMPLES records
CH6_PAGES=['chapters/ch6/index.html',
 'chapters/ch6/f1/index.html#story','chapters/ch6/f2/index.html#story','chapters/ch6/f3/index.html#story','chapters/ch6/f4/index.html#story',
 'chapters/ch6/f1/index.html#toy','chapters/ch6/f2/index.html#toy','chapters/ch6/f3/index.html#toy','chapters/ch6/f4/index.html#toy',
 'chapters/ch6/f1/index.html#field','chapters/ch6/f2/index.html#field','chapters/ch6/f3/index.html#field','chapters/ch6/f4/index.html#field',
 'chapters/ch6/f1/index.html#code','chapters/ch6/f2/index.html#code','chapters/ch6/f3/index.html#log','chapters/ch6/f4/index.html#log',
 'chapters/ch6/ride.html','archive/record.html?id=CS6-1','archive/record.html?id=CS6-2','archive/record.html?id=CS6-3']
PAGES=PAGES+CH6_PAGES
CH7_PAGES=['chapters/ch7/index.html',
 'chapters/ch7/f1/index.html#story','chapters/ch7/f2/index.html#story','chapters/ch7/f3/index.html#story','chapters/ch7/f4/index.html#story',
 'chapters/ch7/f1/index.html#toy','chapters/ch7/f2/index.html#toy','chapters/ch7/f3/index.html#toy','chapters/ch7/f4/index.html#toy',
 'chapters/ch7/f1/index.html#field','chapters/ch7/f2/index.html#field','chapters/ch7/f3/index.html#field','chapters/ch7/f4/index.html#field',
 'chapters/ch7/f1/index.html#code','chapters/ch7/f2/index.html#code','chapters/ch7/f3/index.html#log','chapters/ch7/f4/index.html#log',
 'chapters/ch7/ride.html','archive/record.html?id=CS7-1','archive/record.html?id=CS7-2','archive/record.html?id=CS7-3']
PAGES=PAGES+CH7_PAGES
SHOTSET.update({'chapters/ch7/index.html':'ch7','chapters/ch7/f2/index.html#story':'ch7-f2-story','chapters/ch7/f1/index.html#toy':'ch7-f1-toy','chapters/ch7/f4/index.html#field':'ch7-f4-field','chapters/ch7/ride.html':'ch7-ride'})
SHOTSET.update({'chapters/ch6/index.html':'ch6','chapters/ch6/f2/index.html#story':'ch6-f2-story','chapters/ch6/f1/index.html#toy':'ch6-f1-toy','chapters/ch6/f4/index.html#field':'ch6-f4-field','chapters/ch6/ride.html':'ch6-ride'})
# Chapter IX (v1.12): same views as Chapter VIII, plus Chapter IX CORE SAMPLES records and the in-room evidence charts
CH9_PAGES=['chapters/ch9/index.html',
 'chapters/ch9/f1/index.html#story','chapters/ch9/f2/index.html#story','chapters/ch9/f3/index.html#story','chapters/ch9/f4/index.html#story',
 'chapters/ch9/f1/index.html#toy','chapters/ch9/f2/index.html#toy','chapters/ch9/f3/index.html#toy','chapters/ch9/f4/index.html#toy',
 'chapters/ch9/f1/index.html#field','chapters/ch9/f2/index.html#field','chapters/ch9/f3/index.html#field','chapters/ch9/f4/index.html#field',
 'chapters/ch9/f1/index.html#code','chapters/ch9/f2/index.html#code','chapters/ch9/f3/index.html#log','chapters/ch9/f4/index.html#log',
 'chapters/ch9/ride.html','archive/record.html?id=CS9-1','archive/record.html?id=CS9-2','archive/record.html?id=CS9-3','archive/record.html?id=CS9-4']
PAGES=PAGES+CH9_PAGES
SHOTSET.update({'chapters/ch9/index.html':'ch9','chapters/ch9/f3/index.html#story':'ch9-f3-story','chapters/ch9/f1/index.html#toy':'ch9-f1-toy','chapters/ch9/f4/index.html#field':'ch9-f4-field','chapters/ch9/ride.html':'ch9-ride'})
# Chapter X (v1.13): same views as Chapter IX, plus Chapter X CORE SAMPLES records and the in-room exhibits
CH10_PAGES=['chapters/ch10/index.html',
 'chapters/ch10/f1/index.html#story','chapters/ch10/f2/index.html#story','chapters/ch10/f3/index.html#story','chapters/ch10/f4/index.html#story',
 'chapters/ch10/f1/index.html#toy','chapters/ch10/f2/index.html#toy','chapters/ch10/f3/index.html#toy','chapters/ch10/f4/index.html#toy',
 'chapters/ch10/f1/index.html#field','chapters/ch10/f2/index.html#field','chapters/ch10/f3/index.html#field','chapters/ch10/f4/index.html#field',
 'chapters/ch10/f1/index.html#code','chapters/ch10/f2/index.html#code','chapters/ch10/f3/index.html#log','chapters/ch10/f4/index.html#log',
 'chapters/ch10/ride.html','archive/record.html?id=CS10-1','archive/record.html?id=CS10-2','archive/record.html?id=CS10-3','archive/record.html?id=CS10-4']
PAGES=PAGES+CH10_PAGES
SHOTSET.update({'chapters/ch10/index.html':'ch10','chapters/ch10/f2/index.html#story':'ch10-f2-story','chapters/ch10/f2/index.html#toy':'ch10-f2-toy','chapters/ch10/f4/index.html#story':'ch10-f4-story','chapters/ch10/ride.html':'ch10-ride'})
STORY_LEN="(location.pathname.includes('/ch10/')?RTP_CH10_DATA:(location.pathname.includes('/ch9/')?RTP_CH9_DATA:(location.pathname.includes('/ch8/')?RTP_CH8_DATA:(location.pathname.includes('/ch7/')?RTP_CH7_DATA:(location.pathname.includes('/ch6/')?RTP_CH6_DATA:(location.pathname.includes('/ch5/')?RTP_CH5_DATA:(location.pathname.includes('/ch4/')?RTP_CH4_DATA:(location.pathname.includes('/ch3/')?RTP_CH3_DATA:(window.RTP_CH2_DATA&&location.pathname.includes('/ch2/')?RTP_CH2_DATA:RTP_CH1_DATA))))))))).story[%s].length"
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
            if h>w and not (await pg.evaluate(ROTATE_JS))['ok']: issues.append(f"{w}x{h} {mode or 'student'} {u} rotate-to-landscape prompt missing")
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
ROTATE_JS="""()=>{const r=document.querySelector('.rotate'); if(!r) return {ok:false}; const cs=getComputedStyle(r), b=r.getBoundingClientRect();
 const txt=r.innerText; const small=[...r.querySelectorAll('*')].filter(e=>e.textContent.trim()&&parseFloat(getComputedStyle(e).fontSize)<16).length;
 return {ok: cs.display!=='none' && b.width>=innerWidth-1 && b.height>=innerHeight-1 && /ROTATE TO LANDSCAPE/.test(txt) && !small, display:cs.display, text:txt.replace(/\\n/g,' | ')}}"""
async def storyfit(b, vps, mode):
    res=[]; worst={}
    for w,h in vps:
        ctx=await b.new_context(viewport={'width':w,'height':h}, service_workers='block', has_touch=True)
        if mode: await ctx.add_init_script("try{sessionStorage.setItem('rtp.mode','%s')}catch(e){}"%mode)
        pg=await ctx.new_page(); errs=[]
        pg.on('pageerror', lambda e: errs.append(str(e)[:120])); pg.on('console', lambda m: errs.append(m.text[:120]) if m.type=='error' else None)
        steps=0; fails=[]; minArt=9999
        if h>w:   # portrait (v1.2): Alex chose a clean rotate-to-landscape prompt instead of portrait layouts
            await pg.goto(BASE+'chapters/ch1/f1/index.html#story'); await pg.wait_for_timeout(400)
            rp=await pg.evaluate(ROTATE_JS)
            res.append(f"  {w}x{h} {mode or 'student'}: portrait rotate-to-landscape prompt {'OK' if rp['ok'] else 'MISSING'} {rp}")
            if not rp['ok'] or errs: fails.append('rotate')
            res[-1]+=f", failures {len(fails)}, errors {errs[:2]}"
            await ctx.close(); continue
        for chn in (1,2,3,4,5,6,7,8,9,10):
          for n in (1,2,3,4):
            await pg.goto(BASE+f'chapters/ch{chn}/f{n}/index.html#story'); await pg.wait_for_timeout(350)
            await pg.evaluate("RTPStory&&0; ")
            cnt=await pg.evaluate(STORY_LEN%n)
            # restart at step 0
            await pg.evaluate("localStorage.removeItem('rtp.ui.v1')"); await pg.goto(BASE+f'chapters/ch{chn}/f{n}/index.html#story'); await pg.wait_for_timeout(350)
            for k in range(cnt):
                await pg.wait_for_timeout(60)
                r=await pg.evaluate(STORYFIT_JS); steps+=1; minArt=min(minArt,r['artH'])
                if r['bad'] or not r['tagIn']: fails.append(f"{['I','II','III','IV','V','VI','VII','VIII','IX','X'][chn-1]}.{n} step {k+1}: {r['bad']}")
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
    # ---------------- Chapter II (v1.3) ----------------
    ch2 = []
    for n in [1, 2, 3, 4]:
        await pg.goto(BASE + f'chapters/ch2/f{n}/index.html#story'); await pg.wait_for_timeout(300)
        k = await pg.evaluate("document.querySelectorAll('.story-nav .dots i').length")
        for i in range(k - 1): await pg.click('[data-next]')
        await pg.click('[data-done]'); await pg.wait_for_timeout(250)
        res = []
        for m in ['M1', 'M2', 'M3', 'M4']:
            r_ = await pg.evaluate(f"(()=>{{const t=window.RTP_TOY_DYNAMO; t.mission('{m}'); const x=t.solve(); return x && x.stars}})()")
            res.append(r_)
        await pg.evaluate("location.hash='field'"); await pg.wait_for_timeout(300)
        fs_ = await pg.evaluate(f"window.RTP_SURVEY_II{n}.solve().stars")
        dn = await pg.evaluate(f"RTPStore.realDone(2,{n})")
        ch2.append(f"II.{n} toy stars {res} survey {fs_} closed {dn}")
        if not all(x and x > 0 for x in res) or not fs_ or not dn: errs.append(f'II.{n} demo solve did not pass: {res} {fs_} {dn}')
    out.append('CH2 FILES ' + ' | '.join(ch2))
    # Demo SHOW ANSWER / PLUG IN on Chapter II console, survey and checkride; heavyNote never visible
    notes2 = await pg.evaluate("window.RTP_RIDE_CH2 ? RTP_RIDE_CH2.items.filter(i=>i.heavy).map(i=>i.heavyNote) : null")
    if notes2 is None:
        await pg.goto(BASE + 'chapters/ch2/ride.html'); await pg.wait_for_timeout(300)
        notes2 = await pg.evaluate("window.RTP_RIDE_CH2.items.filter(i=>i.heavy).map(i=>i.heavyNote)")
    leaks2 = []
    ctxd = await b.new_context(viewport={'width': 1180, 'height': 820}, service_workers='block'); await ctxd.add_init_script("sessionStorage.setItem('rtp.mode','demo')")
    pd = await ctxd.new_page(); ed = []; pd.on('pageerror', lambda e: ed.append(str(e)[:150]))
    demo_res = []
    for u, tab in [('chapters/ch2/f1/index.html', 'toy'), ('chapters/ch2/f3/index.html', 'toy'), ('chapters/ch2/f1/index.html', 'field'), ('chapters/ch2/f4/index.html', 'field')]:
        await pd.goto(BASE + u); await pd.evaluate(f"location.hash='{tab}'"); await pd.wait_for_timeout(400)
        btn = pd.locator('[data-demo-solve]')
        vis = await btn.count() and await btn.first.is_visible()
        if vis:
            await btn.first.click(); await pd.wait_for_timeout(400)
            plug = pd.locator('.modal [data-plug], .modal button:has-text("PLUG IN")')
            if await plug.count():
                await plug.first.click(); await pd.wait_for_timeout(400)
            txt = await pd.evaluate("(document.querySelector('.modal')||{}).innerText||''")
            fb_ = await pd.evaluate("([...document.querySelectorAll('.feedback')].filter(e=>e.offsetParent!==null).pop()||{}).textContent||''")
            demo_res.append(f"{u.split('/')[2]} {tab}: button shown, modal {len(txt)} chars, feedback {fb_[:50]!r}")
            await pd.keyboard.press('Escape')
        else:
            demo_res.append(f"{u.split('/')[2]} {tab}: SHOW ANSWER button missing"); errs.append('demo solve button missing ' + u + '#' + tab)
    out.append('CH2 DEMO SHOW ANSWER / PLUG IN: ' + ' | '.join(demo_res) + f' errs {ed}')
    errs.extend(ed)
    await ctxd.close()
    for u in CH2_PAGES:
        await pg.goto(BASE + u); await pg.wait_for_timeout(250)
        t = await pg.evaluate("document.body.innerText")
        if re.search(r'heavy', t, re.I) or any(nn and nn[:40] in t for nn in notes2): leaks2.append(u)
    await pg.goto(BASE + 'chapters/ch2/ride.html'); await pg.wait_for_timeout(200)
    await pg.evaluate("[1,2,3].forEach(t=>RTPStore.setRide(2,t,{score:99,pass:true,perfect:true}))")
    rides2 = 0; demo_ride = None
    for tier in [1, 2, 3, 4]:
        for seed in range(1, 9):
            await pg.goto(BASE + 'chapters/ch2/ride.html'); await pg.wait_for_timeout(150)
            ok = await pg.evaluate(f"(()=>{{RTP_RIDE.start({tier},{seed},{{noSplash:true}}); const st=RTP_RIDE.state(); if(!st) return 'locked'; let txt=''; for(let i=0;i<st.n;i++){{txt+=document.body.innerText; RTP_RIDE.solveCurrent(); txt+=document.body.innerText; RTP_RIDE.next();}} return txt}})()")
            if ok == 'locked': leaks2.append(f'ch2 ride t{tier} s{seed} LOCKED (not checked)'); continue
            rides2 += 1
            if re.search(r'heavy', ok, re.I) or any(nn and nn[:40] in ok for nn in notes2): leaks2.append(f'ch2 ride t{tier} s{seed}')
    ctxd = await b.new_context(viewport={'width': 1180, 'height': 820}, service_workers='block'); await ctxd.add_init_script("sessionStorage.setItem('rtp.mode','demo')")
    pd = await ctxd.new_page()
    await pd.goto(BASE + 'chapters/ch2/ride.html'); await pd.wait_for_timeout(300)
    await pd.evaluate("RTP_RIDE.start(1,3,{noSplash:true})"); await pd.wait_for_timeout(300)
    btn = pd.locator('[data-demo-solve]')
    demo_ride = {'button': bool(await btn.count() and await btn.first.is_visible())}
    if demo_ride['button']:
        await btn.first.click(); await pd.wait_for_timeout(400)
        demo_ride['modal'] = (await pd.evaluate("(document.querySelector('.modal')||{}).innerText||''"))[:80].replace('\n', ' ')
    t = await pd.evaluate("document.body.innerText")
    if re.search(r'heavy', t, re.I) or any(nn and nn[:40] in t for nn in notes2): leaks2.append('ch2 ride demo')
    await ctxd.close()
    out.append(f"CH2 DEMO checkride SHOW ANSWER: {demo_ride}")
    out.append(f"CH2 HEAVY notes in data: {len(notes2)}; ride runs checked: {rides2}; student/Demo-visible leaks: {leaks2 or 0}")
    if leaks2: errs.append('ch2 heavy leaks ' + str(leaks2))
    # ---------------- Chapter III (v1.4) ----------------
    ch3 = []
    for n in [1, 2, 3, 4]:
        await pg.goto(BASE + f'chapters/ch3/f{n}/index.html#story'); await pg.wait_for_timeout(300)
        k = await pg.evaluate("document.querySelectorAll('.story-nav .dots i').length")
        for i in range(k - 1): await pg.click('[data-next]')
        await pg.click('[data-done]'); await pg.wait_for_timeout(250)
        res = []
        for m in ['M1', 'M2', 'M3', 'M4']:
            r_ = await pg.evaluate(f"(()=>{{const t=window.RTP_TOY_PLATEDRIVER; t.mission('{m}'); const x=t.solve(); return x && x.stars}})()")
            res.append(r_)
        await pg.evaluate("location.hash='field'"); await pg.wait_for_timeout(300)
        fs_ = await pg.evaluate(f"window.RTP_SURVEY_III{n}.solve().stars")
        dn = await pg.evaluate(f"RTPStore.realDone(3,{n})")
        ch3.append(f"III.{n} toy stars {res} survey {fs_} closed {dn}")
        if not all(x and x > 0 for x in res) or not fs_ or not dn: errs.append(f'III.{n} demo solve did not pass: {res} {fs_} {dn}')
    out.append('CH3 FILES ' + ' | '.join(ch3))
    # Demo SHOW ANSWER / PLUG IN on Chapter III console, survey and checkride; heavyNote never visible
    notes2 = await pg.evaluate("window.RTP_RIDE_CH3 ? RTP_RIDE_CH3.items.filter(i=>i.heavy).map(i=>i.heavyNote) : null")
    if notes2 is None:
        await pg.goto(BASE + 'chapters/ch3/ride.html'); await pg.wait_for_timeout(300)
        notes2 = await pg.evaluate("window.RTP_RIDE_CH3.items.filter(i=>i.heavy).map(i=>i.heavyNote)")
    leaks2 = []
    ctxd = await b.new_context(viewport={'width': 1180, 'height': 820}, service_workers='block'); await ctxd.add_init_script("sessionStorage.setItem('rtp.mode','demo')")
    pd = await ctxd.new_page(); ed = []; pd.on('pageerror', lambda e: ed.append(str(e)[:150]))
    demo_res = []
    for u, tab in [('chapters/ch3/f1/index.html', 'toy'), ('chapters/ch3/f3/index.html', 'toy'), ('chapters/ch3/f1/index.html', 'field'), ('chapters/ch3/f4/index.html', 'field')]:
        await pd.goto(BASE + u); await pd.evaluate(f"location.hash='{tab}'"); await pd.wait_for_timeout(400)
        btn = pd.locator('[data-demo-solve]')
        vis = await btn.count() and await btn.first.is_visible()
        if vis:
            await btn.first.click(); await pd.wait_for_timeout(400)
            plug = pd.locator('.modal [data-plug], .modal button:has-text("PLUG IN")')
            if await plug.count():
                await plug.first.click(); await pd.wait_for_timeout(400)
            txt = await pd.evaluate("(document.querySelector('.modal')||{}).innerText||''")
            fb_ = await pd.evaluate("([...document.querySelectorAll('.feedback')].filter(e=>e.offsetParent!==null).pop()||{}).textContent||''")
            demo_res.append(f"{u.split('/')[2]} {tab}: button shown, modal {len(txt)} chars, feedback {fb_[:50]!r}")
            await pd.keyboard.press('Escape')
        else:
            demo_res.append(f"{u.split('/')[2]} {tab}: SHOW ANSWER button missing"); errs.append('demo solve button missing ' + u + '#' + tab)
    out.append('CH3 DEMO SHOW ANSWER / PLUG IN: ' + ' | '.join(demo_res) + f' errs {ed}')
    errs.extend(ed)
    await ctxd.close()
    for u in CH3_PAGES:
        await pg.goto(BASE + u); await pg.wait_for_timeout(250)
        t = await pg.evaluate("document.body.innerText")
        if re.search(r'heavy', t, re.I) or any(nn and nn[:40] in t for nn in notes2): leaks2.append(u)
    await pg.goto(BASE + 'chapters/ch3/ride.html'); await pg.wait_for_timeout(200)
    await pg.evaluate("[1,2,3].forEach(t=>RTPStore.setRide(3,t,{score:99,pass:true,perfect:true}))")
    rides2 = 0; demo_ride = None
    for tier in [1, 2, 3, 4]:
        for seed in range(1, 9):
            await pg.goto(BASE + 'chapters/ch3/ride.html'); await pg.wait_for_timeout(150)
            ok = await pg.evaluate(f"(()=>{{RTP_RIDE.start({tier},{seed},{{noSplash:true}}); const st=RTP_RIDE.state(); if(!st) return 'locked'; let txt=''; for(let i=0;i<st.n;i++){{txt+=document.body.innerText; RTP_RIDE.solveCurrent(); txt+=document.body.innerText; RTP_RIDE.next();}} return txt}})()")
            if ok == 'locked': leaks2.append(f'ch3 ride t{tier} s{seed} LOCKED (not checked)'); continue
            rides2 += 1
            if re.search(r'heavy', ok, re.I) or any(nn and nn[:40] in ok for nn in notes2): leaks2.append(f'ch3 ride t{tier} s{seed}')
    ctxd = await b.new_context(viewport={'width': 1180, 'height': 820}, service_workers='block'); await ctxd.add_init_script("sessionStorage.setItem('rtp.mode','demo')")
    pd = await ctxd.new_page()
    await pd.goto(BASE + 'chapters/ch3/ride.html'); await pd.wait_for_timeout(300)
    await pd.evaluate("RTP_RIDE.start(1,3,{noSplash:true})"); await pd.wait_for_timeout(300)
    btn = pd.locator('[data-demo-solve]')
    demo_ride = {'button': bool(await btn.count() and await btn.first.is_visible())}
    if demo_ride['button']:
        await btn.first.click(); await pd.wait_for_timeout(400)
        demo_ride['modal'] = (await pd.evaluate("(document.querySelector('.modal')||{}).innerText||''"))[:80].replace('\n', ' ')
    t = await pd.evaluate("document.body.innerText")
    if re.search(r'heavy', t, re.I) or any(nn and nn[:40] in t for nn in notes2): leaks2.append('ch3 ride demo')
    await ctxd.close()
    out.append(f"CH3 DEMO checkride SHOW ANSWER: {demo_ride}")
    out.append(f"CH3 HEAVY notes in data: {len(notes2)}; ride runs checked: {rides2}; student/Demo-visible leaks: {leaks2 or 0}")
    if leaks2: errs.append('ch3 heavy leaks ' + str(leaks2))
    # ---------------- Chapter IV (v1.5) ----------------
    ch4 = []
    for n in [1, 2, 3, 4]:
        await pg.goto(BASE + f'chapters/ch4/f{n}/index.html#story'); await pg.wait_for_timeout(300)
        k = await pg.evaluate("document.querySelectorAll('.story-nav .dots i').length")
        for i in range(k - 1): await pg.click('[data-next]')
        await pg.click('[data-done]'); await pg.wait_for_timeout(250)
        res = []
        for m in ['M1', 'M2', 'M3', 'M4']:
            r_ = await pg.evaluate(f"(()=>{{const t=window.RTP_TOY_ENERGY; t.mission('{m}'); const x=t.solve(); return x && x.stars}})()")
            res.append(r_)
        await pg.evaluate("location.hash='field'"); await pg.wait_for_timeout(300)
        fs_ = await pg.evaluate(f"window.RTP_SURVEY_IV{n}.solve().stars")
        dn = await pg.evaluate(f"RTPStore.realDone(4,{n})")
        ch4.append(f"IV.{n} toy stars {res} survey {fs_} closed {dn}")
        if not all(x and x > 0 for x in res) or not fs_ or not dn: errs.append(f'IV.{n} demo solve did not pass: {res} {fs_} {dn}')
    out.append('CH4 FILES ' + ' | '.join(ch4))
    # Demo SHOW ANSWER / PLUG IN on Chapter IV console, survey and checkride; heavyNote never visible
    notes2 = await pg.evaluate("window.RTP_RIDE_CH4 ? RTP_RIDE_CH4.items.filter(i=>i.heavy).map(i=>i.heavyNote) : null")
    if notes2 is None:
        await pg.goto(BASE + 'chapters/ch4/ride.html'); await pg.wait_for_timeout(300)
        notes2 = await pg.evaluate("window.RTP_RIDE_CH4.items.filter(i=>i.heavy).map(i=>i.heavyNote)")
    leaks2 = []
    ctxd = await b.new_context(viewport={'width': 1180, 'height': 820}, service_workers='block'); await ctxd.add_init_script("sessionStorage.setItem('rtp.mode','demo')")
    pd = await ctxd.new_page(); ed = []; pd.on('pageerror', lambda e: ed.append(str(e)[:150]))
    demo_res = []
    for u, tab in [('chapters/ch4/f1/index.html', 'toy'), ('chapters/ch4/f3/index.html', 'toy'), ('chapters/ch4/f1/index.html', 'field'), ('chapters/ch4/f4/index.html', 'field')]:
        await pd.goto(BASE + u); await pd.evaluate(f"location.hash='{tab}'"); await pd.wait_for_timeout(400)
        btn = pd.locator('[data-demo-solve]')
        vis = await btn.count() and await btn.first.is_visible()
        if vis:
            await btn.first.click(); await pd.wait_for_timeout(400)
            plug = pd.locator('.modal [data-plug], .modal button:has-text("PLUG IN")')
            if await plug.count():
                await plug.first.click(); await pd.wait_for_timeout(400)
            txt = await pd.evaluate("(document.querySelector('.modal')||{}).innerText||''")
            fb_ = await pd.evaluate("([...document.querySelectorAll('.feedback')].filter(e=>e.offsetParent!==null).pop()||{}).textContent||''")
            demo_res.append(f"{u.split('/')[2]} {tab}: button shown, modal {len(txt)} chars, feedback {fb_[:50]!r}")
            await pd.keyboard.press('Escape')
        else:
            demo_res.append(f"{u.split('/')[2]} {tab}: SHOW ANSWER button missing"); errs.append('demo solve button missing ' + u + '#' + tab)
    out.append('CH4 DEMO SHOW ANSWER / PLUG IN: ' + ' | '.join(demo_res) + f' errs {ed}')
    errs.extend(ed)
    await ctxd.close()
    for u in CH4_PAGES:
        await pg.goto(BASE + u); await pg.wait_for_timeout(250)
        t = await pg.evaluate("document.body.innerText")
        if re.search(r'heavy', t, re.I) or any(nn and nn[:40] in t for nn in notes2): leaks2.append(u)
    await pg.goto(BASE + 'chapters/ch4/ride.html'); await pg.wait_for_timeout(200)
    await pg.evaluate("[1,2,3].forEach(t=>RTPStore.setRide(4,t,{score:99,pass:true,perfect:true}))")
    rides2 = 0; demo_ride = None
    for tier in [1, 2, 3, 4]:
        for seed in range(1, 9):
            await pg.goto(BASE + 'chapters/ch4/ride.html'); await pg.wait_for_timeout(150)
            ok = await pg.evaluate(f"(()=>{{RTP_RIDE.start({tier},{seed},{{noSplash:true}}); const st=RTP_RIDE.state(); if(!st) return 'locked'; let txt=''; for(let i=0;i<st.n;i++){{txt+=document.body.innerText; RTP_RIDE.solveCurrent(); txt+=document.body.innerText; RTP_RIDE.next();}} return txt}})()")
            if ok == 'locked': leaks2.append(f'ch4 ride t{tier} s{seed} LOCKED (not checked)'); continue
            rides2 += 1
            if re.search(r'heavy', ok, re.I) or any(nn and nn[:40] in ok for nn in notes2): leaks2.append(f'ch4 ride t{tier} s{seed}')
    ctxd = await b.new_context(viewport={'width': 1180, 'height': 820}, service_workers='block'); await ctxd.add_init_script("sessionStorage.setItem('rtp.mode','demo')")
    pd = await ctxd.new_page()
    await pd.goto(BASE + 'chapters/ch4/ride.html'); await pd.wait_for_timeout(300)
    await pd.evaluate("RTP_RIDE.start(1,3,{noSplash:true})"); await pd.wait_for_timeout(300)
    btn = pd.locator('[data-demo-solve]')
    demo_ride = {'button': bool(await btn.count() and await btn.first.is_visible())}
    if demo_ride['button']:
        await btn.first.click(); await pd.wait_for_timeout(400)
        demo_ride['modal'] = (await pd.evaluate("(document.querySelector('.modal')||{}).innerText||''"))[:80].replace('\n', ' ')
    t = await pd.evaluate("document.body.innerText")
    if re.search(r'heavy', t, re.I) or any(nn and nn[:40] in t for nn in notes2): leaks2.append('ch4 ride demo')
    await ctxd.close()
    out.append(f"CH4 DEMO checkride SHOW ANSWER: {demo_ride}")
    out.append(f"CH4 HEAVY notes in data: {len(notes2)}; ride runs checked: {rides2}; student/Demo-visible leaks: {leaks2 or 0}")
    if leaks2: errs.append('ch4 heavy leaks ' + str(leaks2))
    # ---------------- Chapter V (v1.6) ----------------
    ch5 = []
    for n in [1, 2, 3, 4]:
        await pg.goto(BASE + f'chapters/ch5/f{n}/index.html#story'); await pg.wait_for_timeout(300)
        k = await pg.evaluate("document.querySelectorAll('.story-nav .dots i').length")
        for i in range(k - 1): await pg.click('[data-next]')
        await pg.click('[data-done]'); await pg.wait_for_timeout(250)
        res = []
        for m in ['M1', 'M2', 'M3', 'M4']:
            r_ = await pg.evaluate(f"(()=>{{const t=window.RTP_TOY_THERMOSTAT; t.mission('{m}'); const x=t.solve(); return x && x.stars}})()")
            res.append(r_)
        await pg.evaluate("location.hash='field'"); await pg.wait_for_timeout(300)
        fs_ = await pg.evaluate(f"window.RTP_SURVEY_V{n}.solve().stars")
        dn = await pg.evaluate(f"RTPStore.realDone(5,{n})")
        ch5.append(f"V.{n} toy stars {res} survey {fs_} closed {dn}")
        if not all(x and x > 0 for x in res) or not fs_ or not dn: errs.append(f'V.{n} demo solve did not pass: {res} {fs_} {dn}')
    out.append('CH5 FILES ' + ' | '.join(ch5))
    # Demo SHOW ANSWER / PLUG IN on Chapter IV console, survey and checkride; heavyNote never visible
    notes2 = await pg.evaluate("window.RTP_RIDE_CH5 ? RTP_RIDE_CH5.items.filter(i=>i.heavy).map(i=>i.heavyNote) : null")
    if notes2 is None:
        await pg.goto(BASE + 'chapters/ch5/ride.html'); await pg.wait_for_timeout(300)
        notes2 = await pg.evaluate("window.RTP_RIDE_CH5.items.filter(i=>i.heavy).map(i=>i.heavyNote)")
    leaks2 = []
    ctxd = await b.new_context(viewport={'width': 1180, 'height': 820}, service_workers='block'); await ctxd.add_init_script("sessionStorage.setItem('rtp.mode','demo')")
    pd = await ctxd.new_page(); ed = []; pd.on('pageerror', lambda e: ed.append(str(e)[:150]))
    demo_res = []
    for u, tab in [('chapters/ch5/f1/index.html', 'toy'), ('chapters/ch5/f3/index.html', 'toy'), ('chapters/ch5/f1/index.html', 'field'), ('chapters/ch5/f4/index.html', 'field')]:
        await pd.goto(BASE + u); await pd.evaluate(f"location.hash='{tab}'"); await pd.wait_for_timeout(400)
        btn = pd.locator('[data-demo-solve]')
        vis = await btn.count() and await btn.first.is_visible()
        if vis:
            await btn.first.click(); await pd.wait_for_timeout(400)
            plug = pd.locator('.modal [data-plug], .modal button:has-text("PLUG IN")')
            if await plug.count():
                await plug.first.click(); await pd.wait_for_timeout(400)
            txt = await pd.evaluate("(document.querySelector('.modal')||{}).innerText||''")
            fb_ = await pd.evaluate("([...document.querySelectorAll('.feedback')].filter(e=>e.offsetParent!==null).pop()||{}).textContent||''")
            demo_res.append(f"{u.split('/')[2]} {tab}: button shown, modal {len(txt)} chars, feedback {fb_[:50]!r}")
            await pd.keyboard.press('Escape')
        else:
            demo_res.append(f"{u.split('/')[2]} {tab}: SHOW ANSWER button missing"); errs.append('demo solve button missing ' + u + '#' + tab)
    out.append('CH5 DEMO SHOW ANSWER / PLUG IN: ' + ' | '.join(demo_res) + f' errs {ed}')
    errs.extend(ed)
    await ctxd.close()
    for u in CH5_PAGES:
        await pg.goto(BASE + u); await pg.wait_for_timeout(250)
        t = await pg.evaluate("document.body.innerText")
        if re.search(r'heavy', t, re.I) or any(nn and nn[:40] in t for nn in notes2): leaks2.append(u)
    await pg.goto(BASE + 'chapters/ch5/ride.html'); await pg.wait_for_timeout(200)
    await pg.evaluate("[1,2,3].forEach(t=>RTPStore.setRide(5,t,{score:99,pass:true,perfect:true}))")
    rides2 = 0; demo_ride = None
    for tier in [1, 2, 3, 4]:
        for seed in range(1, 9):
            await pg.goto(BASE + 'chapters/ch5/ride.html'); await pg.wait_for_timeout(150)
            ok = await pg.evaluate(f"(()=>{{RTP_RIDE.start({tier},{seed},{{noSplash:true}}); const st=RTP_RIDE.state(); if(!st) return 'locked'; let txt=''; for(let i=0;i<st.n;i++){{txt+=document.body.innerText; RTP_RIDE.solveCurrent(); txt+=document.body.innerText; RTP_RIDE.next();}} return txt}})()")
            if ok == 'locked': leaks2.append(f'ch5 ride t{tier} s{seed} LOCKED (not checked)'); continue
            rides2 += 1
            if re.search(r'heavy', ok, re.I) or any(nn and nn[:40] in ok for nn in notes2): leaks2.append(f'ch5 ride t{tier} s{seed}')
    ctxd = await b.new_context(viewport={'width': 1180, 'height': 820}, service_workers='block'); await ctxd.add_init_script("sessionStorage.setItem('rtp.mode','demo')")
    pd = await ctxd.new_page()
    await pd.goto(BASE + 'chapters/ch5/ride.html'); await pd.wait_for_timeout(300)
    await pd.evaluate("RTP_RIDE.start(1,3,{noSplash:true})"); await pd.wait_for_timeout(300)
    btn = pd.locator('[data-demo-solve]')
    demo_ride = {'button': bool(await btn.count() and await btn.first.is_visible())}
    if demo_ride['button']:
        await btn.first.click(); await pd.wait_for_timeout(400)
        demo_ride['modal'] = (await pd.evaluate("(document.querySelector('.modal')||{}).innerText||''"))[:80].replace('\n', ' ')
    t = await pd.evaluate("document.body.innerText")
    if re.search(r'heavy', t, re.I) or any(nn and nn[:40] in t for nn in notes2): leaks2.append('ch5 ride demo')
    await ctxd.close()
    out.append(f"CH5 DEMO checkride SHOW ANSWER: {demo_ride}")
    out.append(f"CH5 HEAVY notes in data: {len(notes2)}; ride runs checked: {rides2}; student/Demo-visible leaks: {leaks2 or 0}")
    if leaks2: errs.append('ch5 heavy leaks ' + str(leaks2))
    # ---------------- Chapter VI (v1.8) ----------------
    ch6 = []
    for n in [1, 2, 3, 4]:
        await pg.goto(BASE + f'chapters/ch6/f{n}/index.html#story'); await pg.wait_for_timeout(300)
        k = await pg.evaluate("document.querySelectorAll('.story-nav .dots i').length")
        for i in range(k - 1): await pg.click('[data-next]')
        await pg.click('[data-done]'); await pg.wait_for_timeout(250)
        res = []
        for m in ['M1', 'M2', 'M3', 'M4']:
            r_ = await pg.evaluate(f"(()=>{{const t=window.RTP_TOY_LEDGER; t.mission('{m}'); const x=t.solve(); return x && x.stars}})()")
            res.append(r_)
        await pg.evaluate("location.hash='field'"); await pg.wait_for_timeout(300)
        fs_ = await pg.evaluate(f"window.RTP_SURVEY_VI{n}.solve().stars")
        dn = await pg.evaluate(f"RTPStore.realDone(6,{n})")
        ch6.append(f"VI.{n} toy stars {res} survey {fs_} closed {dn}")
        if not all(x and x > 0 for x in res) or not fs_ or not dn: errs.append(f'VI.{n} demo solve did not pass: {res} {fs_} {dn}')
    out.append('CH6 FILES ' + ' | '.join(ch6))
    # Demo SHOW ANSWER / PLUG IN on Chapter IV console, survey and checkride; heavyNote never visible
    notes2 = await pg.evaluate("window.RTP_RIDE_CH6 ? RTP_RIDE_CH6.items.filter(i=>i.heavy).map(i=>i.heavyNote) : null")
    if notes2 is None:
        await pg.goto(BASE + 'chapters/ch6/ride.html'); await pg.wait_for_timeout(300)
        notes2 = await pg.evaluate("window.RTP_RIDE_CH6.items.filter(i=>i.heavy).map(i=>i.heavyNote)")
    leaks2 = []
    ctxd = await b.new_context(viewport={'width': 1180, 'height': 820}, service_workers='block'); await ctxd.add_init_script("sessionStorage.setItem('rtp.mode','demo')")
    pd = await ctxd.new_page(); ed = []; pd.on('pageerror', lambda e: ed.append(str(e)[:150]))
    demo_res = []
    for u, tab in [('chapters/ch6/f1/index.html', 'toy'), ('chapters/ch6/f3/index.html', 'toy'), ('chapters/ch6/f1/index.html', 'field'), ('chapters/ch6/f4/index.html', 'field')]:
        await pd.goto(BASE + u); await pd.evaluate(f"location.hash='{tab}'"); await pd.wait_for_timeout(400)
        btn = pd.locator('[data-demo-solve]')
        vis = await btn.count() and await btn.first.is_visible()
        if vis:
            await btn.first.click(); await pd.wait_for_timeout(400)
            plug = pd.locator('.modal [data-plug], .modal button:has-text("PLUG IN")')
            if await plug.count():
                await plug.first.click(); await pd.wait_for_timeout(400)
            txt = await pd.evaluate("(document.querySelector('.modal')||{}).innerText||''")
            fb_ = await pd.evaluate("([...document.querySelectorAll('.feedback')].filter(e=>e.offsetParent!==null).pop()||{}).textContent||''")
            demo_res.append(f"{u.split('/')[2]} {tab}: button shown, modal {len(txt)} chars, feedback {fb_[:50]!r}")
            await pd.keyboard.press('Escape')
        else:
            demo_res.append(f"{u.split('/')[2]} {tab}: SHOW ANSWER button missing"); errs.append('demo solve button missing ' + u + '#' + tab)
    out.append('CH6 DEMO SHOW ANSWER / PLUG IN: ' + ' | '.join(demo_res) + f' errs {ed}')
    errs.extend(ed)
    await ctxd.close()
    for u in CH6_PAGES:
        await pg.goto(BASE + u); await pg.wait_for_timeout(250)
        t = await pg.evaluate("document.body.innerText")
        if re.search(r'heavy', t, re.I) or any(nn and nn[:40] in t for nn in notes2): leaks2.append(u)
    await pg.goto(BASE + 'chapters/ch6/ride.html'); await pg.wait_for_timeout(200)
    await pg.evaluate("[1,2,3].forEach(t=>RTPStore.setRide(6,t,{score:99,pass:true,perfect:true}))")
    rides2 = 0; demo_ride = None
    for tier in [1, 2, 3, 4]:
        for seed in range(1, 9):
            await pg.goto(BASE + 'chapters/ch6/ride.html'); await pg.wait_for_timeout(150)
            ok = await pg.evaluate(f"(()=>{{RTP_RIDE.start({tier},{seed},{{noSplash:true}}); const st=RTP_RIDE.state(); if(!st) return 'locked'; let txt=''; for(let i=0;i<st.n;i++){{txt+=document.body.innerText; RTP_RIDE.solveCurrent(); txt+=document.body.innerText; RTP_RIDE.next();}} return txt}})()")
            if ok == 'locked': leaks2.append(f'ch6 ride t{tier} s{seed} LOCKED (not checked)'); continue
            rides2 += 1
            if re.search(r'heavy', ok, re.I) or any(nn and nn[:40] in ok for nn in notes2): leaks2.append(f'ch6 ride t{tier} s{seed}')
    ctxd = await b.new_context(viewport={'width': 1180, 'height': 820}, service_workers='block'); await ctxd.add_init_script("sessionStorage.setItem('rtp.mode','demo')")
    pd = await ctxd.new_page()
    await pd.goto(BASE + 'chapters/ch6/ride.html'); await pd.wait_for_timeout(300)
    await pd.evaluate("RTP_RIDE.start(1,3,{noSplash:true})"); await pd.wait_for_timeout(300)
    btn = pd.locator('[data-demo-solve]')
    demo_ride = {'button': bool(await btn.count() and await btn.first.is_visible())}
    if demo_ride['button']:
        await btn.first.click(); await pd.wait_for_timeout(400)
        demo_ride['modal'] = (await pd.evaluate("(document.querySelector('.modal')||{}).innerText||''"))[:80].replace('\n', ' ')
    t = await pd.evaluate("document.body.innerText")
    if re.search(r'heavy', t, re.I) or any(nn and nn[:40] in t for nn in notes2): leaks2.append('ch6 ride demo')
    await ctxd.close()
    out.append(f"CH6 DEMO checkride SHOW ANSWER: {demo_ride}")
    out.append(f"CH6 HEAVY notes in data: {len(notes2)}; ride runs checked: {rides2}; student/Demo-visible leaks: {leaks2 or 0}")
    if leaks2: errs.append('ch6 heavy leaks ' + str(leaks2))
    # ---------------- Chapter VII (v1.9) ----------------
    ch7 = []
    for n in [1, 2, 3, 4]:
        await pg.goto(BASE + f'chapters/ch7/f{n}/index.html#story'); await pg.wait_for_timeout(300)
        k = await pg.evaluate("document.querySelectorAll('.story-nav .dots i').length")
        for i in range(k - 1): await pg.click('[data-next]')
        await pg.click('[data-done]'); await pg.wait_for_timeout(250)
        res = []
        for m in ['M1', 'M2', 'M3', 'M4']:
            r_ = await pg.evaluate(f"(()=>{{const t=window.RTP_SPIN; t.mission('{m}'); const x=t.solve(); return x && x.stars}})()")
            res.append(r_)
        await pg.evaluate("location.hash='field'"); await pg.wait_for_timeout(300)
        fs_ = await pg.evaluate(f"window.RTP_SURVEY_VII{n}.solve().stars")
        dn = await pg.evaluate(f"RTPStore.realDone(7,{n})")
        ch7.append(f"VII.{n} toy stars {res} survey {fs_} closed {dn}")
        if not all(x and x > 0 for x in res) or not fs_ or not dn: errs.append(f'VII.{n} demo solve did not pass: {res} {fs_} {dn}')
    out.append('CH7 FILES ' + ' | '.join(ch7))
    # Demo SHOW ANSWER / PLUG IN on Chapter IV console, survey and checkride; heavyNote never visible
    notes2 = await pg.evaluate("window.RTP_RIDE_CH7 ? RTP_RIDE_CH7.items.filter(i=>i.heavy).map(i=>i.heavyNote) : null")
    if notes2 is None:
        await pg.goto(BASE + 'chapters/ch7/ride.html'); await pg.wait_for_timeout(300)
        notes2 = await pg.evaluate("window.RTP_RIDE_CH7.items.filter(i=>i.heavy).map(i=>i.heavyNote)")
    leaks2 = []
    ctxd = await b.new_context(viewport={'width': 1180, 'height': 820}, service_workers='block'); await ctxd.add_init_script("sessionStorage.setItem('rtp.mode','demo')")
    pd = await ctxd.new_page(); ed = []; pd.on('pageerror', lambda e: ed.append(str(e)[:150]))
    demo_res = []
    for u, tab in [('chapters/ch7/f1/index.html', 'toy'), ('chapters/ch7/f3/index.html', 'toy'), ('chapters/ch7/f1/index.html', 'field'), ('chapters/ch7/f4/index.html', 'field')]:
        await pd.goto(BASE + u); await pd.evaluate(f"location.hash='{tab}'"); await pd.wait_for_timeout(400)
        btn = pd.locator('[data-demo-solve]')
        vis = await btn.count() and await btn.first.is_visible()
        if vis:
            await btn.first.click(); await pd.wait_for_timeout(400)
            plug = pd.locator('.modal [data-plug], .modal button:has-text("PLUG IN")')
            if await plug.count():
                await plug.first.click(); await pd.wait_for_timeout(400)
            txt = await pd.evaluate("(document.querySelector('.modal')||{}).innerText||''")
            fb_ = await pd.evaluate("([...document.querySelectorAll('.feedback')].filter(e=>e.offsetParent!==null).pop()||{}).textContent||''")
            demo_res.append(f"{u.split('/')[2]} {tab}: button shown, modal {len(txt)} chars, feedback {fb_[:50]!r}")
            await pd.keyboard.press('Escape')
        else:
            demo_res.append(f"{u.split('/')[2]} {tab}: SHOW ANSWER button missing"); errs.append('demo solve button missing ' + u + '#' + tab)
    out.append('CH7 DEMO SHOW ANSWER / PLUG IN: ' + ' | '.join(demo_res) + f' errs {ed}')
    errs.extend(ed)
    await ctxd.close()
    for u in CH7_PAGES:
        await pg.goto(BASE + u); await pg.wait_for_timeout(250)
        t = await pg.evaluate("document.body.innerText")
        if re.search(r'heavy', t, re.I) or any(nn and nn[:40] in t for nn in notes2): leaks2.append(u)
    await pg.goto(BASE + 'chapters/ch7/ride.html'); await pg.wait_for_timeout(200)
    await pg.evaluate("[1,2,3].forEach(t=>RTPStore.setRide(7,t,{score:99,pass:true,perfect:true}))")
    rides2 = 0; demo_ride = None
    for tier in [1, 2, 3, 4]:
        for seed in range(1, 9):
            await pg.goto(BASE + 'chapters/ch7/ride.html'); await pg.wait_for_timeout(150)
            ok = await pg.evaluate(f"(()=>{{RTP_RIDE.start({tier},{seed},{{noSplash:true}}); const st=RTP_RIDE.state(); if(!st) return 'locked'; let txt=''; for(let i=0;i<st.n;i++){{txt+=document.body.innerText; RTP_RIDE.solveCurrent(); txt+=document.body.innerText; RTP_RIDE.next();}} return txt}})()")
            if ok == 'locked': leaks2.append(f'ch7 ride t{tier} s{seed} LOCKED (not checked)'); continue
            rides2 += 1
            if re.search(r'heavy', ok, re.I) or any(nn and nn[:40] in ok for nn in notes2): leaks2.append(f'ch7 ride t{tier} s{seed}')
    ctxd = await b.new_context(viewport={'width': 1180, 'height': 820}, service_workers='block'); await ctxd.add_init_script("sessionStorage.setItem('rtp.mode','demo')")
    pd = await ctxd.new_page()
    await pd.goto(BASE + 'chapters/ch7/ride.html'); await pd.wait_for_timeout(300)
    await pd.evaluate("RTP_RIDE.start(1,3,{noSplash:true})"); await pd.wait_for_timeout(300)
    btn = pd.locator('[data-demo-solve]')
    demo_ride = {'button': bool(await btn.count() and await btn.first.is_visible())}
    if demo_ride['button']:
        await btn.first.click(); await pd.wait_for_timeout(400)
        demo_ride['modal'] = (await pd.evaluate("(document.querySelector('.modal')||{}).innerText||''"))[:80].replace('\n', ' ')
    t = await pd.evaluate("document.body.innerText")
    if re.search(r'heavy', t, re.I) or any(nn and nn[:40] in t for nn in notes2): leaks2.append('ch7 ride demo')
    await ctxd.close()
    out.append(f"CH7 DEMO checkride SHOW ANSWER: {demo_ride}")
    out.append(f"CH7 HEAVY notes in data: {len(notes2)}; ride runs checked: {rides2}; student/Demo-visible leaks: {leaks2 or 0}")
    if leaks2: errs.append('ch7 heavy leaks ' + str(leaks2))
    out.append(f"FLOW page errors: {errs}")
    await ctx.close(); return out
async def offline(b):
    out=[]; ctx=await b.new_context(viewport={'width':1180,'height':820}); pg=await ctx.new_page(); errs=[]
    extreq=set(); pg.on('request', lambda r: extreq.add(r.url) if ext(r.url) else None)
    pg.on('pageerror', lambda e: errs.append(str(e)[:150]))
    await pg.goto(BASE+'sw.js'); await pg.evaluate("Promise.all([caches.open('rtp-v1').then(c=>c.put('/old.txt', new Response('old'))),caches.open('rtp-v1.1').then(c=>c.put('/old2.txt', new Response('old'))),caches.open('rtp-v1.1.1').then(c=>c.put('/old3.txt', new Response('old')))])")
    await pg.goto(BASE+'index.html'); 
    await pg.evaluate("navigator.serviceWorker.ready.then(()=>true)")
    await pg.wait_for_timeout(2500)
    info=await pg.evaluate("async()=>{const ks=await caches.keys(); const c=await caches.open('%s'); const n=(await c.keys()).length; return {keys:ks,n, ctrl:!!navigator.serviceWorker.controller}}" % CACHE_NAME)
    if not info['ctrl']:
        await pg.reload(); await pg.wait_for_timeout(800)
        info['ctrl_after_reload']=await pg.evaluate("!!navigator.serviceWorker.controller")
    pre=await pg.evaluate("fetch('sw.js').then(r=>r.text())")
    PRE=re.findall(r'"([^"]+)"', pre.split('const PRE = [')[1].split('];')[0])
    missing=await pg.evaluate("""async(P)=>{const c=await caches.open('%s'); const m=[]; for(const u of P){ if(!(await c.match(new URL(u,location.href).href,{ignoreSearch:true}))) m.push(u);} return m}""".replace('%s', CACHE_NAME), PRE)
    out.append(f"OLD CACHES rtp-v1, rtp-v1.1 and rtp-v1.1.1 deleted on activate: {'rtp-v1' not in info['keys'] and 'rtp-v1.1' not in info['keys'] and 'rtp-v1.1.1' not in info['keys']} (keys {info['keys']})")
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

FONT_JS=r"""()=>{const out=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){
 const t=n.textContent.replace(/[\u200b\s]/g,''); if(!t) continue; const e=n.parentElement; if(!e||['SCRIPT','STYLE','NOSCRIPT'].includes(e.tagName)) continue;
 if(e.closest('.katex-mathml')) continue; const cs=getComputedStyle(e); if(cs.display==='none'||cs.visibility==='hidden') continue;
 if(e.closest('[hidden]')) continue; const rg=document.createRange(); rg.selectNodeContents(n); const r=rg.getBoundingClientRect(); if(r.width<1||r.height<1) continue;
 let hid=false; for(let x=e;x;x=x.parentElement){const c=getComputedStyle(x); if(c.display==='none'||c.visibility==='hidden'||parseFloat(c.opacity)===0){hid=true;break;}} if(hid) continue;
 const fs=parseFloat(cs.fontSize); if(fs<15.99) out.push([Math.round(fs*10)/10, e.tagName+'.'+String(e.className&&e.className.baseVal!==undefined?e.className.baseVal:e.className||''), n.textContent.trim().slice(0,24)]);}
 return out;}"""
WORDS_JS="""()=>{const t=document.body.innerText+' '+[...document.querySelectorAll('[aria-label],[title],[alt],[placeholder]')].map(e=>['aria-label','title','alt','placeholder'].map(a=>e.getAttribute(a)||'').join(' ')).join(' ');
 const bad=[]; const re=/avram|lesson|teaching|teacher|course|student|quiz|homework|classroom|grading/ig; let m; while((m=re.exec(t))) bad.push(t.slice(Math.max(0,m.index-30), m.index+30).split(String.fromCharCode(10)).join(' ')); return bad;}"""
EXTRA_PAGES=['chapters/ch1/f1/index.html#story','chapters/ch1/f2/index.html#story','chapters/ch1/f3/index.html#story','chapters/ch1/f4/index.html#story']
async def ui_checks(b):
    out=[]; fails=0; loads=0; minfs=99; small_total=0; word_total=0; land_hidden=True
    for mode in ['', 'demo', 'prof']:
        for w,h in [(1180,820),(1024,768),(1440,900),(1024,690),(1180,740),(768,1024)]:
            ctx=await b.new_context(viewport={'width':w,'height':h}, service_workers='block', has_touch=(w==768))
            if mode: await ctx.add_init_script("try{sessionStorage.setItem('rtp.mode','%s')}catch(e){}"%mode)
            pg=await ctx.new_page(); errs=[]
            pg.on('pageerror', lambda e: errs.append(str(e)[:150]))
            views=list(PAGES)
            for u in views:
                await pg.goto(BASE+u); await pg.wait_for_timeout(350); loads+=1
                if h>w:
                    # portrait viewports show the ROTATE TO LANDSCAPE overlay intentionally on top
                    rp=await pg.evaluate(ROTATE_JS)
                    if not rp['ok']: fails+=1; out.append(f"  ROTATE PROMPT missing {w}x{h} {u}")
                    fs=await pg.evaluate(FONT_JS); wd=await pg.evaluate(WORDS_JS)
                    for x in fs:
                        small_total+=1; fails+=1; out.append(f"  SMALL FONT {w}x{h} {mode or 'student'} {u}: {x}")
                    for x in wd:
                        word_total+=1; fails+=1; out.append(f"  BANNED WORD {w}x{h} {mode or 'student'} {u}: {x!r}")
                    continue
                # landscape: story panels walk every step
                steps=1
                if '#story' in u: steps=await pg.evaluate(STORY_LEN%u.split('/f')[1][0])
                for k in range(steps):
                    fs=await pg.evaluate(FONT_JS); wd=await pg.evaluate(WORDS_JS)
                    for x in fs:
                        small_total+=1; fails+=1; out.append(f"  SMALL FONT {w}x{h} {mode or 'student'} {u} step {k+1}: {x}")
                    for x in wd:
                        word_total+=1; fails+=1; out.append(f"  BANNED WORD {w}x{h} {mode or 'student'} {u} step {k+1}: {x!r}")
                    vis=await pg.evaluate("(()=>{const r=document.querySelector('.rotate');return r?getComputedStyle(r).display!=='none':false})()")
                    if vis: land_hidden=False; fails+=1; out.append(f"  ROTATE PROMPT visible in landscape {w}x{h} {u}")
                    if k<steps-1:
                        await pg.click('[data-next]'); await pg.wait_for_timeout(60)
                # overlays: notes, save/restore, demo prompt
                if u=='index.html':
                    for sel in ['[data-notes]', '[data-save]', '[data-demo-btn]']:
                        if mode and sel=='[data-demo-btn]': continue
                        try:
                            await pg.click(sel); await pg.wait_for_timeout(300); loads+=1
                            fs=await pg.evaluate(FONT_JS); wd=await pg.evaluate(WORDS_JS)
                            for x in fs: small_total+=1; fails+=1; out.append(f"  SMALL FONT {w}x{h} {mode or 'student'} {u} {sel}: {x}")
                            for x in wd: word_total+=1; fails+=1; out.append(f"  BANNED WORD {w}x{h} {mode or 'student'} {u} {sel}: {x!r}")
                            await pg.keyboard.press('Escape'); await pg.wait_for_timeout(150)
                            if await pg.query_selector('.modal-back'): await pg.evaluate("document.querySelectorAll('.modal-back').forEach(m=>m.remove())")
                        except Exception as ex:
                            fails+=1; out.append(f"  overlay {sel} error {str(ex)[:100]}")
            if errs: fails+=1; out.append(f"  page errors {w}x{h} {mode or 'student'}: {errs[:3]}")
            await ctx.close()
    out.insert(0, f"UI CHECKS (min 16px font on every visible text incl. KaTeX glyphs, no Avram/school words, portrait rotate prompt): {loads} loads, failures {fails}; small-font hits {small_total}; banned-word hits {word_total}; rotate prompt hidden in landscape: {land_hidden}")
    return out, fails
async def main():
    global rc
    rc=0
    which=sys.argv[1:] or ['sweep','flows','offline']
    async with async_playwright() as p:
        b=await p.chromium.launch()
        # v1.12: the v1.11 Hub intro splash auto-opens on a fresh first visit and covers the Hub buttons.
        # These checks test the Hub and later pages, so start every context as a returning visitor (introSeen).
        # The intro itself is tested in tests/qa_flow.py (INTRO checks).
        _new_context=b.new_context
        async def _seen_context(*a, **k):
            ctx=await _new_context(*a, **k)
            await ctx.add_init_script("try{var d=JSON.parse(localStorage.getItem('rtp.v1')||'null')||{v:1,ch:{}};d.introSeen=true;localStorage.setItem('rtp.v1',JSON.stringify(d))}catch(e){}")
            return ctx
        b.new_context=_seen_context
        if 'sweep' in which:
            i1,e1,l1=await sweep(b,'',PAGES,True)
            i2,e2,l2=await sweep(b,'prof',['index.html','admin/index.html','chapters/ch1/f3/index.html#toy','chapters/ch1/ride.html','deck/index.html','chapters/ch2/f2/index.html#toy','chapters/ch2/f1/index.html#field','chapters/ch2/ride.html','chapters/ch3/f2/index.html#toy','chapters/ch3/f1/index.html#field','chapters/ch3/ride.html','chapters/ch4/f2/index.html#toy','chapters/ch4/f4/index.html#field','chapters/ch4/ride.html','chapters/ch5/f2/index.html#toy','chapters/ch5/f4/index.html#field','chapters/ch5/ride.html','chapters/ch6/f2/index.html#toy','chapters/ch6/f4/index.html#field','chapters/ch6/ride.html'],True)
            i3,e3,l3=await sweep(b,'demo',['index.html','chapters/ch1/index.html','chapters/ch1/ride.html','chapters/ch2/index.html','chapters/ch2/f3/index.html#toy','chapters/ch2/ride.html','chapters/ch3/index.html','chapters/ch3/f1/index.html#field','chapters/ch3/ride.html','chapters/ch4/index.html','chapters/ch4/f1/index.html#toy','chapters/ch4/f4/index.html#field','chapters/ch4/ride.html','chapters/ch5/index.html','chapters/ch5/f1/index.html#toy','chapters/ch5/f4/index.html#field','chapters/ch5/ride.html','chapters/ch6/index.html','chapters/ch6/f1/index.html#toy','chapters/ch6/f4/index.html#field','chapters/ch6/ride.html'],False)
            print(f"SWEEP page loads: {l1+l2+l3} ({len(PAGES)} student pages incl. Chapters II, III, IV, V, VI and VII + 17 prof + 17 demo, x4 viewports)")
            print("SWEEP issues:", len(i1+i2+i3)); [print('  '+x) for x in (i1+i2+i3)]
            print("SWEEP external requests:", sorted(e1|e2|e3) or 0)
        if 'storyfit' in which:
            print('STORYFIT (header, tab row, art bottom edge, every dialogue line, prev/next, counter all inside the viewport; no page scroll):')
            for mode in ['','prof']:
                for x in await storyfit(b, VPS+RED, mode): print(x)
        if 'uichecks' in which:
            o,f=await ui_checks(b)
            for x in o: print(x)
            if f: rc=1
        if 'demopass' in which:
            for x in await demopass(b): print(x)
        if 'flows' in which:
            for x in await flows(b): print(x)
        if 'offline' in which:
            for x in await offline(b): print(x)
        await b.close()
    sys.exit(rc)
asyncio.run(main())
