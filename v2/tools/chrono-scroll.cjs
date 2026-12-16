// Po zbudowaniu aplikacji uruchom node tools/chrono-scroll.cjs w v2.
const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const path = require('node:path')
async function test() {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
  try {
    const page = await browser.newPage({ viewport: { width:390, height:844 }, isMobile:true, hasTouch:true, serviceWorkers:'block' })
    page.setDefaultTimeout(5000)
    const errors = []
    page.on('pageerror', e => errors.push(e.message))
    await page.route('**/*', route => {
      const url = new URL(route.request().url())
      if (url.host !== 'localhost' || !url.pathname.startsWith('/app/')) return route.abort()
      return route.fulfill({ path:path.join(__dirname,'../..',url.pathname) }).catch(() => route.abort())
    })
    await page.goto('http://localhost/app/index.html')
    await page.tap('[data-act=home-go][data-v=games]')
    await page.tap('[data-act=chrono]')
    await page.frameLocator('#chrono-frame').locator('article').waitFor()
    const game = page.frames().find(f => f.url().includes('/chrono/'))
    await game.evaluate(() => { start(0); resume() })
    await game.waitForFunction(() => c.getImageData(1,1,1,1).data[3] === 255)
    assert.equal(await game.evaluate(() => {
      dispatchEvent(new Event('resize'))
      return c.getImageData(1,1,1,1).data[3]
    }), 255)
    const scroll = () => page.evaluate(() => scrollY)
    const before = await scroll()
    await page.mouse.move(50,350)
    await page.mouse.wheel(0,400)
    await game.tap('#jump')
    await game.waitForFunction(() => mode === 'play' && hero.vy < 0)
    assert.equal(await scroll(), before)
    await page.setViewportSize({width:844,height:390})
    await game.waitForFunction(() => cv.width === 844 && cv.height === 390 && mode === 'play')
    for (const screen of ['map','puzzle']) {
      if (screen === 'puzzle') await page.setViewportSize({width:568,height:320})
      await game.evaluate(name => name === 'map' ? map() : puzzle(0), screen)
      if (screen === 'puzzle') await game.locator('article p').evaluate(p => { p.textContent = (p.textContent + ' ').repeat(12) })
      await game.locator(screen === 'map' ? '#actions' : 'article').hover()
      await page.mouse.wheel(0,300)
      await game.waitForFunction(() => article.scrollTop > 0 || document.getElementById('actions').scrollTop > 0)
      assert.equal(await scroll(), before)
    }
    await game.evaluate(() => leave())
    await page.waitForSelector('#chrono-frame',{state:'detached'})
    assert.notEqual(await page.evaluate(() => getComputedStyle(document.documentElement).overflowY),'hidden')
    assert.deepEqual(errors, [])
    console.log('CHRONO OK')
  } finally { await browser.close() }
}
test().catch(error => { console.error(error); process.exitCode = 1 })
