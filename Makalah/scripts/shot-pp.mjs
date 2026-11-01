import puppeteer from "puppeteer-core";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const OUT = path.join(process.cwd(), ".impeccable", "review");
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--hide-scrollbars"] });
const page = await browser.newPage();

for (const [w, h, tag] of [
  [1440, 900, "1440"],
  [390, 844, "390"],
]) {
  await page.setViewport({ width: w, height: h });
  await page.goto("http://localhost:3000", { waitUntil: "networkidle2" });
  await page.evaluate(() => document.fonts.ready);
  await new Promise((r) => setTimeout(r, 900));
  await page.screenshot({ path: path.join(OUT, `pp-top-${tag}.png`) });

  for (const id of ["cara-kerja", "format", "harga"]) {
    await page.evaluate((sel) => {
      const el = document.getElementById(sel);
      window.scrollTo({ top: el.offsetTop - 16, behavior: "instant" });
    }, id);
    await new Promise((r) => setTimeout(r, 800));
    await page.screenshot({ path: path.join(OUT, `pp-${id}-${tag}.png`) });
  }
  await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }));
  await new Promise((r) => setTimeout(r, 500));
  await page.screenshot({ path: path.join(OUT, `pp-footer-${tag}.png`) });
}

console.log("ok");
await browser.close();
