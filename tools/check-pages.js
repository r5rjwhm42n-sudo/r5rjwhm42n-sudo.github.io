// Load every page on desktop and phone: page errors, console errors and sideways scrolling.
// Serve the site first: python3 -m http.server 8765 (from the repo root), then: node tools/check-pages.js
// Optional: node tools/check-pages.js football/ basketball/   (only those pages)
const { chromium, devices } = require('playwright');
const ALL = ['', 'fall.html', 'football/', 'soccer/', 'soccer/?team=boys', 'field-hockey/', 'volleyball/', 'cross-country/', 'golf/', 'esports/',
  'basketball/', 'basketball/?team=girls', 'hockey/', 'hockey/?team=girls', 'wrestling/', 'indoor-track/', 'indoor-track/?team=girls', 'swim-dive/', 'gymnastics/', 'hall-of-fame/', 'hall-of-fame/#hockey'];
const PAGES = process.argv.length > 2 ? process.argv.slice(2) : ALL;
(async () => {
  const b = await chromium.launch();
  let bad = 0;
  for (const [kind, opts] of [['desk', { viewport: { width: 1280, height: 900 } }], ['phone', { ...devices['iPhone 13'] }]]) {
    const c = await b.newContext({ ...opts, timezoneId: 'America/New_York' });
    await c.addInitScript(() => { try { localStorage.setItem('df-menu-hint', 'seen'); } catch (e) {} });
    for (const u of PAGES) {
      const p = await c.newPage(); const errs = [];
      p.on('pageerror', (e) => errs.push(e.message));
      p.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource|net::ERR/.test(m.text())) errs.push(m.text()); });
      await p.goto('http://localhost:8765/' + u, { waitUntil: 'networkidle' }); await p.waitForTimeout(700);
      const side = await p.evaluate((w) => document.documentElement.scrollWidth > w, p.viewportSize().width);   // the real screen width: on a phone innerWidth grows with the page
      if (errs.length || side) bad++;
      console.log(`${errs.length || side ? 'XX' : 'ok'} [${kind}] /${u}${side ? ' SIDEWAYS' : ''}${errs.length ? ' ERR ' + errs.join(' ; ') : ''}`);
      await p.close();
    }
    await c.close();
  }
  await b.close();
  console.log(bad ? `${bad} problem(s)` : 'all clean');
})();
