
import asyncio, json, sys
from playwright.async_api import async_playwright
import os
BASE=os.environ.get('RTP_BASE','http://127.0.0.1:18931/')
PAGES=['index.html','toys.html','checkrides.html','chapters/ch1/index.html','chapters/ch1/f1/index.html#story','chapters/ch1/f1/index.html#toy','chapters/ch1/f2/index.html#toy','chapters/ch1/f3/index.html#toy','chapters/ch1/f4/index.html#toy','chapters/ch1/f1/index.html#field','chapters/ch1/f2/index.html#field','chapters/ch1/f3/index.html#field','chapters/ch1/f4/index.html#field','chapters/ch1/f2/index.html#code','chapters/ch1/f4/index.html#log','chapters/ch1/ride.html','deck/index.html','archive/index.html','archive/record.html?id=CS1-1','admin/index.html','chapters/ch2/index.html','chapters/ch2/f1/index.html#story','chapters/ch2/f2/index.html#story','chapters/ch2/f3/index.html#story','chapters/ch2/f4/index.html#story','chapters/ch2/f1/index.html#toy','chapters/ch2/f2/index.html#toy','chapters/ch2/f3/index.html#toy','chapters/ch2/f4/index.html#toy','chapters/ch2/f1/index.html#field','chapters/ch2/f2/index.html#field','chapters/ch2/f3/index.html#field','chapters/ch2/f4/index.html#field','chapters/ch2/f2/index.html#code','chapters/ch2/f4/index.html#log','chapters/ch2/ride.html','archive/record.html?id=CS2-1','chapters/ch3/index.html','chapters/ch3/f1/index.html#story','chapters/ch3/f2/index.html#story','chapters/ch3/f3/index.html#story','chapters/ch3/f4/index.html#story','chapters/ch3/f1/index.html#toy','chapters/ch3/f2/index.html#toy','chapters/ch3/f3/index.html#toy','chapters/ch3/f4/index.html#toy','chapters/ch3/f1/index.html#field','chapters/ch3/f2/index.html#field','chapters/ch3/f3/index.html#field','chapters/ch3/f4/index.html#field','chapters/ch3/f2/index.html#code','chapters/ch3/f4/index.html#log','chapters/ch3/ride.html','archive/record.html?id=CS3-1','chapters/ch4/index.html','chapters/ch4/f1/index.html#story','chapters/ch4/f2/index.html#story','chapters/ch4/f3/index.html#story','chapters/ch4/f4/index.html#story','chapters/ch4/f1/index.html#toy','chapters/ch4/f2/index.html#toy','chapters/ch4/f3/index.html#toy','chapters/ch4/f4/index.html#toy','chapters/ch4/f1/index.html#field','chapters/ch4/f2/index.html#field','chapters/ch4/f3/index.html#field','chapters/ch4/f4/index.html#field','chapters/ch4/f2/index.html#code','chapters/ch4/f4/index.html#log','chapters/ch4/ride.html','archive/record.html?id=CS4-1','archive/record.html?id=CS4-3','chapters/ch5/index.html','chapters/ch5/f1/index.html#story','chapters/ch5/f2/index.html#story','chapters/ch5/f3/index.html#story','chapters/ch5/f4/index.html#story','chapters/ch5/f1/index.html#toy','chapters/ch5/f2/index.html#toy','chapters/ch5/f3/index.html#toy','chapters/ch5/f4/index.html#toy','chapters/ch5/f1/index.html#field','chapters/ch5/f4/index.html#field','chapters/ch5/f2/index.html#code','chapters/ch5/f4/index.html#log','chapters/ch5/ride.html','archive/record.html?id=CS5-1','archive/record.html?id=CS5-3','chapters/ch6/index.html','chapters/ch6/f1/index.html#story','chapters/ch6/f2/index.html#story','chapters/ch6/f3/index.html#story','chapters/ch6/f4/index.html#story','chapters/ch6/f1/index.html#toy','chapters/ch6/f2/index.html#toy','chapters/ch6/f3/index.html#toy','chapters/ch6/f4/index.html#toy','chapters/ch6/f1/index.html#field','chapters/ch6/f4/index.html#field','chapters/ch6/f2/index.html#code','chapters/ch6/f4/index.html#log','chapters/ch6/ride.html','archive/record.html?id=CS6-1','archive/record.html?id=CS6-3']
VPS=[(768,1024),(1024,768),(1180,820),(1440,900)]
async def main():
    out=[]
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for w,h in VPS:
            ctx=await b.new_context(viewport={'width':w,'height':h}, service_workers='block')
            pg=await ctx.new_page(); errs=[]
            pg.on('pageerror', lambda e: errs.append('PAGEERR '+str(e)))
            pg.on('console', lambda m: errs.append('CONSOLE '+m.text) if m.type=='error' else None)
            pg.on('requestfailed', lambda r: errs.append('REQFAIL '+r.url))
            for u in PAGES:
                n0=len(errs)
                await pg.goto(BASE+u); await pg.wait_for_timeout(350)
                r=await pg.evaluate("()=>({ov:document.documentElement.scrollWidth-document.documentElement.clientWidth, kerr:document.querySelectorAll('.katex-error').length, small:[...document.querySelectorAll('button,a.btn,select,input')].filter(e=>{const b=e.getBoundingClientRect();return b.width>0&&b.height>0&&(b.height<44)&&getComputedStyle(e).display!=='none'&&e.type!=='range'&&e.type!=='checkbox'&&e.type!=='radio'}).map(e=>(e.tagName+':'+(e.textContent||e.getAttribute('aria-label')||'').trim().slice(0,20)+':'+Math.round(e.getBoundingClientRect().height))).slice(0,4)})")
                if r['ov']>0 or r['kerr'] or len(errs)>n0 or r['small']:
                    out.append(f"{w}x{h} {u} ov={r['ov']} kerr={r['kerr']} small={r['small']} errs={errs[n0:][:3]}")
            await ctx.close()
        await b.close()
    print('\n'.join(out) if out else 'ALL CLEAN')
asyncio.run(main())
