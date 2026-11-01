import puppeteer from "puppeteer-core";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const OUT = path.join(process.cwd(), ".impeccable", "review");
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--hide-scrollbars"] });
const page = await browser.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

await page.setViewport({ width: 1440, height: 900 });
await page.goto("http://localhost:3000", { waitUntil: "networkidle2" });
await page.evaluate(() => document.fonts.ready);

for (let x = 120; x <= 900; x += 40) {
  await page.mouse.move(x, 260 + Math.sin(x / 90) * 90);
  await new Promise((r) => setTimeout(r, 16));
}
await new Promise((r) => setTimeout(r, 250));

const ink = await page.evaluate(() => {
  const c = document.querySelector("canvas");
  if (!c) return "NO_CANVAS";
  const d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data;
  let n = 0;
  for (let i = 3; i < d.length; i += 4) if (d[i] > 0) n++;
  return { painted: n, w: c.width, h: c.height };
});
console.log("canvas:", JSON.stringify(ink));
console.log("scrollWidth ok:", await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));

await page.screenshot({ path: path.join(OUT, "pp-trail-1440.png") });

await page.setViewport({ width: 390, height: 844 });
await page.goto("http://localhost:3000", { waitUntil: "networkidle2" });
const reduced = await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]).then(() => page.reload({ waitUntil: "networkidle2" }));
await new Promise((r) => setTimeout(r, 500));
console.log("reduced-motion painted:", await page.evaluate(() => {
  const c = document.querySelector("canvas");
  const d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data;
  let n = 0;
  for (let i = 3; i < d.length; i += 4) if (d[i] > 0) n++;
  return n;
}));
console.log("mobile scrollWidth ok:", await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));
console.log("errors:", JSON.stringify(errors));
await browser.close();
