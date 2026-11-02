const { chromium } = require("@playwright/test");

const BASE = process.env.BASE || "http://localhost:3002";
const out = ".impeccable/review/v2";

(async () => {
  const browser = await chromium.launch();
  const report = { console: [], pageErrors: [], overflow: {}, clicks: [] };

  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.on("console", (m) => {
    if (m.type() === "error" || m.type() === "warning") report.console.push(`${m.type()}: ${m.text()}`);
  });
  page.on("pageerror", (e) => report.pageErrors.push(e.message));

  await page.goto(BASE, { waitUntil: "load", timeout: 60000 });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `${out}/hero-1440.png` });

  // full page
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(1500);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${out}/full-1440.png`, fullPage: true });

  // per section
  for (const id of ["tentang", "cara-kerja", "fitur", "template", "gratis", "tanya"]) {
    const el = await page.$(`#${id}`);
    if (!el) { report.clicks.push(`MISSING SECTION #${id}`); continue; }
    await el.scrollIntoViewIfNeeded();
    await page.waitForTimeout(700);
    await page.screenshot({ path: `${out}/sec-${id}.png` });
  }

  report.overflow.desktop = await page.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth,
    clientW: document.documentElement.clientWidth,
  }));

  // click-through
  const clickTest = async (sel, note) => {
    const href = await page.$eval(sel, (el) => el.getAttribute("href"));
    const before = await page.evaluate(() => window.scrollY);
    const expected = await page.evaluate((h) => {
      const el = document.querySelector(h);
      if (!el) return null;
      const mt = parseInt(getComputedStyle(el).scrollMarginTop || "0", 10) || 0;
      return Math.round(el.getBoundingClientRect().top + window.scrollY - mt);
    }, href);
    await page.click(sel);
    await page.waitForTimeout(1400);
    const after = await page.evaluate(() => window.scrollY);
    const hash = await page.evaluate(() => location.hash);
    report.clicks.push(`${note}: scroll ${before}->${after} expected ${expected} hash=${hash}`);
  };
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
  await clickTest('header nav a[href="#tentang"]', "nav tentang");
  await clickTest('header nav a[href="#fitur"]', "nav kapabilitas");
  await clickTest('header a[href="#gratis"]:has-text("Mulai susun")', "nav CTA");

  // faq accordion (item 0 open by default; toggling item 1 must open it)
  const btn = (await page.$$("#tanya button"))[1];
  if (btn) {
    await btn.click();
    await page.waitForTimeout(300);
    report.clicks.push(`faq toggle item2 aria-expanded=${await btn.getAttribute("aria-expanded")}`);
  }

  // focus visible on skip link, fresh page so focus start point is top
  const f = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await f.goto(BASE, { waitUntil: "load", timeout: 60000 });
  await f.waitForTimeout(800);
  await f.keyboard.press("Tab");
  report.clicks.push(`tab1 text=${(await f.evaluate(() => document.activeElement?.textContent))?.trim()}`);
  await f.close();

  // mobile
  const m = await browser.newPage({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  m.on("pageerror", (e) => report.pageErrors.push(`mobile: ${e.message}`));
  await m.goto(BASE, { waitUntil: "load", timeout: 60000 });
  await m.waitForTimeout(1200);
  await m.screenshot({ path: `${out}/m-hero.png` });
  await m.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await m.waitForTimeout(1200);
  await m.evaluate(() => window.scrollTo(0, 0));
  await m.waitForTimeout(600);
  await m.screenshot({ path: `${out}/m-full.png`, fullPage: true });
  report.overflow.mobile = await m.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth,
    clientW: document.documentElement.clientWidth,
  }));
  report.tapTargets = await m.evaluate(() => {
    const bad = [];
    document.querySelectorAll("a, button").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      if (r.height < 44) bad.push(`${el.tagName}:${(el.textContent || "").trim().slice(0, 24)} h=${Math.round(r.height)}`);
    });
    return bad;
  });

  // mobile menu
  await m.click('button[aria-controls="menu-ponsel"]');
  await m.waitForTimeout(400);
  report.clicks.push(`mobile menu open=${await m.evaluate(() => !document.getElementById("menu-ponsel").hidden)}`);
  await m.screenshot({ path: `${out}/m-menu.png` });
  await m.keyboard.press("Escape");
  await m.waitForTimeout(300);
  report.clicks.push(`mobile menu after Esc open=${await m.evaluate(() => !document.getElementById("menu-ponsel").hidden)}`);

  // 320px sanity
  const s = await browser.newPage({ viewport: { width: 320, height: 800 } });
  await s.goto(BASE, { waitUntil: "load", timeout: 60000 });
  await s.waitForTimeout(900);
  report.overflow.w320 = await s.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth,
    clientW: document.documentElement.clientWidth,
  }));
  await s.screenshot({ path: `${out}/w320.png` });

  console.log(JSON.stringify(report, null, 2));
  await browser.close();
})();
