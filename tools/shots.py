#!/usr/bin/env python3
"""Screenshot the key screens at iPad sizes for the visual review (look at each once).
   RTP_BASE=http://127.0.0.1:18931/ python3 tools/shots.py OUTDIR      (serve the site first: python3 -m http.server 18931)"""
import asyncio, os, sys
from playwright.async_api import async_playwright
B = os.environ.get('RTP_BASE', 'http://127.0.0.1:18931/'); O = (sys.argv[1] if len(sys.argv) > 1 else '/tmp/rtp-shots').rstrip('/') + '/'
os.makedirs(O, exist_ok=True)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for w, h in [(1024, 768), (768, 1024)]:
            t = '%dx%d' % (w, h)
            ctx = await b.new_context(viewport={'width': w, 'height': h}, service_workers='block', has_touch=True); pg = await ctx.new_page(); errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)[:100]))
            async def go(u, name, act=None):
                await pg.goto(B + u); await pg.wait_for_timeout(500)
                if act: await act()
                await pg.wait_for_timeout(300); await pg.screenshot(path=O + '%s-%s.png' % (name, t))
            await go('chapters/ch1/f1/index.html#story', 'story-step1')
            async def step4():
                for _ in range(4): await pg.click('[data-next]')
            await go('chapters/ch1/f1/index.html#story', 'story-step5', step4)
            await go('chapters/ch1/f2/index.html#toy', 'toy-f2')
            await go('chapters/ch1/f3/index.html#code', 'manual-f3')
            await go('chapters/ch1/f3/index.html#field', 'field-survey-f3')
            await go('chapters/ch1/f1/index.html#log', 'firmware-notes-f1')
            await go('index.html', 'hub'); await go('chapters/ch1/index.html', 'chapter1'); await go('toys.html', 'toys-index')
            async def ride():
                await pg.click('[data-tier="1"]'); await pg.wait_for_timeout(250)
                if await pg.query_selector('.splash .skip'): await pg.click('.splash .skip')
            await go('chapters/ch1/ride.html', 'checkride-q', ride)
            print(t, 'page errors:', errs); await ctx.close()
        await b.close()
asyncio.run(main())
