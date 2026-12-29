// Local render helper: opens the built site in headless Chrome, waits for the
// model to finish loading, jumps to each requested progress and screenshots.
// usage: node shot.mjs <baseUrl> <outDir> <progress,progress,...> [width] [height] [label]
import puppeteer from 'puppeteer-core'
import fs from 'node:fs'

const [baseUrl, outDir, stopsArg, w = '1600', h = '900', label = 'shot'] = process.argv.slice(2)
const stops = (stopsArg || '0.3').split(',').map(Number)
fs.mkdirSync(outDir, { recursive: true })

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  protocolTimeout: 240000,
  args: [
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--use-gl=angle',
    '--use-angle=swiftshader-webgl',
    '--enable-unsafe-swiftshader',
    '--hide-scrollbars',
    `--window-size=${w},${h}`,
  ],
})

const page = await browser.newPage()
await page.setViewport({ width: Number(w), height: Number(h), deviceScaleFactor: 1 })
page.on('console', (m) => {
  const t = m.text()
  console.log('[page]', m.type(), t.slice(0, 200))
})
page.on('pageerror', (e) => console.log('[pageerror]', String(e).slice(0, 400)))

const url = baseUrl.replace(/\/$/, '') + '/?lite=1'
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 })

// wait until the loading overlay reports 100% (or gives up after 90s)
const start = Date.now()
let ready = false
while (Date.now() - start < 90000) {
  const isReady = await page.evaluate(() => Boolean(window.__villaReady))
  if (isReady) {
    ready = true
    break
  }
  await new Promise((r) => setTimeout(r, 1000))
}
console.log('assets ready:', ready, 'after', Math.round((Date.now() - start) / 1000), 's')
await new Promise((r) => setTimeout(r, 2500))

for (const p of stops) {
  await page.evaluate((prog) => {
    if (window.__setProgress) window.__setProgress(prog)
    else {
      const max = document.documentElement.scrollHeight - window.innerHeight
      window.scrollTo({ top: prog * max, behavior: 'auto' })
    }
  }, p)
  await new Promise((r) => setTimeout(r, 2500))
  const file = `${outDir}/${label}-${String(p).replace('.', '_')}.png`
  await page.screenshot({ path: file })
  console.log('saved', file)
}

await browser.close()
