// Run with: node tests/landing.check.mjs http://localhost:3111
const base = process.argv[2] ?? "http://localhost:3111";
const html = await (await fetch(base + "/")).text();
const cssHref = html.match(/href="(\/_next\/static\/css\/[^"]+)"/)?.[1];
const css = cssHref ? await (await fetch(base + cssHref)).text() : "";

const ids = [...html.matchAll(/id="([\w-]+)"/g)].map((m) => m[1]);
const anchors = [...html.matchAll(/href="(#[^"]+)"/g)].map((m) => m[1]);
const broken = anchors.filter((a) => !ids.includes(a.slice(1)));

const checks = [
  ["page served", html.includes("Makalahin")],
  ["no em dash", !html.includes("\u2014")],
  ["sections present", ["atas", "alur", "fitur", "format", "mulai"].every((id) => ids.includes(id))],
  ["all anchors resolve", broken.length === 0],
  ["email form works", /<input id="email" type="email"/.test(html.replace(/\s+/g, " "))],
  ["no dead login CTA", !/href="\/dashboard"/.test(html)],
  ["patterns applied", /pattern-rain/.test(html) && /pattern-grid/.test(html) && /pattern-grid-tight/.test(html) && /pattern-glow/.test(html)],
  ["light theme applied", /--color-night:\s*#eef5ff/i.test(css) && /bg-night/.test(html)],
  ["dark palette gone", !/#080616|#1a1953|#a9b4ff/i.test(css)],
  ["no light ghost button name", !/btn3d-light/.test(html)],
];

let failed = 0;
for (const [name, ok] of checks) {
  if (!ok) failed++;
  console.log(`${ok ? "PASS" : "FAIL"} ${name}`);
}
if (broken.length) console.log("broken anchors:", broken.join(", "));
process.exitCode = failed ? 1 : 0;
