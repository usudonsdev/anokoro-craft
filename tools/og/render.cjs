// og.png を作り直す。使い方は README の「og.png を作り直す」。
// 手元のサーバー（python3 -m http.server 8765）で tools/og/og.html を開き、1200×630 で書き出す。
const { chromium } = require("playwright");

(async () => {
  const url = process.argv[2] || "http://localhost:8765/tools/og/og.html";
  const out = process.argv[3] || "og.png";
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
    await page.goto(url, { waitUntil: "networkidle" });
    // 書体が届かないまま書き出すと別の書体の画像になるので、届いたことを確かめる
    const ok = await page.evaluate(async () => {
      await document.fonts.load('40px "DotGothic16"', "あのころクラフト版");
      return document.fonts.check('40px "DotGothic16"', "あのころクラフト版");
    });
    if (!ok) throw new Error("DotGothic16 を読み込めませんでした");
    await page.locator("#og").screenshot({ path: out });
    console.log(`書き出しました: ${out}`);
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e.message); process.exit(1); });
