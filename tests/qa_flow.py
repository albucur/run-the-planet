
import asyncio, json
from playwright.async_api import async_playwright
import os
BASE=os.environ.get('RTP_BASE','http://127.0.0.1:18931/')
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); ctx=await b.new_context(viewport={'width':1024,'height':768}, service_workers='block'); pg=await ctx.new_page(); errs=[]
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('dialog', lambda d: asyncio.ensure_future(d.accept()))
        await pg.goto(BASE+'index.html'); await pg.wait_for_timeout(300)
        print('hub gauges', await pg.evaluate("document.querySelectorAll('.gauge').length"), await pg.evaluate("document.querySelector('[data-gauge=\"1\"] .gstate').textContent"))
        for n in [1,2,3,4]:
            await pg.goto(BASE+f'chapters/ch1/f{n}/index.html#story'); await pg.wait_for_timeout(300)
            cnt=await pg.evaluate("document.querySelectorAll('.story-nav .dots i').length")
            for i in range(cnt-1): await pg.click('[data-next]')
            await pg.click('[data-done]'); await pg.wait_for_timeout(200)
            tab=await pg.evaluate("RTPLesson.current()")
            res=[]
            for m in ['M1','M2','M3','M4']:
                r=await pg.evaluate(f"(()=>{{const t=window.RTP_TOY_COOLING&&RTPToys&&{n}<=2?window.RTP_TOY_COOLING:window.RTP_TOY_HALFLIFE; t.mission('{m}'); const x=t.solve(); return JSON.stringify(x)}})()")
                res.append(r[:60])
            await pg.evaluate("location.hash='field'"); await pg.wait_for_timeout(300)
            fr=await pg.evaluate(f"JSON.stringify(window.RTP_SURVEY_I{n}.solve())")
            st=await pg.evaluate(f"JSON.stringify({{done:RTPStore.realDone(1,{n}), need:RTPStore.need(1,{n})}})")
            print(f'I.{n}', 'after story tab=',tab, 'toy', res, 'field', fr, st)
        await pg.goto(BASE+'chapters/ch1/f4/index.html#log'); await pg.wait_for_timeout(300)
        print('stable card', await pg.evaluate("(document.querySelector('[data-stable]')||{}).textContent.slice(0,80)"))
        await pg.goto(BASE+'chapters/ch1/f2/index.html#code'); await pg.wait_for_timeout(300)
        print('deck tab cards', await pg.evaluate("document.querySelectorAll('.mcard').length"), 'enc', await pg.evaluate("document.querySelectorAll('.mcard.enc').length"))
        await pg.goto(BASE+'chapters/ch1/ride.html'); await pg.wait_for_timeout(300)
        # splash skip at frame 0
        await pg.evaluate("void RTP_SPLASH.play(1)"); s0=await pg.evaluate("RTP_SPLASH.state()"); await pg.click('.splash .skip'); s1=await pg.evaluate("RTP_SPLASH.state()")
        print('splash', s0, s1)
        # guard check over seeds
        bad=await pg.evaluate("(()=>{let bad=0;for(let s=1;s<=300;s++){for(let t=1;t<=4;t++){const d=RTP_RIDE.draw(t,s);const N=d.filter(x=>x.nc==='N').length,C=d.length-N,A=d.filter(x=>x.fmt==='argue').length; if(t<4?(N<1||C<1):A<1) bad++;}}return bad})()")
        print('guard violations over 300 seeds x4 tiers:', bad)
        for t in [1,2,3,4]:
            for seed in [11,12,13]:
                await pg.evaluate(f"RTP_RIDE.start({t},{seed},{{noSplash:true}})")
                st=await pg.evaluate("RTP_RIDE.state()")
                if st is None: print('tier',t,'locked'); break
                for i in range(st['n']):
                    await pg.evaluate("RTP_RIDE.solveCurrent()"); await pg.evaluate("RTP_RIDE.next()")
                st=await pg.evaluate("RTP_RIDE.state()")
                print('tier',t,'seed',seed,st['ids'],[round(c,2) for c in st['credits']],st['result'])
        print('certified', await pg.evaluate("RTPStore.certified(1)"), 'T4 unlocked', await pg.evaluate("RTPStore.rideUnlocked(1,4)"))
        # wrong unit test
        await pg.evaluate("RTP_RIDE.start(1,5,{noSplash:true})"); 
        await pg.evaluate("RTP_RIDE.solveCurrent()")
        await pg.goto(BASE+'index.html'); await pg.wait_for_timeout(300)
        print('hub after', await pg.evaluate("document.querySelector('[data-gauge=\"1\"]').textContent"))
        await pg.goto(BASE+'archive/index.html'); await pg.wait_for_timeout(200)
        print('archive open', await pg.evaluate("document.querySelectorAll('a.acard').length"), 'sealed', await pg.evaluate("document.querySelectorAll('.acard.sealed').length"))
        # Chapter II (v1.3): briefing -> console missions -> Field Survey for every file, then ROX ASKS
        for n in [1,2,3,4]:
            await pg.goto(BASE+f'chapters/ch2/f{n}/index.html#story'); await pg.wait_for_timeout(300)
            cnt=await pg.evaluate("document.querySelectorAll('.story-nav .dots i').length")
            for i in range(cnt-1): await pg.click('[data-next]')
            await pg.click('[data-done]'); await pg.wait_for_timeout(200)
            tab=await pg.evaluate("RTPLesson.current()")
            res=[]
            for m in ['M1','M2','M3','M4']:
                r=await pg.evaluate(f"(()=>{{const t=window.RTP_TOY_DYNAMO; t.mission('{m}'); const x=t.solve(); return JSON.stringify(x)}})()")
                res.append(r[:60])
            await pg.evaluate("location.hash='field'"); await pg.wait_for_timeout(300)
            fr=await pg.evaluate(f"JSON.stringify(window.RTP_SURVEY_II{n}.solve())")
            st=await pg.evaluate(f"JSON.stringify({{done:RTPStore.realDone(2,{n}), need:RTPStore.need(2,{n})}})")
            print(f'II.{n}', 'after story tab=',tab, 'toy', res, 'field', fr, st)
        await pg.goto(BASE+'chapters/ch2/ride.html'); await pg.wait_for_timeout(300)
        bad=await pg.evaluate("(()=>{let bad=0;for(let s=1;s<=300;s++){for(let t=1;t<=4;t++){const d=RTP_RIDE.draw(t,s);const N=d.filter(x=>x.nc==='N').length,C=d.length-N,A=d.filter(x=>x.fmt==='argue').length; if(t<4?(N<1||C<1):A<1) bad++;}}return bad})()")
        print('II guard violations over 300 seeds x4 tiers:', bad)
        for t in [1,2,3,4]:
            for seed in [11,12,13]:
                await pg.evaluate(f"RTP_RIDE.start({t},{seed},{{noSplash:true}})")
                st=await pg.evaluate("RTP_RIDE.state()")
                if st is None: print('II tier',t,'locked'); break
                for i in range(st['n']):
                    await pg.evaluate("RTP_RIDE.solveCurrent()"); await pg.evaluate("RTP_RIDE.next()")
                st=await pg.evaluate("RTP_RIDE.state()")
                print('II tier',t,'seed',seed,st['ids'],[round(c,2) for c in st['credits']],st['result'])
        print('II certified', await pg.evaluate("RTPStore.certified(2)"))
        await pg.goto(BASE+'archive/index.html'); await pg.wait_for_timeout(200)
        print('archive after ch2 open', await pg.evaluate("document.querySelectorAll('a.acard').length"), 'sealed', await pg.evaluate("document.querySelectorAll('.acard.sealed').length"))
        # Chapter III (v1.4): briefing -> console missions -> Field Survey for every file, then ROX ASKS
        for n in [1,2,3,4]:
            await pg.goto(BASE+f'chapters/ch3/f{n}/index.html#story'); await pg.wait_for_timeout(300)
            cnt=await pg.evaluate("document.querySelectorAll('.story-nav .dots i').length")
            for i in range(cnt-1): await pg.click('[data-next]')
            await pg.click('[data-done]'); await pg.wait_for_timeout(200)
            tab=await pg.evaluate("RTPLesson.current()")
            res=[]
            for m in ['M1','M2','M3','M4']:
                r=await pg.evaluate(f"(()=>{{const t=window.RTP_TOY_PLATEDRIVER; t.mission('{m}'); const x=t.solve(); return JSON.stringify(x)}})()")
                res.append(r[:60])
            await pg.evaluate("location.hash='field'"); await pg.wait_for_timeout(300)
            fr=await pg.evaluate(f"JSON.stringify(window.RTP_SURVEY_III{n}.solve())")
            st=await pg.evaluate(f"JSON.stringify({{done:RTPStore.realDone(3,{n}), need:RTPStore.need(3,{n})}})")
            print(f'III.{n}', 'after story tab=',tab, 'toy', res, 'field', fr, st)
        await pg.goto(BASE+'chapters/ch3/ride.html'); await pg.wait_for_timeout(300)
        bad=await pg.evaluate("(()=>{let bad=0;for(let s=1;s<=300;s++){for(let t=1;t<=4;t++){const d=RTP_RIDE.draw(t,s);const N=d.filter(x=>x.nc==='N').length,C=d.length-N,A=d.filter(x=>x.fmt==='argue').length; if(t<4?(N<1||C<1):A<1) bad++;}}return bad})()")
        print('III guard violations over 300 seeds x4 tiers:', bad)
        for t in [1,2,3,4]:
            for seed in [11,12,13]:
                await pg.evaluate(f"RTP_RIDE.start({t},{seed},{{noSplash:true}})")
                st=await pg.evaluate("RTP_RIDE.state()")
                if st is None: print('III tier',t,'locked'); break
                for i in range(st['n']):
                    await pg.evaluate("RTP_RIDE.solveCurrent()"); await pg.evaluate("RTP_RIDE.next()")
                st=await pg.evaluate("RTP_RIDE.state()")
                print('III tier',t,'seed',seed,st['ids'],[round(c,2) for c in st['credits']],st['result'])
        print('III certified', await pg.evaluate("RTPStore.certified(3)"))
        await pg.goto(BASE+'archive/index.html'); await pg.wait_for_timeout(200)
        print('archive after ch3 open', await pg.evaluate("document.querySelectorAll('a.acard').length"), 'sealed', await pg.evaluate("document.querySelectorAll('.acard.sealed').length"))
        # Chapter IV (v1.5): briefing -> console missions -> Field Survey for every file, then ROX ASKS
        for n in [1,2,3,4]:
            await pg.goto(BASE+f'chapters/ch4/f{n}/index.html#story'); await pg.wait_for_timeout(300)
            cnt=await pg.evaluate("document.querySelectorAll('.story-nav .dots i').length")
            for i in range(cnt-1): await pg.click('[data-next]')
            await pg.click('[data-done]'); await pg.wait_for_timeout(200)
            tab=await pg.evaluate("RTPLesson.current()")
            res=[]
            for m in ['M1','M2','M3','M4']:
                r=await pg.evaluate(f"(()=>{{const t=window.RTP_TOY_ENERGY; t.mission('{m}'); const x=t.solve(); return JSON.stringify(x)}})()")
                res.append(r[:60])
            await pg.evaluate("location.hash='field'"); await pg.wait_for_timeout(300)
            fr=await pg.evaluate(f"JSON.stringify(window.RTP_SURVEY_IV{n}.solve())")
            st=await pg.evaluate(f"JSON.stringify({{done:RTPStore.realDone(4,{n}), need:RTPStore.need(3,{n})}})")
            print(f'IV.{n}', 'after story tab=',tab, 'toy', res, 'field', fr, st)
        await pg.goto(BASE+'chapters/ch4/ride.html'); await pg.wait_for_timeout(300)
        bad=await pg.evaluate("(()=>{let bad=0;for(let s=1;s<=300;s++){for(let t=1;t<=4;t++){const d=RTP_RIDE.draw(t,s);const N=d.filter(x=>x.nc==='N').length,C=d.length-N,A=d.filter(x=>x.fmt==='argue').length; if(t<4?(N<1||C<1):A<1) bad++;}}return bad})()")
        print('IV guard violations over 300 seeds x4 tiers:', bad)
        for t in [1,2,3,4]:
            for seed in [11,12,13]:
                await pg.evaluate(f"RTP_RIDE.start({t},{seed},{{noSplash:true}})")
                st=await pg.evaluate("RTP_RIDE.state()")
                if st is None: print('IV tier',t,'locked'); break
                for i in range(st['n']):
                    await pg.evaluate("RTP_RIDE.solveCurrent()"); await pg.evaluate("RTP_RIDE.next()")
                st=await pg.evaluate("RTP_RIDE.state()")
                print('IV tier',t,'seed',seed,st['ids'],[round(c,2) for c in st['credits']],st['result'])
        print('IV certified', await pg.evaluate("RTPStore.certified(4)"))
        await pg.goto(BASE+'archive/index.html'); await pg.wait_for_timeout(200)
        print('archive after ch4 open', await pg.evaluate("document.querySelectorAll('a.acard').length"), 'sealed', await pg.evaluate("document.querySelectorAll('.acard.sealed').length"))
        # Chapter V (v1.6): briefing -> console missions -> Field Survey for every file, then ROX ASKS
        for n in [1,2,3,4]:
            await pg.goto(BASE+f'chapters/ch5/f{n}/index.html#story'); await pg.wait_for_timeout(300)
            cnt=await pg.evaluate("document.querySelectorAll('.story-nav .dots i').length")
            for i in range(cnt-1): await pg.click('[data-next]')
            await pg.click('[data-done]'); await pg.wait_for_timeout(200)
            tab=await pg.evaluate("RTPLesson.current()")
            res=[]
            for m in ['M1','M2','M3','M4']:
                r=await pg.evaluate(f"(()=>{{const t=window.RTP_TOY_THERMOSTAT; t.mission('{m}'); const x=t.solve(); return JSON.stringify(x)}})()")
                res.append(r[:60])
            await pg.evaluate("location.hash='field'"); await pg.wait_for_timeout(300)
            fr=await pg.evaluate(f"JSON.stringify(window.RTP_SURVEY_V{n}.solve())")
            st=await pg.evaluate(f"JSON.stringify({{done:RTPStore.realDone(5,{n}), need:RTPStore.need(5,{n})}})")
            print(f'V.{n}', 'after story tab=',tab, 'toy', res, 'field', fr, st)
        await pg.goto(BASE+'chapters/ch5/ride.html'); await pg.wait_for_timeout(300)
        bad=await pg.evaluate("(()=>{let bad=0;for(let s=1;s<=300;s++){for(let t=1;t<=4;t++){const d=RTP_RIDE.draw(t,s);const N=d.filter(x=>x.nc==='N').length,C=d.length-N,A=d.filter(x=>x.fmt==='argue').length; if(t<4?(N<1||C<1):A<1) bad++;}}return bad})()")
        print('V guard violations over 300 seeds x4 tiers:', bad)
        for t in [1,2,3,4]:
            for seed in [11,12,13]:
                await pg.evaluate(f"RTP_RIDE.start({t},{seed},{{noSplash:true}})")
                st=await pg.evaluate("RTP_RIDE.state()")
                if st is None: print('V tier',t,'locked'); break
                for i in range(st['n']):
                    await pg.evaluate("RTP_RIDE.solveCurrent()"); await pg.evaluate("RTP_RIDE.next()")
                st=await pg.evaluate("RTP_RIDE.state()")
                print('V tier',t,'seed',seed,st['ids'],[round(c,2) for c in st['credits']],st['result'])
        print('V certified', await pg.evaluate("RTPStore.certified(5)"))
        await pg.goto(BASE+'archive/index.html'); await pg.wait_for_timeout(200)
        print('archive after ch5 open', await pg.evaluate("document.querySelectorAll('a.acard').length"), 'sealed', await pg.evaluate("document.querySelectorAll('.acard.sealed').length"))
        # Chapter VI (v1.8): briefing -> console missions -> Field Survey for every file, then ROX ASKS
        for n in [1,2,3,4]:
            await pg.goto(BASE+f'chapters/ch6/f{n}/index.html#story'); await pg.wait_for_timeout(300)
            cnt=await pg.evaluate("document.querySelectorAll('.story-nav .dots i').length")
            for i in range(cnt-1): await pg.click('[data-next]')
            await pg.click('[data-done]'); await pg.wait_for_timeout(200)
            tab=await pg.evaluate("RTPLesson.current()")
            res=[]
            for m in ['M1','M2','M3','M4']:
                r=await pg.evaluate(f"(()=>{{const t=window.RTP_TOY_LEDGER; t.mission('{m}'); const x=t.solve(); return JSON.stringify(x)}})()")
                res.append(r[:60])
            await pg.evaluate("location.hash='field'"); await pg.wait_for_timeout(300)
            fr=await pg.evaluate(f"JSON.stringify(window.RTP_SURVEY_VI{n}.solve())")
            st=await pg.evaluate(f"JSON.stringify({{done:RTPStore.realDone(6,{n}), need:RTPStore.need(6,{n})}})")
            print(f'VI.{n}', 'after story tab=',tab, 'toy', res, 'field', fr, st)
        await pg.goto(BASE+'chapters/ch6/ride.html'); await pg.wait_for_timeout(300)
        bad=await pg.evaluate("(()=>{let bad=0;for(let s=1;s<=300;s++){for(let t=1;t<=4;t++){const d=RTP_RIDE.draw(t,s);const N=d.filter(x=>x.nc==='N').length,C=d.length-N,A=d.filter(x=>x.fmt==='argue').length; if(t<4?(N<1||C<1):A<1) bad++;}}return bad})()")
        print('VI guard violations over 300 seeds x4 tiers:', bad)
        for t in [1,2,3,4]:
            for seed in [11,12,13]:
                await pg.evaluate(f"RTP_RIDE.start({t},{seed},{{noSplash:true}})")
                st=await pg.evaluate("RTP_RIDE.state()")
                if st is None: print('VI tier',t,'locked'); break
                for i in range(st['n']):
                    await pg.evaluate("RTP_RIDE.solveCurrent()"); await pg.evaluate("RTP_RIDE.next()")
                st=await pg.evaluate("RTP_RIDE.state()")
                print('VI tier',t,'seed',seed,st['ids'],[round(c,2) for c in st['credits']],st['result'])
        print('VI certified', await pg.evaluate("RTPStore.certified(6)"))
        await pg.goto(BASE+'archive/index.html'); await pg.wait_for_timeout(200)
        print('archive after ch6 open', await pg.evaluate("document.querySelectorAll('a.acard').length"), 'sealed', await pg.evaluate("document.querySelectorAll('.acard.sealed').length"))
        # Chapter VII (v1.9): briefing -> console missions -> Field Survey for every file, then ROX ASKS
        for n in [1,2,3,4]:
            await pg.goto(BASE+f'chapters/ch7/f{n}/index.html#story'); await pg.wait_for_timeout(300)
            cnt=await pg.evaluate("document.querySelectorAll('.story-nav .dots i').length")
            for i in range(cnt-1): await pg.click('[data-next]')
            await pg.click('[data-done]'); await pg.wait_for_timeout(200)
            tab=await pg.evaluate("RTPLesson.current()")
            res=[]
            for m in ['M1','M2','M3','M4']:
                r=await pg.evaluate(f"(()=>{{const t=window.RTP_SPIN; t.mission('{m}'); const x=t.solve(); return JSON.stringify(x)}})()")
                res.append(r[:60])
            await pg.evaluate("location.hash='field'"); await pg.wait_for_timeout(300)
            fr=await pg.evaluate(f"JSON.stringify(window.RTP_SURVEY_VII{n}.solve())")
            st=await pg.evaluate(f"JSON.stringify({{done:RTPStore.realDone(7,{n}), need:RTPStore.need(7,{n})}})")
            print(f'VII.{n}', 'after story tab=',tab, 'toy', res, 'field', fr, st)
        await pg.goto(BASE+'chapters/ch7/ride.html'); await pg.wait_for_timeout(300)
        bad=await pg.evaluate("(()=>{let bad=0;for(let s=1;s<=300;s++){for(let t=1;t<=4;t++){const d=RTP_RIDE.draw(t,s);const N=d.filter(x=>x.nc==='N').length,C=d.length-N,A=d.filter(x=>x.fmt==='argue').length; if(t<4?(N<1||C<1):A<1) bad++;}}return bad})()")
        print('VII guard violations over 300 seeds x4 tiers:', bad)
        for t in [1,2,3,4]:
            for seed in [11,12,13]:
                await pg.evaluate(f"RTP_RIDE.start({t},{seed},{{noSplash:true}})")
                st=await pg.evaluate("RTP_RIDE.state()")
                if st is None: print('VII tier',t,'locked'); break
                for i in range(st['n']):
                    await pg.evaluate("RTP_RIDE.solveCurrent()"); await pg.evaluate("RTP_RIDE.next()")
                st=await pg.evaluate("RTP_RIDE.state()")
                print('VII tier',t,'seed',seed,st['ids'],[round(c,2) for c in st['credits']],st['result'])
        print('VII certified', await pg.evaluate("RTPStore.certified(7)"))
        await pg.goto(BASE+'archive/index.html'); await pg.wait_for_timeout(200)
        print('archive after ch7 open', await pg.evaluate("document.querySelectorAll('a.acard').length"), 'sealed', await pg.evaluate("document.querySelectorAll('.acard.sealed').length"))
        # Chapter VIII (v1.10): briefing -> console missions -> Field Survey for every file, then ROX ASKS
        for n in [1,2,3,4]:
            await pg.goto(BASE+f'chapters/ch8/f{n}/index.html#story'); await pg.wait_for_timeout(300)
            cnt=await pg.evaluate("document.querySelectorAll('.story-nav .dots i').length")
            for i in range(cnt-1): await pg.click('[data-next]')
            await pg.click('[data-done]'); await pg.wait_for_timeout(200)
            tab=await pg.evaluate("RTPLesson.current()")
            res=[]
            for m in ['M1','M2','M3','M4']:
                r=await pg.evaluate(f"(()=>{{const t=window.RTP_ORBIT; t.mission('{m}'); const x=t.solve(); return JSON.stringify(x)}})()")
                res.append(r[:60])
            await pg.evaluate("location.hash='field'"); await pg.wait_for_timeout(300)
            fr=await pg.evaluate(f"JSON.stringify(window.RTP_SURVEY_VIII{n}.solve())")
            st=await pg.evaluate(f"JSON.stringify({{done:RTPStore.realDone(8,{n}), need:RTPStore.need(8,{n})}})")
            print(f'VIII.{n}', 'after story tab=',tab, 'toy', res, 'field', fr, st)
        await pg.goto(BASE+'chapters/ch8/ride.html'); await pg.wait_for_timeout(300)
        bad=await pg.evaluate("(()=>{let bad=0;for(let s=1;s<=300;s++){for(let t=1;t<=4;t++){const d=RTP_RIDE.draw(t,s);const N=d.filter(x=>x.nc==='N').length,C=d.length-N,A=d.filter(x=>x.fmt==='argue').length; if(N<1||C<1) bad++;}}return bad})()")
        print('VIII guard (N and C per draw; no argue items in ch8) violations over 300 seeds x4 tiers:', bad)
        for t in [1,2,3,4]:
            for seed in [11,12,13]:
                await pg.evaluate(f"RTP_RIDE.start({t},{seed},{{noSplash:true}})")
                st=await pg.evaluate("RTP_RIDE.state()")
                if st is None: print('VIII tier',t,'locked'); break
                for i in range(st['n']):
                    await pg.evaluate("RTP_RIDE.solveCurrent()"); await pg.evaluate("RTP_RIDE.next()")
                st=await pg.evaluate("RTP_RIDE.state()")
                print('VIII tier',t,'seed',seed,st['ids'],[round(c,2) for c in st['credits']],st['result'])
        print('VIII certified', await pg.evaluate("RTPStore.certified(8)"))
        await pg.goto(BASE+'archive/index.html'); await pg.wait_for_timeout(200)
        print('archive after ch8 open', await pg.evaluate("document.querySelectorAll('a.acard').length"), 'sealed', await pg.evaluate("document.querySelectorAll('.acard.sealed').length"))
        # Chapter IX (v1.12): briefing (with in-room evidence charts) -> ENSEMBLE LAB missions -> Field Survey for every file, then ROX ASKS
        for n in [1,2,3,4]:
            await pg.goto(BASE+f'chapters/ch9/f{n}/index.html#story'); await pg.wait_for_timeout(300)
            await pg.evaluate("localStorage.removeItem('rtp.ui.v1')"); await pg.reload(); await pg.wait_for_timeout(300)
            cnt=await pg.evaluate("document.querySelectorAll('.story-nav .dots i').length")
            exn=0
            for i in range(cnt):
                exn+=await pg.evaluate("document.querySelectorAll('.exhibit canvas').length")
                if i<cnt-1: await pg.click('.story-nav [data-next]')
            await pg.click('[data-done]'); await pg.wait_for_timeout(200)
            tab=await pg.evaluate("RTPLesson.current()")
            res=[]
            for m in ['M1','M2','M3','M4']:
                r=await pg.evaluate(f"(()=>{{const t=window.RTP_ENSEMBLE; t.mission('{m}'); const x=t.solve(); return JSON.stringify(x)}})()")
                res.append(r[:60])
            await pg.evaluate("location.hash='field'"); await pg.wait_for_timeout(300)
            fr=await pg.evaluate(f"JSON.stringify(window.RTP_SURVEY_IX{n}.solve())")
            st=await pg.evaluate(f"JSON.stringify({{done:RTPStore.realDone(9,{n}), need:RTPStore.need(9,{n})}})")
            print(f'IX.{n}', 'panels', cnt, 'evidence charts', exn, 'after story tab=',tab, 'toy', res, 'field', fr, st)
        await pg.goto(BASE+'chapters/ch9/ride.html'); await pg.wait_for_timeout(300)
        bad=await pg.evaluate("(()=>{let bad=0;for(let s=1;s<=300;s++){for(let t=1;t<=4;t++){const d=RTP_RIDE.draw(t,s);const N=d.filter(x=>x.nc==='N').length,C=d.length-N; if(N<1||C<1) bad++;}}return bad})()")
        print('IX guard (N and C per draw) violations over 300 seeds x4 tiers:', bad)
        for t in [1,2,3,4]:
            for seed in [11,12,13]:
                await pg.evaluate(f"RTP_RIDE.start({t},{seed},{{noSplash:true}})")
                st=await pg.evaluate("RTP_RIDE.state()")
                if st is None: print('IX tier',t,'locked'); break
                for i in range(st['n']):
                    await pg.evaluate("RTP_RIDE.solveCurrent()"); await pg.evaluate("RTP_RIDE.next()")
                st=await pg.evaluate("RTP_RIDE.state()")
                print('IX tier',t,'seed',seed,st['ids'],[round(c,2) for c in st['credits']],st['result'])
        print('IX certified', await pg.evaluate("RTPStore.certified(9)"))
        await pg.goto(BASE+'archive/index.html'); await pg.wait_for_timeout(200)
        print('archive after ch9 open', await pg.evaluate("document.querySelectorAll('a.acard').length"), 'sealed', await pg.evaluate("document.querySelectorAll('.acard.sealed').length"))
        # ---------------- v1.11 Hub intro splash ----------------
        ictx=await b.new_context(viewport={'width':1180,'height':820}, service_workers='block'); ipg=await ictx.new_page(); ierrs=[]
        ipg.on('pageerror', lambda e: ierrs.append(str(e)))
        await ipg.goto(BASE+'index.html'); await ipg.wait_for_timeout(500)
        first=await ipg.evaluate("[RTPIntro.isOpen(), RTPIntro.beat(), RTPStore.introSeen()]")
        await ipg.keyboard.press('ArrowRight'); await ipg.keyboard.press('ArrowRight'); b3=await ipg.evaluate("RTPIntro.beat()")
        await ipg.keyboard.press('ArrowLeft'); b2=await ipg.evaluate("RTPIntro.beat()")
        await ipg.click('.intro [data-iskip]'); await ipg.wait_for_timeout(450)
        skip=await ipg.evaluate("[RTPIntro.isOpen(), RTPStore.introSeen(), JSON.parse(localStorage.getItem('rtp.v1')).introSeen===true, !!document.querySelector('[data-replay-intro]')]")
        await ipg.reload(); await ipg.wait_for_timeout(500)
        again=await ipg.evaluate("RTPIntro.isOpen()")
        await ipg.click('[data-replay-intro]'); await ipg.wait_for_timeout(450)
        rep=await ipg.evaluate("[RTPIntro.isOpen(), RTPIntro.beat()]")
        await ipg.keyboard.press('Escape'); await ipg.wait_for_timeout(450)
        esc=await ipg.evaluate("RTPIntro.isOpen()")
        await ipg.click('[data-replay-intro]'); await ipg.wait_for_timeout(450)
        await ipg.evaluate("RTPIntro.go(3)"); await ipg.wait_for_timeout(200)
        await ipg.click('[data-anom="2"]'); hook=await ipg.inner_text('[data-hook]')
        await ipg.evaluate("RTPIntro.go(5)"); await ipg.wait_for_timeout(200)
        pre=await ipg.input_value('[data-callsign]')
        await ipg.fill('[data-callsign]','Nova'); await ipg.click('[data-take]'); await ipg.wait_for_timeout(500)
        take=await ipg.evaluate("[RTPIntro.isOpen(), RTPStore.introSeen(), localStorage.getItem('rtp.learner'), document.querySelector('[data-notes]').textContent.indexOf('NOVA')>=0]")
        await ipg.goto(BASE+'index.html?nointro=1'); 
        nctx=await b.new_context(viewport={'width':1024,'height':768}, service_workers='block'); npg=await nctx.new_page()
        await npg.goto(BASE+'index.html?nointro=1'); await npg.wait_for_timeout(400)
        nointro=await npg.evaluate("[RTPIntro.isOpen(), RTPStore.introSeen()]")
        print('INTRO first visit [open, beat, seen]', first, '; arrows -> beat', b3, 'then back', b2)
        print('INTRO after SKIP [open, seen, rtp.v1.introSeen, replay btn]', skip, '; reload opens intro:', again)
        print('INTRO REPLAY INTRO [open, beat]', rep, '; Escape closes:', not esc)
        print('INTRO anomaly 03 hook:', hook[:40], '; callsign prefill', pre, '; TAKE THE CONSOLE [open, seen, learner, hub shows NOVA]', take, '; ?nointro=1 fresh [open, seen]', nointro)
        ok = first==[True,1,False] and b3==3 and b2==2 and skip==[False,True,True,True] and again is False and rep==[True,1] and esc is False and pre=='Avi' and take==[False,True,'Nova',True] and nointro==[False,False] and 'lid' in hook and not ierrs
        print('INTRO checks', 'PASS' if ok else 'FAIL', ierrs[:3])
        if not ok: errs.append('INTRO checks failed')
        await ictx.close(); await nctx.close()
        print('errors', errs[:5])
        await b.close()
asyncio.run(main())
