const {chromium} = require("@playwright/test");
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({viewport: {width: 1440, height: 900}});
  await p.goto("http://localhost:3000", {waitUntil: "networkidle"});
  await p.screenshot({path: ".impeccable/review/final-hero-v2.png"});
  await b.close();
  console.log("hero v2 saved");
})();
