const { chromium } = require("@playwright/test");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.on("pageerror", (e) => console.log("PAGEERROR:", e.message));
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);

  const height = await page.evaluate(() => document.body.scrollHeight);
  console.log("docHeight", height);

  const spots = [700, 1500, 2300, 3100, 3900, 4700, 5500, 6300];
  for (const y of spots) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(900);
    const state = await page.evaluate(() => {
      const faded = [...document.querySelectorAll("[data-reveal]")].map((el) => ({
        op: +getComputedStyle(el).opacity,
        t: el.getAttribute("data-reveal"),
        y: Math.round(el.getBoundingClientRect().top),
      }));
      return { scrollY: Math.round(window.scrollY), hidden: faded.filter((f) => f.op < 0.9).length, faded: faded.slice(0, 6) };
    });
    console.log(JSON.stringify(state));
    await page.screenshot({ path: `.impeccable/review/scroll-${y}.png` });
  }
  await browser.close();
})();
