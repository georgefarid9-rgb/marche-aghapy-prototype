// Responsive smoke checks use a disposable database and export directory.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { chromium } = require('playwright');
const root = path.join(__dirname, '..');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'aghapy-responsive-'));
process.env.SQLITE_PATH = path.join(dir, 'test.sqlite');
process.env.REPORT_EXPORT_DIR = path.join(dir, 'exports');
let server, browser, sequelize;
async function run() {
  for (const script of ['setupDatabase.js', 'seedDatabase.js', 'seedDemoData.js']) {
    execFileSync(process.execPath, [path.join(__dirname, script)], { cwd: root, env: process.env, stdio: 'ignore' });
  }
  sequelize = require('../src/database');
  server = require('../src/web/server').createApp().listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  browser = await chromium.launch({ headless: true });
  let count = 0;
  for (const width of [360, 390, 768, 1024, 1440]) {
    for (const lang of ['en', 'fr']) for (const role of ['OWN-001', 'EMP-001']) {
      if (process.env.CAPTURE_SCREENSHOTS === '1' && (lang !== 'en' || role !== 'OWN-001' || ![390, 1440].includes(width))) continue;
      const context = await browser.newContext({ viewport: { width, height: 900 } });
      await context.addInitScript(({ lang, role }) => { localStorage.setItem('lang', lang); sessionStorage.setItem('signedInAs', role); }, { lang, role });
      for (const route of ['dashboard', 'inventory', 'profiles', 'accounting', 'schedule', 'support']) {
        if (process.env.CAPTURE_SCREENSHOTS === '1' && width === 390 && route !== 'inventory') continue;
        const page = await context.newPage();
        const errors = [];
        page.on('pageerror', e => errors.push(e.stack));
        await page.goto(`http://127.0.0.1:${server.address().port}/#/${route}`, { waitUntil: 'networkidle' });
        await page.waitForFunction(route => document.querySelector(`.sidenav a[data-section="${route}"].active`), route);
        await page.locator('#main h1').waitFor();
        const overflow = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, viewport: innerWidth }));
        assert.ok(overflow.width <= overflow.viewport, `${width} ${lang} ${role} ${route}: ${JSON.stringify(overflow)}`);
        assert.deepEqual(errors, [], `${width} ${lang} ${role} ${route}`);
        if (process.env.CAPTURE_SCREENSHOTS === '1' && lang === 'en' && role === 'OWN-001' && (width === 1440 || (width === 390 && route === 'inventory'))) {
          const target = path.join(root, 'docs', 'screenshots');
          fs.mkdirSync(target, { recursive: true });
          await page.screenshot({ path: path.join(target, `${route}${width === 390 ? '-mobile' : ''}.png`), fullPage: true });
        }
        count++;
        await page.close();
      }
      await context.close();
    }
  }
  console.log(process.env.CAPTURE_SCREENSHOTS === '1' ? `PASS: ${count} sample-data screenshots captured.` : `PASS: ${count} responsive route checks across five widths, two languages and two roles.`);
}
run().catch(error => { console.error(error); process.exitCode = 1; }).finally(async () => {
  if (browser) await browser.close();
  if (server) await new Promise(resolve => server.close(resolve));
  if (sequelize) await sequelize.close();
  fs.rmSync(dir, { recursive: true, force: true });
});
