const { chromium } = require("@playwright/test");

(async () => {
  const browser = await chromium.launch();

  const d = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await d.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await d.waitForTimeout(900);
  await d.screenshot({ path: ".impeccable/review/v-hero.png" });
  await d.evaluate(() => window.scrollTo(0, 3300));
  await d.waitForTimeout(900);
  await d.screenshot({ path: ".impeccable/review/v-show.png" });
  const gaps = await d.evaluate(() => {
    const out = {};
    for (const id of ["cara-kerja", "template", "fitur", "gratis", "tanya"]) {
      const el = document.getElementById(id);
      if (el) out[id] = Math.round(el.getBoundingClientRect().top + window.scrollY);
    }
    out.docH = document.documentElement.scrollHeight;
    const h1 = document.querySelector("h1");
    out.h1Bottom = Math.round(h1.getBoundingClientRect().bottom);
    const steps = document.querySelector("#cara-kerja h2");
    out.stepsH2 = Math.round(steps.getBoundingClientRect().top);
    return out;
  });
  console.log(JSON.stringify(gaps));

  const m = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await m.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await m.waitForTimeout(900);
  const mh = await m.evaluate(() => document.documentElement.scrollHeight);
  console.log("mobileDocH", mh);
  for (const [i, y] of [0, 900, 1800, 2700].entries()) {
    await m.evaluate((v) => window.scrollTo(0, v), y);
    await m.waitForTimeout(700);
    await m.screenshot({ path: `.impeccable/review/m-${i}.png` });
  }
  await browser.close();
})();
