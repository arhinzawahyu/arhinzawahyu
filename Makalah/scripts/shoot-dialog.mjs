import puppeteer from "puppeteer-core";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const OUT = path.join(process.cwd(), ".impeccable", "review");
const BASE = "http://localhost:3000";

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ["--force-device-scale-factor=1", "--hide-scrollbars"],
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });

const email = `dlg${Date.now()}@kampus.ac.id`;
await page.goto(BASE, { waitUntil: "networkidle2" });
await page.evaluate(() => {
  [...document.querySelectorAll("button")].find((x) => /Coba sekarang/i.test(x.textContent))?.click();
});
await new Promise((r) => setTimeout(r, 500));
await page.waitForSelector("#auth-name", { visible: true });
await page.type("#auth-name", "Alya Uji");
await page.type("#auth-email", email);
await page.type("#auth-password", "rahasia123");
await page.click('button[type="submit"]');
await page.waitForFunction(() => location.pathname === "/dashboard", { timeout: 20000 });
await new Promise((r) => setTimeout(r, 800));

await page.evaluate(() => {
  [...document.querySelectorAll("button")].find((x) => /Buat makalah baru/i.test(x.textContent))?.click();
});
await page.waitForSelector("#new-title", { visible: true });
await page.type("#new-title", "Analisis Wacana Kritis pada Rubrik Opini");
await new Promise((r) => setTimeout(r, 400));
await page.screenshot({ path: path.join(OUT, "dashboard-new-dialog.png") });
await browser.close();
console.log("ok");
