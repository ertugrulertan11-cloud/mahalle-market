import time, json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':1280,'height':800}); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///home/claude/mahalle-market/index.html'); time.sleep(3)
    # eski (2.0) biçimli kayıt üret
    pg.evaluate("""()=>{ window.__newGame(); const m=window.__mm; m.saveGame(); const d=JSON.parse(localStorage.getItem('mahalleMarket_v2'));
      d.version='2.0.0'; d.walls=d.walls.map(([k,w])=>[k.split(',').slice(0,3).join(','),w]); d.floors=d.floors.filter(([k])=>!k.endsWith(',1')).map(([k,t])=>[k.split(',').slice(0,2).join(','),t]);
      d.objects=d.objects.map(o=>{const c={...o}; delete c.level; return c;}); d.chunks=['2,3','3,3','2,4','3,4']; delete d.rc;
      d.objects=d.objects.filter(o=>o.x<40); localStorage.setItem('mahalleMarket_v2', JSON.stringify(d)); window.__toMenu(); }""")
    pg.reload(); time.sleep(3)
    pg.click('#mContinue'); time.sleep(2)
    print(pg.evaluate("()=>{const m=window.__mm;return {chunks:m.G.S.chunks, walls:m.walls.size, objs:m.objects.size, wallKey:[...m.walls.keys()][0], rc:!!m.G.S.rc}}"))
    pg.click('#hOpen'); pg.evaluate("()=>window.__mm.updateSimRaw(600,0.1)")
    print(pg.evaluate("()=>({served:window.__mm.G.S.today.customers, rating:window.__mm.G.S.rating.toFixed(2)})"))
    print(errs or 'NO ERRORS'); b.close()
