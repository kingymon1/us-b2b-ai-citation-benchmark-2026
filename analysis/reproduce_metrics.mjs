#!/usr/bin/env node
/**
 * analysis/reproduce_metrics.mjs
 *
 * Zero-dependency Node.js >= 18 script that independently recomputes all
 * headline and vertical metrics from data/dataset-2026.csv and cross-checks
 * exact parity against data/dataset-2026.json and data/vertical-summary.json.
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

function parseCsv(csvPath) {
  const lines = fs.readFileSync(csvPath, 'utf8').trim().split(/\r?\n/);
  const headers = lines[0].split(',');
  const boolCols = new Set([
    'cited_any',
    'perplexity_cited',
    'chatgpt_cited',
    'robots_allows_ai',
    'has_llms_txt',
    'has_jsonld',
    'has_commercial_schema',
    'ssr_pass',
  ]);
  const intCols = new Set([
    'visibility_score',
    'perplexity_answers_cited',
    'perplexity_answers_total',
    'chatgpt_answers_cited',
    'chatgpt_answers_total',
  ]);

  return lines.slice(1).map((line) => {
    const parts = line.split(',');
    assert.equal(parts.length, headers.length, `CSV column mismatch on line: ${line}`);
    const obj = {};
    for (let i = 0; i < headers.length; i += 1) {
      const k = headers[i];
      const v = parts[i];
      if (boolCols.has(k)) {
        assert.ok(v === 'true' || v === 'false', `Invalid boolean for ${k}: ${v}`);
        obj[k] = v === 'true';
      } else if (intCols.has(k)) {
        const n = Number(v);
        assert.ok(Number.isInteger(n), `Invalid integer for ${k}: ${v}`);
        obj[k] = n;
      } else {
        obj[k] = v;
      }
    }
    return obj;
  });
}

function round1(n) {
  return Math.round(n * 10) / 10;
}

function median(nums) {
  const sorted = [...nums].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 1 ? sorted[mid] : round1((sorted[mid - 1] + sorted[mid]) / 2);
}

function computeCohortStats(rows) {
  const n = rows.length;
  const scores = rows.map((r) => r.visibility_score);
  const zeroCitationCount = rows.filter((r) => !r.cited_any).length;
  const under50Count = rows.filter((r) => r.visibility_score < 50).length;
  const robotsAllowsAiCount = rows.filter((r) => r.robots_allows_ai).length;
  const hasLlmsTxtCount = rows.filter((r) => r.has_llms_txt).length;
  const hasJsonLdCount = rows.filter((r) => r.has_jsonld).length;
  const zeroJsonLdCount = n - hasJsonLdCount;
  const hasCommercialSchemaCount = rows.filter((r) => r.has_commercial_schema).length;
  const ssrPassCount = rows.filter((r) => r.ssr_pass).length;
  const perplexityAnswers = rows.reduce((s, r) => s + r.perplexity_answers_total, 0);
  const perplexityCitedAnswers = rows.reduce((s, r) => s + r.perplexity_answers_cited, 0);
  const chatgptAnswers = rows.reduce((s, r) => s + r.chatgpt_answers_total, 0);
  const chatgptCitedAnswers = rows.reduce((s, r) => s + r.chatgpt_answers_cited, 0);

  return {
    sampleSize: n,
    totalAnswers: perplexityAnswers + chatgptAnswers,
    medianScore: median(scores),
    meanScore: round1(scores.reduce((s, x) => s + x, 0) / n),
    zeroCitationCount,
    zeroCitationPct: round1((zeroCitationCount / n) * 100),
    under50Count,
    under50Pct: round1((under50Count / n) * 100),
    robotsAllowsAiCount,
    robotsAllowsAiPct: round1((robotsAllowsAiCount / n) * 100),
    hasLlmsTxtCount,
    hasLlmsTxtPct: round1((hasLlmsTxtCount / n) * 100),
    hasJsonLdCount,
    hasJsonLdPct: round1((hasJsonLdCount / n) * 100),
    zeroJsonLdCount,
    zeroJsonLdPct: round1((zeroJsonLdCount / n) * 100),
    hasCommercialSchemaCount,
    hasCommercialSchemaPct: round1((hasCommercialSchemaCount / n) * 100),
    ssrPassCount,
    ssrPassPct: round1((ssrPassCount / n) * 100),
    perplexityAnswers,
    perplexityCitedAnswers,
    perplexityCitedPct: round1((perplexityCitedAnswers / perplexityAnswers) * 100),
    chatgptAnswers,
    chatgptCitedAnswers,
    chatgptCitedPct: round1((chatgptCitedAnswers / chatgptAnswers) * 100),
  };
}

export function reproduceMetrics() {
  const csvRows = parseCsv(path.join(REPO_ROOT, 'data/dataset-2026.csv'));
  const jsonDoc = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'data/dataset-2026.json'), 'utf8'));

  assert.equal(csvRows.length, 159, 'Expected 159 rows in dataset-2026.csv');
  assert.equal(jsonDoc.records.length, 159, 'Expected 159 records in dataset-2026.json');
  assert.deepEqual(csvRows, jsonDoc.records, 'CSV and JSON records must match 100%');

  const overall = computeCohortStats(csvRows);
  assert.deepEqual(overall, jsonDoc.overall, 'Recomputed overall metrics must match dataset-2026.json');

  // Verify exact headline metrics
  assert.equal(overall.sampleSize, 159);
  assert.equal(overall.totalAnswers, 636);
  assert.equal(overall.medianScore, 32);
  assert.equal(overall.meanScore, 40.5);
  assert.equal(overall.robotsAllowsAiPct, 96.2);
  assert.equal(overall.zeroCitationPct, 67.3);
  assert.equal(overall.hasJsonLdPct, 83);
  assert.equal(overall.hasCommercialSchemaPct, 40.3);
  assert.equal(overall.hasLlmsTxtPct, 49.7);
  assert.equal(overall.ssrPassPct, 96.9);

  const byVertical = {};
  for (const vertical of ['b2b-saas', 'cybersecurity-msp', 'personal-injury-law', 'medspa-dental-dso']) {
    const subset = csvRows.filter((r) => r.vertical === vertical);
    const computed = computeCohortStats(subset);
    const { label, ...expected } = jsonDoc.byVertical[vertical];
    assert.deepEqual(computed, expected, `Recomputed metrics mismatch for vertical ${vertical}`);
    byVertical[vertical] = { label, ...computed };
  }

  assert.equal(byVertical['b2b-saas'].zeroCitationPct, 54.8);
  assert.equal(byVertical['cybersecurity-msp'].zeroCitationPct, 96.4);
  assert.equal(byVertical['personal-injury-law'].zeroCitationPct, 70);
  assert.equal(byVertical['medspa-dental-dso'].zeroCitationPct, 74.1);

  return { overall, byVertical };
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const result = reproduceMetrics();
  if (process.argv.includes('--json')) {
    console.log(JSON.stringify(result, null, 2));
  } else {
    console.log('CitedMetrics 2026 US B2B AI Citation Benchmark - Reproducibility Check PASS (Node.js)');
    console.log(
      `Overall (n=${result.overall.sampleSize}, ${result.overall.totalAnswers} answers): median=${result.overall.medianScore}, mean=${result.overall.meanScore}, robots_ok=${result.overall.robotsAllowsAiPct}%, uncited=${result.overall.zeroCitationPct}%, any_jsonld=${result.overall.hasJsonLdPct}%, commercial_schema=${result.overall.hasCommercialSchemaPct}%, llms_txt=${result.overall.hasLlmsTxtPct}%`,
    );
    for (const [slug, v] of Object.entries(result.byVertical)) {
      console.log(
        `  ${slug}: n=${v.sampleSize}, median=${v.medianScore}, uncited=${v.zeroCitationPct}%, robots_ok=${v.robotsAllowsAiPct}%, commercial_schema=${v.hasCommercialSchemaPct}%`,
      );
    }
  }
}
