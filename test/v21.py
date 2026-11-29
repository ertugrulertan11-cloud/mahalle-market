import time
from playwright.sync_api import sync_playwright

out = '/home/claude/mahalle-market/test/v21_'
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    pg = b.new_page(viewport={'width': 1440, 'height': 900})
    errs = []
    pg.on('pageerror', lambda e: errs.append('PAGEERR ' + str(e)))
    pg.on('console', lambda m: errs.append('CONSOLE ' + m.text) if m.type == 'error' else None)
    pg.goto('file:///home/claude/mahalle-market/index.html'); time.sleep(4)
    pg.screenshot(path=out + '0_menu.png')
    pg.click('#mNew'); time.sleep(1.5)
    pg.click('#hOpen')
    pg.evaluate("() => window.__mm.updateSimRaw(900, 0.1)")
    time.sleep(1)
    pg.screenshot(path=out + '1_play.png')
    # puan detayı
    pg.hover('#hRatingPill'); time.sleep(0.5)
    pg.screenshot(path=out + '2_rating.png')
    pg.mouse.move(700, 500)
    # dekor haritası
    pg.keyboard.press('k'); time.sleep(0.8)
    pg.screenshot(path=out + '3_decor.png')
    pg.keyboard.press('k')
    # üst kat inşası: merdiven + 1. kat zemin + duvar
    pg.evaluate("() => { const m = window.__mm; m.G.S.level = 10; m.G.S.money = 100000; m.toolbarAction('build'); m.setTool({kind:'item', id:'merdiven'}); }")
    pg.keyboard.press('r')
    r = pg.evaluate("""() => { const m = window.__mm;
      const V=(x,z)=>({x,y:0,z});
      m.buildPointer('move', V(30.5,34.5)); m.buildPointer('down', V(30.5,34.5));
      m.setView(1);
      const V1=(x,z)=>({x,y:3,z});
      m.setTool({kind:'floor', id:'parke'}); m.buildPointer('down', V1(24.5,33.5)); m.buildPointer('move', V1(35.5,42.5)); m.buildPointer('up', V1(35.5,42.5));
      m.setTool({kind:'wall', id:'cam'}); m.buildPointer('down', V1(24.05,43.05)); m.buildPointer('move', V1(36,43)); m.buildPointer('up', V1(36,43.05));
      m.setTool({kind:'wall', id:'siva'}); m.buildPointer('down', V1(24.05,33.05)); m.buildPointer('move', V1(36,33)); m.buildPointer('up', V1(36,33.05));
      m.buildPointer('down', V1(24.05,33.05)); m.buildPointer('move', V1(24,43)); m.buildPointer('up', V1(24.05,43));
      m.buildPointer('down', V1(36.05,33.05)); m.buildPointer('move', V1(36,43)); m.buildPointer('up', V1(36.05,43));
      m.setTool({kind:'item', id:'askilik'}); m.buildPointer('move', V1(27.5,36.5)); m.buildPointer('down', V1(27.5,36.5));
      m.setTool({kind:'item', id:'tvduvar'}); m.buildPointer('move', V1(30.5,33.5)); m.buildPointer('down', V1(30.5,33.5));
      m.setTool({kind:'item', id:'akvaryum'}); m.buildPointer('move', V1(26.5,41.5)); m.buildPointer('down', V1(26.5,41.5));
      m.setTool({kind:'item', id:'avize'}); m.buildPointer('move', V1(29.5,38.5)); m.buildPointer('down', V1(29.5,38.5));
      m.flushStructure();
      const objs=[...m.objects.values()]; return {n:objs.length, stairs: objs.filter(o=>o.type==='merdiven').length, up: objs.filter(o=>o.level===1).map(o=>o.type), walls:m.walls.size}; }""")
    print('built', r)
    time.sleep(1)
    pg.screenshot(path=out + '4_floor1.png')
    pg.keyboard.press('Escape'); pg.keyboard.press('Escape'); time.sleep(0.3)
    # çatı görünümü
    pg.evaluate("() => { window.__mm.setView(3); const c=window.__mm.cam; c.dist=46; }"); time.sleep(1)
    pg.screenshot(path=out + '5_roof.png')
    pg.evaluate("() => { window.__mm.setView(0); const c=window.__mm.cam; c.dist=34; }")
    # yukarı çıkan müşteri var mı? (raflara ürün koy)
    r = pg.evaluate("""() => { const m=window.__mm; const o=[...m.objects.values()].find(o=>o.type==='askilik'); o.product='tisort'; o.stock=20; m.G.S.storage.tisort=50;
      m.updateSimRaw(1500, 0.1); return {up: m.agents.filter(a=>a.l===1).length, cars: m.cars.length, rating: m.G.S.rating.toFixed(2), rc: JSON.stringify(Object.fromEntries(Object.entries(m.G.S.rc).map(([k,v])=>[k,+v.toFixed(2)])))}; }""")
    print('sim2', r)
    pg.screenshot(path=out + '6_after.png')
    # build dock görünümleri
    pg.keyboard.press('b'); time.sleep(0.4)
    for cat in ['ozel', 'dekor', 'dis', 'kat']:
        pg.evaluate(f"() => document.querySelector('[data-cat={cat}]').click()"); time.sleep(0.4)
        pg.screenshot(path=out + f'7_{cat}.png')
    pg.keyboard.press('Escape'); pg.keyboard.press('Escape')
    pg.evaluate("() => window.__mm.openPanel('stock')"); time.sleep(0.5)
    pg.screenshot(path=out + '8_stock.png')
    print('\n'.join(errs[:30]) or 'NO ERRORS')
    b.close()
