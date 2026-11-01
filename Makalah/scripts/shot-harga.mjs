import puppeteer from "puppeteer-core";
import path from "node:path";
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const OUT = path.join(process.cwd(), ".impeccable", "review");
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--hide-scrollbars"] });
const page = await browser.newPage();
for (const [w, h, tag] of [[1440, 900, "1440"], [390, 844, "390"]]) {
  await page.setViewport({ width: w, height: h });
  await page.goto("http://localhost:3000", { waitUntil: "networkidle2" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(OUT, `top-${tag}.png`) });
  await page.evaluate(() => {
    const el = document.querySelector("#harga");
    window.scrollTo({ top: el.offsetTop - 20, behavior: "instant" });
  });
  await new Promise((r) => setTimeout(r, 700));
  const el = await page.$("#harga");
  await el.screenshot({ path: path.join(OUT, `harga-${tag}.png`) });
}
console.log("ok");
await browser.close();
