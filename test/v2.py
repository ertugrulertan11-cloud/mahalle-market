import sys, time, json
from playwright.sync_api import sync_playwright

url = 'file:///home/claude/mahalle-market/index.html'
out = '/home/claude/mahalle-market/test/v2_'
steps = sys.argv[1] if len(sys.argv) > 1 else 'all'
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    pg = b.new_page(viewport={'width': 1440, 'height': 900})
    errs = []
    pg.on('pageerror', lambda e: errs.append('PAGEERR ' + str(e)))
    pg.on('console', lambda m: errs.append('CONSOLE ' + m.type + ' ' + m.text) if m.type == 'error' else None)
    pg.goto(url); time.sleep(4)
    pg.screenshot(path=out + '0_menu.png')
    pg.click('#mNew'); time.sleep(2)
    pg.screenshot(path=out + '1_start.png')
    pg.click('#hOpen'); time.sleep(0.5)
    def st():
        return pg.evaluate("""() => { const m = window.__mm, S = m.G.S; return {t:S.time.toFixed(2), money:Math.round(S.money), cust:m.agents.filter(a=>a.kind==='customer').length, states:m.agents.filter(a=>a.kind==='customer').map(a=>a.state).join(','), served:S.today.customers, rating:S.rating.toFixed(2), storage: JSON.stringify(S.storage)} }""")
    for i in range(4):
        time.sleep(6); print(st())
        # kasaya tıkla (manuel ödeme)
        pg.evaluate("""() => { const m=window.__mm; for (const o of m.objects.values()) if (o.type==='kasa') { for (let k=0;k<6;k++) { const c=o.queue[0]; if (c && c.slotIdx===0) c.pay+=1; } } }""")
    pg.screenshot(path=out + '2_running.png')
    # paneller
    for pn in ['stock', 'restock', 'prices', 'staff', 'stats']:
        pg.evaluate(f"() => window.__mm.openPanel('{pn}')"); time.sleep(0.6)
        pg.screenshot(path=out + f'3_{pn}.png')
    # personel işe al
    pg.evaluate("() => { window.__mm.openPanel('staff'); }"); time.sleep(0.3)
    pg.evaluate("() => document.querySelector('[data-hire=kasiyer]').click()"); time.sleep(0.3)
    pg.evaluate("() => document.querySelector('[data-hire=reyon]').click()"); time.sleep(0.3)
    pg.evaluate("() => document.querySelector('[data-hire=sofor]').click()"); time.sleep(0.3)
    # sipariş (normal)
    pg.evaluate("() => window.__mm.openPanel('stock')"); time.sleep(0.3)
    pg.evaluate("() => { for (const id of ['makarna','su','elma']) document.querySelector('[data-inc='+id+']').click(); }")
    pg.evaluate("() => document.querySelector('#doOrder').click()"); time.sleep(0.3)
    pg.evaluate("() => window.__mm.openPanel('stock')")
    for i in range(6):
        time.sleep(6)
        print(pg.evaluate("""() => { const m=window.__mm,S=m.G.S; return {money:Math.round(S.money), dock:JSON.stringify(S.dock), orders:S.orders.length, truck:m.truck.state, van:m.van.state, staff:m.agents.filter(a=>a.kind==='staff').map(a=>a.role+':'+a.state).join(','), served:S.today.customers, rating:S.rating.toFixed(2)} }"""))
    pg.screenshot(path=out + '4_staff.png')
    # rampa görünümü
    pg.evaluate("() => { const c=window.__mm.cam; c.target.set(-8,0,40); c.dist=26; c.yaw=0.4; }"); time.sleep(1)
    pg.screenshot(path=out + '5_dock.png')
    pg.evaluate("() => { const c=window.__mm.cam; c.target.set(32,0,37); c.dist=30; c.yaw=0.35; }")
    # inşa modu
    pg.keyboard.press('b'); time.sleep(0.5)
    pg.screenshot(path=out + '6_build.png')
    # duvar çiz
    r = pg.evaluate("""() => { const m=window.__mm; m.setTool({kind:'wall', id:'siva'}); const V=(x,z)=>({x,y:0,z});
      m.buildPointer('down', V(27.1,28.1)); m.buildPointer('move', V(33,28)); m.buildPointer('up', V(33,28.1));
      m.setTool({kind:'floor', id:'parke'}); m.buildPointer('down', V(27.5,29.5)); m.buildPointer('move', V(32.5,31.5)); m.buildPointer('up', V(32.5,31.5));
      m.setTool({kind:'item', id:'marketraf'}); m.buildPointer('move', V(29.5,30.5)); m.buildPointer('down', V(29.5,30.5));
      return {walls:m.walls.size, floors:m.floors.size, objs:m.objects.size}; }"""); print('built', r)
    pg.evaluate("() => { window.__mm.setTool({kind:'item', id:'kasa'}); window.__mm.buildPointer('move', {x:35.2,y:0,z:30.4}); }")
    time.sleep(0.5)
    pg.screenshot(path=out + '7_built.png')
    pg.keyboard.press('Escape'); pg.keyboard.press('Escape'); time.sleep(0.3)
    # arazi
    pg.keyboard.press('l'); time.sleep(0.6)
    pg.evaluate("() => { const c=window.__mm.cam; c.dist=60; }"); time.sleep(0.6)
    pg.screenshot(path=out + '8_land.png')
    pg.keyboard.press('Escape')
    # gece
    pg.evaluate("() => { window.__mm.G.S.time = 21.2; const c=window.__mm.cam; c.dist=28; c.target.set(32,0,38); }"); time.sleep(2)
    pg.screenshot(path=out + '9_night.png')
    pg.keyboard.press('Escape'); time.sleep(0.4)
    pg.screenshot(path=out + '10_pause.png')
    print('\n'.join(errs[:40]) or 'NO ERRORS')
    b.close()
