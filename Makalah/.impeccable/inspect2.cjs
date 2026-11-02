const { chromium } = require("@playwright/test");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(2500);

  const out = await page.evaluate(() => {
    const el = document.elementFromPoint(1000, 400);
    const papers = [...document.querySelectorAll(".paper")].slice(0, 3);
    return {
      top: el ? el.className + " | " + el.tagName : null,
      chain: (() => {
        const arr = [];
        let n = el;
        while (n && arr.length < 6) {
          arr.push(`${n.tagName}.${(n.className || "").toString().slice(0, 40)} z=${getComputedStyle(n).zIndex} op=${getComputedStyle(n).opacity} pos=${getComputedStyle(n).position}`);
          n = n.parentElement;
        }
        return arr;
      })(),
      papers: papers.map((p) => {
        const r = p.getBoundingClientRect();
        const cs = getComputedStyle(p);
        return {
          op: cs.opacity,
          vis: cs.visibility,
          disp: cs.display,
          z: cs.zIndex,
          pos: cs.position,
          bg: cs.backgroundColor,
          border: cs.borderTopColor,
          rect: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)],
          parentOp: getComputedStyle(p.parentElement).opacity,
        };
      }),
    };
  });
  console.log(JSON.stringify(out, null, 2));
  await browser.close();
})();
