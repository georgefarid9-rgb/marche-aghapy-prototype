// Each verification script creates its own disposable database and exports.
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const scripts = [
  'verifyPrototype2Integration.js', 'verifyInventoryWeb.js',
  'verifyInventoryBrowser.js', 'verifyExpiryReconciliation.js',
  'verifyFeature6Migration.js', 'verifyRemainingMigrations.js', 'verifySchedulePage.js',
  'verifyWebApp.js', 'verifyWebBrowser.js', 'verifyResponsive.js',
];
let failed = 0;
const env = { ...process.env };
delete env.CAPTURE_SCREENSHOTS;
for (const script of scripts) {
  console.log(`\n=== ${script} ===`);
  const result = spawnSync(process.execPath, [path.join(__dirname, script)], { stdio: 'inherit', env });
  if (result.status !== 0) { failed++; console.error(`FAIL: ${script} (${result.status ?? result.error?.message})`); }
}
console.log(`\nSuite: ${scripts.length - failed} passed, ${failed} failed.`);
if (failed) process.exitCode = 1;
