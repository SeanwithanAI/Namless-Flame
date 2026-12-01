"""Headless playtest: renders every room, simulates all four boss fights (Take and Spare), checks for errors.

Usage:  pip install playwright && playwright install chromium   (once)
        ./build.sh && python3 tools/playtest.py
Set CHROME_PATH to use an installed Chrome instead of Playwright's Chromium.
Screenshots go to shots/.
"""
import asyncio, os, pathlib, sys
from playwright.async_api import async_playwright
ROOT = pathlib.Path(__file__).resolve().parents[1]
URL = (ROOT / 'desktop' / 'app' / 'index.html').as_uri()
SHOTS = ROOT / 'shots'; SHOTS.mkdir(exist_ok=True)
ROOMS = ['crypt','catacombs','village','tower','belfry','well','kennels','pit','fields1','fields2','brann','millroad','mill','sallow','roadsend']
async def main():
    async with async_playwright() as p:
        kw = {'executable_path': os.environ['CHROME_PATH']} if os.environ.get('CHROME_PATH') else {}
        b = await p.chromium.launch(**kw)
        pg = await b.new_page(viewport={'width': 1280, 'height': 720})
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(500)
        await pg.screenshot(path=str(SHOTS / 'title.png'))
        await pg.evaluate("()=>{__G.slot=1;__G.save=__api.newSave();__G.save.hasDJ=true;__G.save.hasDash=true;__api.SET.tips=false}")
        for r in ROOMS:
            await pg.evaluate("""(id)=>{const r=__api.ROOMS[id];let x,y;
              if(r.shrine){x=r.shrine.x+30;y=r.shrine.y}else if(r.bossPos){x=r.bossPos.x-(id==='belfry'?40:110);y=r.bossPos.y}else{x=(r.ox+4)*16;y=(r.oy+r.h-1)*16}
              __G.ui=null;__api.startPlay(id,x,y);__G.banner=null}""", r)
            await pg.wait_for_timeout(500)
            await pg.evaluate("()=>{if(__G.ui)__api.closeUI()}")
            await pg.screenshot(path=str(SHOTS / f'room_{r}.png'))
        for bid, choice in [('brann','take'),('sallow','spare'),('ossian','spare'),('gnasher','take')]:
            res = await pg.evaluate("""([bid,choice])=>{const A=__api,G=__G;G.ui=null;G.slot=1;G.save=A.newSave();A.SET.tips=false;
              const r=A.ROOM_LIST.find(r=>r.boss===bid);A.startPlay(r.id,r.bossPos.x-40,r.bossPos.y);const keys=['KeyA','KeyD','Space','KeyJ','KeyK','KeyL','KeyU'];
              for(let i=0;i<60*40;i++){if(G.ui)A.Input.taps.Enter=true;const p=G.player;p.hp=Math.max(p.hp,5000);p.soul=100;
                if(i%15===0&&G.boss&&G.boss.active){A.Input.down={};for(const k of keys)if(Math.random()<.3){A.Input.down[k]=true;A.Input.taps[k]=true}}
                A.update(1/60);A.Input.endFrame();if(!G.boss||G.boss.kneel)break;if(i===60*20&&G.boss.active)G.boss.hp=G.boss.maxHp*.45}
              A.Input.down={};if(G.boss&&!G.boss.kneel)G.boss.hurt(99999,1,{});let picked=false;
              for(let i=0;i<60*20;i++){if(G.ui){if(G.ui.sel!==undefined&&!picked&&G.ui.update.toString().includes('menu.up')&&choice==='spare'){G.ui.sel=1;picked=true}A.Input.taps.Enter=true}A.update(1/60);A.Input.endFrame();if(!G.ui&&!G.boss&&i>100)break}
              return {mercy:G.save.mercy[bid],err:window.__err||null}}""", [bid, choice])
            print(bid, res)
        err = await pg.evaluate("()=>window.__err||null")
        print('page errors:', errs[:5], 'loop error:', err)
        await b.close()
        sys.exit(1 if errs or err else 0)
asyncio.run(main())
