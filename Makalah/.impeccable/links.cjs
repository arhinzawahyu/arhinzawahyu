const { chromium } = require("@playwright/test");

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await p.waitForTimeout(800);
  const r = await p.evaluate(() => {
    const ids = [...document.querySelectorAll("[id]")].map((e) => e.id);
    const links = [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href"));
    const btns = [...document.querySelectorAll("button")].map((b) => (b.textContent || "").trim().slice(0, 20));
    const dead = links.filter((h) => h.startsWith("#") && !ids.includes(h.slice(1)));
    const nav = [...document.querySelectorAll("nav a")].map((a) => a.getAttribute("href"));
    return { ids, links, dead, nav, btns };
  });
  console.log(JSON.stringify(r, null, 1));
  await b.close();
})();