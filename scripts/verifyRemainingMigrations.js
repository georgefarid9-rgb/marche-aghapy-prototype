// Exercise remaining migrations twice on a disposable current-schema database.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'aghapy-migrations-'));
process.env.SQLITE_PATH = path.join(dir, 'test.sqlite');
const scripts = ['migrateFeature3Profiles.js', 'migrateFeature4Accounting.js', 'migrateFeature5Scheduling.js', 'migrateFeature6Support.js', 'migrateFeature6Refunds.js', 'migrateFeature6Prototype2.js'];
const run = script => execFileSync(process.execPath, [path.join(__dirname, script)], { env: process.env, stdio: 'inherit' });
let db;
async function main() {
  run('setupDatabase.js');
  run('seedDatabase.js');
  db = require('../src/database');
  const [before] = await db.query("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name");
  const counts = {};
  for (const { name } of before) counts[name] = (await db.query(`SELECT count(*) AS n FROM ${db.getQueryInterface().quoteIdentifier(name)}`))[0][0].n;
  await db.close(); db = null;
  for (const script of scripts) { run(script); run(script); }
  const { Sequelize } = require('sequelize');
  db = new Sequelize({ dialect: 'sqlite', storage: process.env.SQLITE_PATH, logging: false });
  for (const [name, count] of Object.entries(counts)) {
    const [rows] = await db.query(`SELECT count(*) AS n FROM ${db.getQueryInterface().quoteIdentifier(name)}`);
    assert.equal(rows[0].n, count, `${name} row count changed`);
  }
  const [violations] = await db.query('PRAGMA foreign_key_check');
  assert.deepEqual(violations, []);
  console.log('PASS: six migrations repeat on current schema and preserve seeded row counts and foreign keys.');
}
main().catch(error => { console.error(error); process.exitCode = 1; }).finally(async () => { if (db) await db.close(); fs.rmSync(dir, { recursive: true, force: true }); });
