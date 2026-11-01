import puppeteer from "puppeteer-core";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const BASE = "http://localhost:3000";

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
const page = await browser.newPage();
const logs = [];
page.on("console", (m) => logs.push(`${m.type()}: ${m.text()}`));
page.on("pageerror", (e) => logs.push(`pageerror: ${e}`));
page.on("response", (r) => r.status() >= 400 && logs.push(`${r.status()} ${r.url()}`));

await page.setViewport({ width: 1440, height: 900 });
await page.goto(BASE, { waitUntil: "networkidle2" });

const email = `uji${Date.now()}@kampus.ac.id`;
await page.evaluate(() => {
  [...document.querySelectorAll("button")].find((x) => /Coba sekarang/i.test(x.textContent))?.click();
});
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
await page.type("#new-title", "Uji coba makalah");
await page.evaluate(() => {
  [...document.querySelectorAll("button")].find((x) => /Buat dan buka/i.test(x.textContent))?.click();
});
await new Promise((r) => setTimeout(r, 4000));
console.log("URL:", page.url());
console.log("TEXT:\n", (await page.evaluate(() => document.body.innerText)).slice(0, 1200));
console.log("IDS:", await page.evaluate(() => [...document.querySelectorAll("[id]")].map((e) => e.id).join(",")));
console.log("LOGS:\n", logs.slice(-30).join("\n"));
await page.screenshot({ path: ".impeccable/review/debug-wizard.png" });
await browser.close();
