import time, json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':1280,'height':800}); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.on('console', lambda m: errs.append('CONSOLE ' + m.text) if m.type == 'error' else None)
    pg.goto('file:///home/claude/mahalle-market/index.html'); time.sleep(3); pg.click('#mNew'); time.sleep(1)
    pg.click('#hOpen')
    S="""()=>{const m=window.__mm,S=m.G.S;return {t:S.time.toFixed(2),money:Math.round(S.money),cust:m.agents.filter(a=>a.kind==='customer').map(a=>a.state).join(','),staff:m.agents.filter(a=>a.kind==='staff').map(a=>a.role+':'+a.state).join(','),served:S.today.customers,rev:Math.round(S.today.revenue),rating:S.rating.toFixed(2),lvl:S.level,store:JSON.stringify(S.storage),dock:JSON.stringify(S.dock),van:m.van.state,truck:m.truck.state,litter:m.litter.length,diag:JSON.stringify(m.G.diag),shelves:[...m.objects.values()].filter(o=>o.product).map(o=>o.product+o.stock).join(' ')}}"""
    pg.evaluate("()=>window.__mm.updateSimRaw(400,0.1)"); print(pg.evaluate(S))
    pg.evaluate("()=>{window.__mm.openPanel('staff')}"); time.sleep(0.3)
    for r in ['kasiyer','reyon','sofor']: pg.evaluate(f"()=>document.querySelector('[data-hire={r}]').click()")
    for i in range(4):
        pg.evaluate("()=>window.__mm.updateSimRaw(600,0.1)"); print(pg.evaluate(S))
    pg.evaluate("()=>{window.__mm.openPanel('stock')}"); time.sleep(0.3)
    pg.evaluate("()=>{for (const id of ['makarna','su','elma']) document.querySelector('[data-inc='+id+']').click(); document.querySelector('#doOrder').click()}")
    for i in range(4):
        pg.evaluate("()=>window.__mm.updateSimRaw(300,0.1)"); print(pg.evaluate(S))
    pg.screenshot(path='/home/claude/mahalle-market/test/S1.png')
    print(errs[:10] or 'NO ERRORS')
    b.close()
