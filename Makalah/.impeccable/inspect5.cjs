const { chromium } = require("@playwright/test");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.on("pageerror", (e) => console.log("PAGEERROR:", e.message));
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  await page.evaluate(async () => {
    const { gsap } = await import("/_next/static/chunks/node_modules_gsap_index_js.js").catch(() => ({}));
    window.__probe = "import-failed";
  }).catch(() => {});

  // generic probe: use an element and CSS-based gsap from page's own bundle via ScrollTrigger var? fallback below
  const res = await page.evaluate(async () => {
    const d = document.createElement("div");
    document.body.appendChild(d);
    // find gsap from any tween already on page
    const t = window.gsap;
    return { hasWindowGsap: !!t };
  });
  console.log(res);

  // scroll behaviour probe
  await page.evaluate(() => window.scrollTo(0, 1400));
  await page.waitForTimeout(1200);
  const afterScroll = await page.evaluate(() => ({
    y: Math.round(window.scrollY),
    papers: [...document.querySelectorAll(".paper")].slice(0, 3).map((p) => getComputedStyle(p).transform),
    nav: document.querySelector("header")?.className?.slice(0, 120),
  }));
  console.log(JSON.stringify(afterScroll, null, 2));
  await browser.close();
})();
