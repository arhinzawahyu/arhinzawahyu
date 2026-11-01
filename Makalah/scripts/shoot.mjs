import puppeteer from "puppeteer-core";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const OUT = path.join(process.cwd(), ".impeccable", "review");
mkdirSync(OUT, { recursive: true });
const BASE = "http://localhost:3000";
const log = [];

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ["--force-device-scale-factor=1", "--hide-scrollbars"],
});

const page = await browser.newPage();
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(String(e)));

await page.setViewport({ width: 1440, height: 900 });
await page.goto(BASE, { waitUntil: "networkidle2" });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: path.join(OUT, "landing-hero-1440.png") });
await page.screenshot({ path: path.join(OUT, "landing-full-1440.png"), fullPage: true });

// scrolly stage captures
for (const [i, y] of [0.3, 0.55, 0.8].entries()) {
  await page.evaluate((fy) => {
    const el = document.querySelector("#cara-kerja");
    window.scrollTo({ top: el.offsetTop + el.offsetHeight * fy, behavior: "instant" });
  }, y);
  await new Promise((r) => setTimeout(r, 900));
  await page.screenshot({ path: path.join(OUT, `scrolly-${i + 1}.png`) });
}

await page.setViewport({ width: 390, height: 844 });
await page.goto(BASE, { waitUntil: "networkidle2" });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: path.join(OUT, "landing-390.png"), fullPage: true });

// --- register through the UI ---------------------------------------------
await page.setViewport({ width: 1440, height: 900 });
await page.goto(BASE, { waitUntil: "networkidle2" });
await page.evaluate(() => {
  const b = [...document.querySelectorAll("button")].find((x) => /Coba sekarang/i.test(x.textContent));
  b?.click();
});
await new Promise((r) => setTimeout(r, 500));
const email = `uji${Date.now()}@kampus.ac.id`;
await page.waitForSelector("#auth-name", { visible: true });
await page.type("#auth-name", "Alya Uji");
await page.type("#auth-email", email);
await page.type("#auth-password", "rahasia123");
await page.screenshot({ path: path.join(OUT, "auth-dialog.png") });
await page.click('button[type="submit"]');
await page.waitForFunction(() => location.pathname === "/dashboard", { timeout: 20000 });
await new Promise((r) => setTimeout(r, 800));
await page.screenshot({ path: path.join(OUT, "dashboard-empty-1440.png") });

// --- create a makalah ----------------------------------------------------
await page.evaluate(() => {
  const b = [...document.querySelectorAll("button")].find((x) => /Buat makalah baru/i.test(x.textContent));
  b?.click();
});
await page.waitForSelector("#new-title", { visible: true });
await page.type("#new-title", "Pengaruh Literasi Digital terhadap Kualitas Penulisan Akademik Mahasiswa");
await page.screenshot({ path: path.join(OUT, "dashboard-new-dialog.png") });
await page.evaluate(() => {
  const b = [...document.querySelectorAll("button")].find((x) => /Buat dan buka/i.test(x.textContent));
  b?.click();
});
await page.waitForFunction(() => location.pathname.startsWith("/dashboard/makalah/"), { timeout: 20000 });
const makalahId = await page.evaluate(() => location.pathname.split("/").pop());
await page.waitForSelector("#f-campus", { visible: true, timeout: 25000 });

// fill identity
async function fill(id, value) {
  await page.click(id, { clickCount: 3 });
  await page.type(id, value);
}
await fill("#f-campus", "Universitas Hasanuddin");
await fill("#f-author", "Alya Rahmadani");
await fill("#f-nim", "H071231045");
await fill("#f-program", "Sastra Indonesia");
await fill("#f-city", "Makassar");
await fill("#f-year", "2026");
await new Promise((r) => setTimeout(r, 400));
await page.screenshot({ path: path.join(OUT, "wizard-step1.png") });

// step 2 + generate
await page.evaluate(() => {
  [...document.querySelectorAll("button")].find((x) => /Lanjut ke BAB I/i.test(x.textContent))?.click();
});
await page.waitForSelector("textarea#f-bab1", { visible: true });
await page.evaluate(() => {
  [...document.querySelectorAll("button")].find((x) => /Susun kerangka/i.test(x.textContent))?.click();
});
await page.waitForFunction(() => document.querySelector("#f-bab1")?.value.length > 100, { timeout: 15000 });
await page.screenshot({ path: path.join(OUT, "wizard-step2.png") });

// plant a PUEBI error and confirm the fixer surfaces it
await page.evaluate(() => {
  const ta = document.querySelector("#f-bab1");
  const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value").set;
  setter.call(ta, ta.value + "\n\nPraktek ini dimana aktifitas  penulisan menjadi beban .");
  ta.dispatchEvent(new Event("input", { bubbles: true }));
});
await new Promise((r) => setTimeout(r, 600));
const findingsText = await page.evaluate(() => document.body.innerText.match(/\d+ temuan PUEBI\/EYD/)?.[0] ?? null);
await page.screenshot({ path: path.join(OUT, "wizard-puebi.png") });

// citations
await page.goto(`${BASE}/dashboard/makalah/${makalahId}`, { waitUntil: "networkidle2" });
await page.waitForSelector('[data-step="5"]', { visible: true, timeout: 25000 });
await page.click('[data-step="5"]');
await page.waitForSelector("#c-authors", { visible: true });
await page.type("#c-authors", "Budi Santoso, Siti Aminah");
await page.type("#c-year", "2021");
await page.type("#c-title", "Literasi digital dan kompetensi menulis");
await page.type("#c-source", "Jurnal Pendidikan Bahasa");
await page.evaluate(() => {
  const sel = document.querySelector("#c-kind");
  const setter = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value").set;
  setter.call(sel, "journal");
  sel.dispatchEvent(new Event("change", { bubbles: true }));
});
await new Promise((r) => setTimeout(r, 300));
await page.type("#c-volume", "8");
await page.type("#c-issue", "2");
await page.type("#c-pages", "141-158");
await page.type("#c-doi", "10.21831/jpb.v8i2.1234");
await page.evaluate(() => {
  [...document.querySelectorAll("button")].find((x) => /Tambah sitasi/i.test(x.textContent))?.click();
});
await page.waitForFunction(() => /Daftar pustaka \(1\)/.test(document.body.innerText), { timeout: 15000 });
await page.screenshot({ path: path.join(OUT, "wizard-pustaka.png"), fullPage: true });

// --- export pdf ----------------------------------------------------------
const pdf = await page.evaluate(async (id) => {
  const res = await fetch(`/api/v1/export-pdf?id=${id}`);
  const buf = new Uint8Array(await res.arrayBuffer());
  return { status: res.status, type: res.headers.get("content-type"), bytes: buf.length, head: String.fromCharCode(...buf.slice(0, 5)) };
}, makalahId);

// dashboard with content
await page.goto(`${BASE}/dashboard`, { waitUntil: "networkidle2" });
await new Promise((r) => setTimeout(r, 600));
await page.screenshot({ path: path.join(OUT, "dashboard-filled-1440.png") });

await page.setViewport({ width: 390, height: 844 });
await page.goto(`${BASE}/dashboard`, { waitUntil: "networkidle2" });
await page.screenshot({ path: path.join(OUT, "dashboard-390.png") });
await page.goto(`${BASE}/dashboard/makalah/${makalahId}`, { waitUntil: "networkidle2" });
await page.screenshot({ path: path.join(OUT, "wizard-390.png"), fullPage: true });

log.push({ findingsText, pdf, email, errors });
writeFileSync(path.join(OUT, "report.json"), JSON.stringify({ findingsText, pdf, errors }, null, 2));
console.log(JSON.stringify({ findingsText, pdf, errors: errors.slice(0, 8) }, null, 2));
await browser.close();
