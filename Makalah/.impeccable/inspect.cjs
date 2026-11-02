const { chromium } = require("@playwright/test");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push("PAGEERROR: " + e.message));
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(3000);

  const info = await page.evaluate(() => {
    const q = (s) => document.querySelector(s);
    const cs = (el) => (el ? getComputedStyle(el) : null);
    const stack = document.querySelectorAll(".paper");
    return {
      papers: [...stack].map((el) => ({
        opacity: cs(el).opacity,
        transform: cs(el).transform,
        bg: cs(el).backgroundColor,
        rect: el.getBoundingClientRect().toJSON(),
      })),
      scrollY: window.scrollY,
      docH: document.documentElement.scrollHeight,
      bodyOverflow: cs(document.body).overflowX,
    };
  });
  console.log(JSON.stringify(info, null, 2));
  console.log("ERRORS:", JSON.stringify(errors, null, 2));
  await browser.close();
})();
