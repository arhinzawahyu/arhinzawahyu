const { chromium } = require("@playwright/test");

function lum(r, g, b) {
  const f = (c) => {
    c /= 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
function parse(s) {
  const m = s.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)/);
  return m ? { r: +m[1], g: +m[2], b: +m[3], a: m[4] === undefined ? 1 : +m[4] } : null;
}
function blend(fg, bg) {
  return {
    r: fg.r * fg.a + bg.r * (1 - fg.a),
    g: fg.g * fg.a + bg.g * (1 - fg.a),
    b: fg.b * fg.a + bg.b * (1 - fg.a),
  };
}
function ratio(a, b) {
  const L1 = lum(a.r, a.g, a.b), L2 = lum(b.r, b.g, b.b);
  return (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);

  // 1. heading outline
  const headings = await page.evaluate(() =>
    [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].map((h) => ({
      tag: h.tagName,
      text: h.textContent.trim().slice(0, 48),
      hidden: !h.offsetParent && getComputedStyle(h).position !== "fixed",
    })),
  );

  // 2. contrast of every visible text node
  const contrast = await page.evaluate(() => {
    const out = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const seen = new Set();
    let n;
    while ((n = walker.nextNode())) {
      const t = n.textContent.trim();
      if (!t) continue;
      const el = n.parentElement;
      if (seen.has(el)) continue;
      seen.add(el);
      if (el.closest("[aria-hidden='true']")) continue;
      const cs = getComputedStyle(el);
      if (cs.visibility === "hidden" || cs.display === "none" || +cs.opacity === 0) continue;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) continue;
      let bgEl = el, bg = null;
      while (bgEl) {
        const c = getComputedStyle(bgEl).backgroundColor;
        const p = c.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)/);
        if (p && (p[4] === undefined || +p[4] > 0.9) && !(p[1] === "0" && p[2] === "0" && p[3] === "0" && p[4] === "0")) {
          bg = { r: +p[1], g: +p[2], b: +p[3] };
          break;
        }
        bgEl = bgEl.parentElement;
      }
      if (!bg) bg = { r: 255, g: 255, b: 255 };
      const grad = [el, ...(el.parentElement ? [el.parentElement, el.parentElement.parentElement] : [])]
        .filter(Boolean)
        .some((e) => getComputedStyle(e).backgroundImage !== "none");
      out.push({
        text: t.slice(0, 40),
        cls: (el.className || "").toString().slice(0, 70),
        color: cs.color,
        bg: `rgb(${bg.r},${bg.g},${bg.b})`,
        grad,
        size: cs.fontSize,
        weight: cs.fontWeight,
      });
    }
    return out;
  });

  const fails = [];
  const gradFails = [];
  for (const c of contrast) {
    const fg = parse(c.color);
    const bg = parse(c.bg);
    if (!fg || !bg) continue;
    const eff = fg.a < 1 ? blend(fg, bg) : fg;
    const cr = ratio(eff, bg);
    const large = parseFloat(c.size) >= 24 || (parseFloat(c.size) >= 18.66 && +c.weight >= 700);
    const need = large ? 3 : 4.5;
    if (cr < need) (c.grad ? gradFails : fails).push({ ...c, ratio: +cr.toFixed(2), need });
  }

  // 3. touch targets
  const targets = await page.evaluate(() =>
    [...document.querySelectorAll("a,button,[role=button],input,summary")]
      .filter((e) => e.offsetParent !== null || getComputedStyle(e).position === "fixed")
      .map((e) => {
        const r = e.getBoundingClientRect();
        return {
          tag: e.tagName,
          label: (e.textContent || e.getAttribute("aria-label") || "").trim().slice(0, 34),
          w: Math.round(r.width),
          h: Math.round(r.height),
        };
      })
      .filter((t) => t.w && (t.w < 44 || t.h < 44)),
  );

  console.log("HEADINGS", JSON.stringify(headings));
  console.log("CONTRAST_FAILS", JSON.stringify(fails, null, 1));
  console.log("GRADIENT_CONTEXT", JSON.stringify(gradFails.map((f) => ({ t: f.text, r: f.ratio, n: f.need })), null, 1));
  console.log("SMALL_TARGETS", JSON.stringify(targets));

  // 4. overflow at narrow widths
  for (const w of [320, 375, 768]) {
    const p = await browser.newPage({ viewport: { width: w, height: 800 } });
    await p.goto("http://localhost:3000", { waitUntil: "networkidle" });
    await p.waitForTimeout(700);
    const o = await p.evaluate(() => ({
      docW: document.documentElement.scrollWidth,
      winW: window.innerWidth,
      offenders: [...document.querySelectorAll("*")]
        .filter((e) => e.getBoundingClientRect().right > window.innerWidth + 1)
        .slice(0, 8)
        .map((e) => `${e.tagName}.${(e.className || "").toString().slice(0, 50)}`),
    }));
    console.log("OVERFLOW", w, JSON.stringify(o));
    await p.close();
  }

  // 5. reduced motion: hero + reveals visible?
  const rm = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  await rm.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await rm.waitForTimeout(600);
  const rmState = await rm.evaluate(() => {
    const h1 = document.querySelector("h1");
    const cs = getComputedStyle(h1);
    const parent = h1.closest(".hero-stack") || h1.parentElement;
    return {
      h1Opacity: cs.opacity,
      stackOpacity: getComputedStyle(parent).opacity,
      stackTransform: getComputedStyle(parent).transform,
      reveals: [...document.querySelectorAll("[style*='opacity']")].length,
      heroBox: h1.getBoundingClientRect().height,
    };
  });
  console.log("REDUCED", JSON.stringify(rmState));
  await rm.screenshot({ path: ".impeccable/review/qa-reduced.png" });

  await browser.close();
})();
