import puppeteer from "puppeteer-core";
import path from "node:path";
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const OUT = path.join(process.cwd(), ".impeccable", "review");
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--hide-scrollbars"] });
const page = await browser.newPage();
const shots = [];
const shot = async (name, opts = {}) => {
  await page.screenshot({ path: path.join(OUT, name + ".png"), ...opts });
  shots.push(name);
};

for (const [w, h, tag] of [[1440, 900, "1440"], [390, 844, "390"]]) {
  await page.setViewport({ width: w, height: h });
  await page.goto("http://localhost:3000", { waitUntil: "networkidle2" });
  await page.evaluate(() => document.fonts.ready);
  await shot(`l-hero-${tag}`);
  await page.evaluate(() => {
    const el = document.querySelector("#cara-kerja");
    window.scrollTo({ top: el.offsetTop + el.offsetHeight * 0.55, behavior: "instant" });
  });
  await new Promise((r) => setTimeout(r, 900));
  await shot(`l-scrolly-${tag}`);
  await page.evaluate(() => {
    const el = document.querySelector("#cara-kerja");
    window.scrollTo({ top: el.offsetTop + el.offsetHeight * 0.98, behavior: "instant" });
  });
  await new Promise((r) => setTimeout(r, 900));
  await shot(`l-format-${tag}`);
}
console.log(shots.join("\n"));
await browser.close();
