const { chromium } = require("@playwright/test");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(800);

  const info = await page.evaluate(() => {
    const stage = document.querySelector("#template .relative");
    const sec = document.getElementById("template");
    return {
      secTop: sec.getBoundingClientRect().top + window.scrollY,
      stageTop: stage.getBoundingClientRect().top + window.scrollY,
      stageH: stage.getBoundingClientRect().height,
      docH: document.documentElement.scrollHeight,
    };
  });
  console.log(JSON.stringify(info));

  for (const y of [2200, 2600, 3000, 3400, 3800]) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(800);
    await page.screenshot({ path: `.impeccable/review/sc-${y}.png` });
  }

  // measure panels geometry at final stage
  await page.evaluate(() => window.scrollTo(0, 3400));
  await page.waitForTimeout(800);
  const geo = await page.evaluate(() => {
    return [...document.querySelectorAll("#template .paper")].map((el) => {
      const r = el.getBoundingClientRect();
      return {
        top: Math.round(r.top),
        h: Math.round(r.height),
        op: getComputedStyle(el).opacity,
        contentH: Math.round(el.scrollHeight),
      };
    });
  });
  console.log(JSON.stringify(geo));

  await browser.close();
})();
