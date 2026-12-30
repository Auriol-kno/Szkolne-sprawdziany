from playwright.sync_api import sync_playwright
from pathlib import Path
import os
url=(Path(__file__).resolve().parents[1]/'dist/Flagami_50.html').as_uri()
def show():
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=os.getenv('CHROME','/tmp/chromium'),args=['--no-sandbox'])
  p=b.new_page(viewport={'width':1024,'height':660})
  p.on('pageerror',lambda e: print(e))
  p.goto(url)
  for n,a in [('start','study'),('study','home'),('mob','start'),('board','')]:
   if n=='mob':p.set_viewport_size(dict(width=390,height=844))
   p.wait_for_timeout(450);p.screenshot(path='/tmp/'+n+'50.png',full_page=True)
   if a:p.click('[data-a='+a+']',timeout=2000)
  b.close()
if __name__=='__main__':show()
