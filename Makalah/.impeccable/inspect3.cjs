const { chromium } = require("@playwright/test");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.on("console", (m) => console.log("PAGE:", m.type(), m.text()));
  page.on("pageerror", (e) => console.log("PAGEERROR:", e.message));
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  for (let i = 0; i < 10; i++) {
    const op = await page.evaluate(() => {
      const p = document.querySelector(".paper")?.parentElement;
      return p ? getComputedStyle(p).opacity : null;
    });
    console.log(i * 500 + "ms", op);
    await page.waitForTimeout(500);
  }
  await browser.close();
})();
