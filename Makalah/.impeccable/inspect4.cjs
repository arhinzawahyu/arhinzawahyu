const { chromium } = require("@playwright/test");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.on("pageerror", (e) => console.log("PAGEERROR:", e.message));
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  console.log(
    await page.evaluate(
      () =>
        new Promise((res) => {
          let n = 0;
          const t0 = performance.now();
          const loop = () => {
            n++;
            if (performance.now() - t0 < 1000) requestAnimationFrame(loop);
            else res({ rafFrames: n, vis: document.visibilityState, hidden: document.hidden });
          };
          requestAnimationFrame(loop);
        }),
    ),
  );
  await browser.close();
})();
