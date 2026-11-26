'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const PKG_ROOT = path.resolve(__dirname, '..');
const { auditFrontierPrompt, auditAgentsRoster, buildValidFrontierFixture } = require('../lib/frontier-audit.cjs');
const { verifyProvenance } = require('../lib/claim-provenance.cjs');
const { scanBlastRadius } = require('../lib/blast-radar.cjs');
const { SEED_SCARS, initLedger, matchScars } = require('../lib/scar-ledger.cjs');
const { diffPromptPrefix, estimateQuotaBurn } = require('../lib/quota-telemetry.cjs');
const { generateHoldouts } = require('../lib/holdout-generator.cjs');
const { exportAdkWorkflow } = require('../lib/adk-export.cjs');
const { runRedteamSuite } = require('../lib/redteam-fuzzer.cjs');
const { runDemo } = require('../bin/frontier-autopilot.cjs');

test('all 12 redteam adversarial attacks are blocked', () => {
  const res = runRedteamSuite();
  assert.equal(res.total, 12);
  assert.equal(res.blockedCount, 12);
  assert.equal(res.ok, true);
});

test('offline temp-dir E2E demo and CLI verify pass', () => {
  const demo = runDemo();
  assert.equal(demo.ok, true);
  const cliOut = execFileSync(process.execPath, [path.join(PKG_ROOT, 'bin', 'frontier-autopilot.cjs'), 'verify', '--json'], { encoding: 'utf8' });
  const parsed = JSON.parse(cliOut);
  assert.equal(parsed.ok, true);
  assert.equal(parsed.redteam.blockedCount, 12);
});

test('templates/agents pass sandboxed roster audit and scar ledger has 8 seeds', () => {
  const ag = auditAgentsRoster(path.join(PKG_ROOT, 'templates', 'agents'));
  assert.equal(ag.ok, true);
  assert.equal(ag.agentsChecked, 4);
  assert.equal(SEED_SCARS.length, 8);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'fpa-scar-'));
  try {
    initLedger({ root: tmp });
    assert.ok(matchScars('PowerShell && thinking_budget', { root: tmp }).length >= 2);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('provenance, blast-radar, holdouts, quota telemetry, and ADK export behave deterministically', () => {
  const doc = buildValidFrontierFixture();
  assert.equal(auditFrontierPrompt('f.md', doc, { verifyPaths: false }).ok, true);
  assert.equal(verifyProvenance('Empty report.').exitCode, 2);
  assert.equal(scanBlastRadius([path.join(PKG_ROOT, 'lib', 'claim-provenance.cjs')], { root: PKG_ROOT }).ok, true);
  const h1 = generateHoldouts({ seed: 777, count: 8 });
  const h2 = generateHoldouts({ seed: 777, count: 8 });
  assert.equal(h1.sha256, h2.sha256);
  assert.equal(h1.holdoutUnseenVerified, false);
  const qt = estimateQuotaBurn({ reasoningEffort: 'xhigh', quotaWarningIssued: false });
  assert.equal(qt.blockedByPolicy, true);
  const big = Array.from({ length: 220 }, (_, i) => `RULE_${i}: Static contract invariant padding line for KV cache reuse calibration.\n`).join('');
  assert.equal(diffPromptPrefix(big + 'A', big + 'B').cacheReady, true);
  const adk = exportAdkWorkflow({ taskName: 'quote "safe" task' });
  assert.ok(adk.code.includes('JoinNode'));
});

test('white-label package contains 0 seller/personal markers or secrets', () => {
  const piiRe = new RegExp([
    'wass' + 'im', 'youn' + 'es', 'flux' + 'growth', 'flux' + 'ai', 'Pulse' + 'FormData',
    'marketingskills' + '-main', 'CLAUDE' + ' CODES', 'ghp_' + '[A-Za-z0-9]{20,}',
  ].join('|'), 'i');
  function walk(dir, acc = []) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const f = path.join(dir, e.name);
      if (e.isDirectory()) walk(f, acc);
      else if (e.isFile()) acc.push(f);
    }
    return acc;
  }
  for (const file of walk(PKG_ROOT)) {
    const content = fs.readFileSync(file, 'utf8');
    assert.equal(piiRe.test(content), false, `Found forbidden marker in ${path.relative(PKG_ROOT, file)}`);
  }
});
