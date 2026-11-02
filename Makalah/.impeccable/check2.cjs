const { chromium } = require("@playwright/test");

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await p.waitForTimeout(800);
  const r = await p.evaluate(() => {
    const footer = document.querySelector("footer a");
    const h = footer ? Math.round(footer.getBoundingClientRect().height) : -1;
    const small = [...document.querySelectorAll("a,button")].filter((e) => e.offsetParent && e.getBoundingClientRect().height < 44 && e.getBoundingClientRect().height > 0)
      .map((e) => ({ t: (e.textContent || "").trim().slice(0, 24), h: Math.round(e.getBoundingClientRect().height) }));
    return { footerH: h, small };
  });
  console.log(JSON.stringify(r, null, 1));
  await b.close();
})();