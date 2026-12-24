// 最初の画面のサムネイルを作る。npm run build と npx vite preview --port 4173 を起動してから
//   node scripts/thumbs.cjs
// を実行すると public/thumbs/{a,b,c,d}.png ができる（Playwright が必要）。その後 幅520pxの webp に変換して使う
const { chromium } = require('playwright')
const path = require('path')

;(async () => {
  const b = await chromium.launch()
  const ctx = await b.newContext({ viewport: { width: 390, height: 888 }, deviceScaleFactor: 2 })
  const p = await ctx.newPage()
  for (const id of ['a', 'b', 'c', 'd']) {
    await p.goto(`http://localhost:4173/#/${id}`)
    await p.waitForTimeout(1200)
    const phone = p.locator('main').first().locator('xpath=..')
    await phone.screenshot({ path: path.join(__dirname, '..', 'public', 'thumbs', `${id}.png`) })
  }
  await b.close()
})()
