# Test results

Environment: Windows, Node.js 24.22.0, npm 11.19.1, Playwright Chromium; 2026-11-30. Tests below use disposable SQLite databases and export folders.

| Command | Result | Scope |
| --- | --- | --- |
| `node scripts/verifyPrototype2Integration.js` | PASS | Prototype integration, selected migration, model and controller checks. |
| `npm run inventory:browser-check` | PASS | Two standalone inventory browser viewports. |
| `npm run web:check` | PASS, 50 checks | Integrated API workflows, including PDF and CSV downloads. |
| `npm run web:browser-check` | PASS, 31 checks at 360 px | Six integrated feature flows, export dialog keyboard behavior and PDF download, plus French dashboard. |
| `node scripts/verifyResponsive.js` | PASS, 120 route checks | Five widths, two languages, two simulated roles; page overflow and JavaScript errors. |
| `npm ci`, `npm run demo:reset`, `npm run demo`, `npm test` | PASS in isolated clean copy | 151 packages installed; sample database initialized; localhost returned HTTP 200; then-current seven-script suite passed. |
| `node scripts/verifyFeature6Migration.js` | PASS | Legacy refund migration, rerun, and rollback on failure. |
| `node scripts/verifyRemainingMigrations.js` | PASS | Six migrations repeated on a current-schema sample database; row counts and foreign keys preserved. |
| `node scripts/verifySchedulePage.js` | PASS | Scheduling page validation, assignment, editing, publishing and cancellation. |
| `npm test` | PASS, 10 scripts, 0 failed | Expanded suite after the dialog accessibility change. |
| `npm audit --omit=dev` | FAIL | Two moderate findings via Sequelize's UUID dependency; suggested forced fix changes Sequelize to an incompatible major version. |

The responsive checks do not yet exercise every form, chart, table interaction or keyboard path at every width. In particular, they did not catch the export dialog focus issue documented in [the submission audit](FINAL_SUBMISSION.md). The six-migration check uses a current schema, not every possible legacy schema. Complete manual demo steps and full French workflow interactions remain to be verified. These omissions are not counted as passes.
