import puppeteer from "puppeteer-core";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const BASE = "http://localhost:3000";
const OUT = ".impeccable/review/";

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
const page = await browser.newPage();
const logs = [];
page.on("pageerror", (e) => logs.push(String(e)));

await page.setViewport({ width: 390, height: 844 });
await page.goto(BASE, { waitUntil: "networkidle2" });
await page.evaluate(() => document.fonts.ready);
await new Promise((r) => setTimeout(r, 1600));
await page.screenshot({ path: OUT + "m-hero.png" });
const box = await page.evaluate(() => {
  const s = document.querySelector(".sheet");
  const d = document.querySelector(".desk");
  const r = s?.getBoundingClientRect();
  const dr = d?.getBoundingClientRect();
  return { sheet: r && { w: r.width, h: r.height, top: r.top }, desk: dr && { w: dr.width, h: dr.height, top: dr.top }, op: s && getComputedStyle(s.parentElement).opacity };
});
console.log(JSON.stringify(box), logs.join("\n"));
await browser.close();
