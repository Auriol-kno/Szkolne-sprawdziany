import os
from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME','/tmp/chromium'),args=['--no-sandbox'])
 p=b.new_page(viewport=dict(width=390,height=844))
 p.set_default_timeout(3700)
 p.on('pageerror',lambda e: print(e))
 p.goto(Path('index.html').resolve().as_uri())
 f=p.frame_locator("iframe")
 def click(a):f.locator('[data-a='+a+']').click()
 click('start'); click('flip-0')
 p.evaluate("localStorage.setItem('flagami-minutes','0')")
 p.locator('.play-closed').wait_for()
 assert p.evaluate("JSON.parse(localStorage.getItem('flagami.web.v2')).g.opened[0]===0")
 p.evaluate("localStorage.setItem('flagami-minutes','1')")
 p.reload();click('start')
 assert f.locator('.card.open').count()==1
 click('pause');click('route');click('exit')
 p.locator('text=Exit').wait_for()
 print('OK: PlayGate, unmount, restore, exit, storage')
 b.close()
