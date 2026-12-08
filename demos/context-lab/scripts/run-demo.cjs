#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const Lab = require('../dist/engine.js');
const out = path.resolve(__dirname, '../output');
fs.mkdirSync(out, { recursive: true });
const result = Lab.runAll();
fs.writeFileSync(path.join(out, 'demo-report.json'), JSON.stringify(result, null, 2) + '\n');
const checks = result.qualityChecks;
const summary = {
  scenario_count: result.scenarioCount,
  observation_count: result.observationCount,
  checkpoint_count: result.checkpointCount,
  strict_pass: {
    baseline: `${result.summary.baseline.passed}/${result.summary.baseline.total}`,
    verified: `${result.summary.verified.passed}/${result.summary.verified.total}`
  },
  quality_checks: { passed: checks.filter(c => c.passed).length, total: checks.length },
  review_candidates: result.runs.reduce((n, r) => n + r.candidates.filter(c => c.status === 'review').length, 0),
  source_calls_unit: 'local_observation_reads',
  external_calls: 0,
  scope: '受控结构化合成场景与本地代码基线；不是实际产品性能。'
};
fs.writeFileSync(path.join(out, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');
console.log(JSON.stringify(summary, null, 2));
if (checks.some(c => !c.passed)) process.exitCode = 1;
