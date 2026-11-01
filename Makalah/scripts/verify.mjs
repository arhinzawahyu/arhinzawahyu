import puppeteer from "puppeteer-core";
import { writeFileSync } from "node:fs";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const b = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--hide-scrollbars"] });
const p = await b.newPage();
const errs = [];
p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
p.on("pageerror", (e) => errs.push(String(e)));
const res = {};

for (const [W, H] of [[1440, 900], [390, 844]]) {
  await p.setViewport({ width: W, height: H });
  await p.goto("http://localhost:3000", { waitUntil: "networkidle2" });
  await p.evaluate(() => document.fonts.ready);
  await new Promise((r) => setTimeout(r, 1800));
  res[`landing-${W}`] = await p.evaluate(() => {
    const sheet = document.querySelector(".sheet");
    const sr = sheet.getBoundingClientRect();
    const tags = [...document.querySelectorAll(".guide-tag")]
      .slice(0, 4)
      .map((t) => {
        const r = t.getBoundingClientRect();
        return {
          text: t.textContent.trim(),
          shown: r.width > 0,
          fs: +parseFloat(getComputedStyle(t).fontSize).toFixed(2),
          inside:
            r.width === 0 ||
            (r.left >= sr.left - 0.5 &&
              r.right <= sr.right + 0.5 &&
              r.top >= sr.top - 0.5 &&
              r.bottom <= sr.bottom + 0.5),
          clippedL: +(sr.left - r.left).toFixed(1),
          clippedR: +(r.right - sr.right).toFixed(1),
        };
      })
      .filter((t) => t.shown);
    // text nodes of sheet vs guide tag overlap
    const leaves = [...sheet.querySelectorAll("*")].filter(
      (e) => !e.children.length && e.textContent.trim() && e.getBoundingClientRect().width > 0,
    );
    const overlaps = [];
    for (const t of document.querySelectorAll(".guide-tag")) {
      const a = t.getBoundingClientRect();
      for (const n of leaves) {
        const c = n.getBoundingClientRect();
        const ox = Math.min(a.right, c.right) - Math.max(a.left, c.left);
        const oy = Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top);
        if (ox > 0 && oy > 0) overlaps.push({ tag: t.textContent.trim(), text: n.textContent.trim().slice(0, 20), area: Math.round(ox * oy) });
      }
    }
    // scrolly contrast
    const stage = document.querySelector("#cara-kerja .space-y-6 > div:nth-of-type(2)");
    const h3 = stage?.querySelector("h3");
    const body = stage?.querySelector("p");
    const cs = body && getComputedStyle(body);
    const lum = (rgb) => {
      const [r, g, bl] = rgb.match(/\d+/g).map(Number).map((v) => {
        v /= 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
    };
    const ratio = (a, c) => {
      const l1 = lum(a), l2 = lum(c);
      return +((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)).toFixed(2);
    };
    return {
      tags,
      overlaps,
      scrollyInactive: cs ? { color: cs.color, opacity: cs.opacity, ratio: ratio(cs.color, "rgb(255,255,255)") } : null,
      h3Color: h3 && getComputedStyle(h3).color,
      animating: sheet.closest("[class*=w-]") && +getComputedStyle(document.querySelector(".desk .mx-auto")).opacity,
    };
  });
}

await p.goto("http://localhost:3000/masuk", { waitUntil: "networkidle2" });
await new Promise((r) => setTimeout(r, 600));
res.auth = await p.evaluate(() => {
  const btn = [...document.querySelectorAll("button")].find((b) => b.textContent.includes("Google"));
  const cs = getComputedStyle(btn);
  const lum = (rgb) => {
    const [r, g, bl] = rgb.match(/\d+/g).map(Number).map((v) => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const ratio = (a, c) => {
    const l1 = lum(a), l2 = lum(c);
    return +((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)).toFixed(2);
  };
  const bg = getComputedStyle(btn).backgroundColor;
  return {
    disabled: btn.disabled,
    tabIndex: btn.tabIndex,
    color: cs.color,
    bg,
    ratio: ratio(cs.color, bg),
    segeraFs: +parseFloat(getComputedStyle(btn.querySelector("span")).fontSize).toFixed(2),
  };
});

res.consoleErrors = errs;
await b.close();

// Regression checks: guide tags must not collide with sheet text, inactive
// scrolly copy must clear AA, Google button must be really disabled.
const fail = [];
for (const k of ["landing-1440", "landing-390"]) {
  if (res[k].overlaps.length) fail.push(`${k}: guide-tag overlaps ${JSON.stringify(res[k].overlaps)}`);
  if (!res[k].tags.every((t) => t.fs >= 12)) fail.push(`${k}: guide-tag under 12px`);
  if (!res[k].tags.every((t) => t.inside)) fail.push(`${k}: guide-tag outside sheet`);
}
if (res["landing-1440"].scrollyInactive?.ratio < 4.5) fail.push("scrolly inactive copy below 4.5:1");
if (!res.auth.disabled) fail.push("Google button not disabled");
if (res.auth.ratio < 4.5) fail.push(`Google button label ${res.auth.ratio}:1`);
if (res.auth.segeraFs < 12) fail.push("'segera' under 12px");
if (errs.length) fail.push(`console errors: ${errs.length}`);

writeFileSync("C:/Users/efef2/AppData/Local/Temp/opencode/verify.json", JSON.stringify(res, null, 1));
console.log(fail.length ? `FAIL\n${fail.join("\n")}` : "OK — all checks pass");
process.exit(fail.length ? 1 : 0);
