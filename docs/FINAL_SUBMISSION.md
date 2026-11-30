# Final submission audit

**Academic submission: NOT READY — a confirmed accessibility issue and manual verification remain open.**

**Production use: NOT READY.** This is a local academic prototype with simulated roles and no production authentication, POS integration or deployment security.

The 10-script automated suite passed, but its existing dialog test covers the initially selected PDF radio button only. A Chromium reproduction of the focus-trap logic showed that, after selecting CSV, Shift+Tab from the filename field reaches CSV and the next Shift+Tab moves focus outside the dialog. This needs a fix and a regression test before academic release.

| Area | Status | Evidence or remaining work |
| --- | --- | --- |
| Integrated API and browser flows | PARTIAL | 50 API and 31 mobile browser checks; complete demo and French interactions remain outstanding. |
| Responsive route smoke checks | PASS | 120 checks across five widths, EN/FR and both roles; deeper interaction coverage remains outstanding. |
| Demo safety | PARTIAL | Default integrated server binds to localhost; reset targets the demo database. |
| Clean installation and initialization | PASS | `npm ci`, demo reset, localhost startup and the then-current test suite passed in an isolated copy. |
| Complete demo script | NOT VERIFIED | Exercise all documented alternate flows; PDF and CSV downloads pass API checks. |
| Automated suite and migrations | PARTIAL | Expanded suite: 10 scripts passed. Legacy refund migration and repeatability on current schema passed; other legacy schema variants remain unverified. |
| Security | OPEN | `npm audit` reports two moderate entries stemming from Sequelize 6.37.8's UUID 8.3.2 dependency: GHSA-w5hq-g745-h8pq concerns v3/v5/v6 with a supplied buffer. No direct UUID calls were found in project source; reachability through dependencies was not established. The suggested Sequelize downgrade is breaking and was not applied. |
| Documentation and branch review | PARTIAL | Tracked changes and untracked deliverables were reviewed against `main`. The screenshot generator uses a temporary seeded database; whether every sample name is fictional cannot be independently established. The mobile screenshot shows a clipped language control that requires interaction-level verification. |

The source scan for common credential terms found no matches, and no database or export files are tracked by Git. This is a limited scan, not a guarantee that the repository contains no sensitive information. The user has been asked for the manual demonstration results; until those are received, no manual workflow is marked as passed.

The prototype uses JavaScript, Node.js, Express, SQLite, Sequelize, HTML/CSS and Playwright. The web interface uses JSON routes over the existing controllers and models. It is a local academic demonstration with simulated roles, not production authentication or a POS integration. Install with `npm ci`, initialize sample data with `npm run demo:reset`, and start with `npm run demo` on localhost:3001; the reset replaces the demo database.
