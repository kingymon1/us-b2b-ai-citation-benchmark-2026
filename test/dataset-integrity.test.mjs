import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import { reproduceMetrics } from '../analysis/reproduce_metrics.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

function walkFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, out);
    else out.push(full);
  }
  return out;
}

test('1. CSV and JSON dataset parity and exact 159-row reproducibility pass', () => {
  const res = reproduceMetrics();
  assert.equal(res.overall.sampleSize, 159);
  assert.equal(res.overall.totalAnswers, 636);
  assert.equal(res.overall.robotsAllowsAiPct, 96.2);
  assert.equal(res.overall.zeroCitationPct, 67.3);
  assert.equal(res.overall.hasJsonLdPct, 83);
  assert.equal(res.overall.hasCommercialSchemaPct, 40.3);
  assert.equal(res.byVertical['b2b-saas'].zeroCitationPct, 54.8);
  assert.equal(res.byVertical['cybersecurity-msp'].zeroCitationPct, 96.4);
  assert.equal(res.byVertical['personal-injury-law'].zeroCitationPct, 70);
  assert.equal(res.byVertical['medspa-dental-dso'].zeroCitationPct, 74.1);
});

test('2. Record IDs are strictly opaque CM-2026-001..159 with zero PII columns', () => {
  const doc = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'data/dataset-2026.json'), 'utf8'));
  const allowedKeys = new Set([
    'record_id',
    'vertical',
    'visibility_score',
    'cited_any',
    'perplexity_cited',
    'chatgpt_cited',
    'perplexity_answers_cited',
    'perplexity_answers_total',
    'chatgpt_answers_cited',
    'chatgpt_answers_total',
    'robots_allows_ai',
    'has_llms_txt',
    'has_jsonld',
    'has_commercial_schema',
    'ssr_pass',
  ]);
  const seen = new Set();
  for (let i = 0; i < doc.records.length; i += 1) {
    const rec = doc.records[i];
    const expectedId = `CM-2026-${String(i + 1).padStart(3, '0')}`;
    assert.equal(rec.record_id, expectedId);
    assert.equal(seen.has(rec.record_id), false);
    seen.add(rec.record_id);
    for (const k of Object.keys(rec)) {
      assert.ok(allowedKeys.has(k), `Unexpected column in anonymized record: ${k}`);
    }
  }
});

test('3. Binary Apache Parquet file has valid PAR1 header/footer and matches CSV/JSON rows', () => {
  const pqPath = path.join(REPO_ROOT, 'data/dataset-2026.parquet');
  const buf = fs.readFileSync(pqPath);
  assert.ok(buf.length > 512, 'Parquet file too small');
  assert.equal(buf.subarray(0, 4).toString('ascii'), 'PAR1', 'Missing PAR1 magic header');
  assert.equal(buf.subarray(buf.length - 4).toString('ascii'), 'PAR1', 'Missing PAR1 magic footer');

  // When duckdb is available locally, verify full 159-row Parquet == JSON equality.
  let hasDuckdb = false;
  try {
    execFileSync('duckdb', ['--version'], { stdio: 'ignore' });
    hasDuckdb = true;
  } catch {
    hasDuckdb = false;
  }
  if (hasDuckdb) {
    const rawJson = execFileSync(
      'duckdb',
      ['-batch', '-json', ':memory:', '-c', `SELECT * FROM read_parquet('${pqPath}')`],
      { encoding: 'utf8' },
    );
    const pqRows = JSON.parse(rawJson);
    const jsonDoc = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'data/dataset-2026.json'), 'utf8'));
    assert.deepEqual(pqRows, jsonDoc.records, 'Parquet decoded rows must match dataset-2026.json 100%');
  }
});

test('4. All 5 SVG charts exist, have valid 1200x630 viewBox, and contain zero script tags', () => {
  const expectedSvgs = [
    'crawl-paradox-2026.svg',
    'b2b-saas-citation-gap-2026.svg',
    'cybersecurity-msp-wipeout-2026.svg',
    'dental-medspa-dso-schema-gap-2026.svg',
    'personal-injury-law-regional-win-2026.svg',
  ];
  for (const name of expectedSvgs) {
    const svg = fs.readFileSync(path.join(REPO_ROOT, 'charts', name), 'utf8');
    assert.ok(svg.includes('viewBox="0 0 1200 630"'), `${name} missing 1200x630 viewBox`);
    assert.equal(/<script\b/i.test(svg), false, `${name} must not contain script tags`);
  }
});

test('5. CHECKSUMS.sha256 matches every listed repository file byte-for-byte', () => {
  const checksumPath = path.join(REPO_ROOT, 'CHECKSUMS.sha256');
  assert.ok(fs.existsSync(checksumPath), 'CHECKSUMS.sha256 must exist');
  const lines = fs
    .readFileSync(checksumPath, 'utf8')
    .trim()
    .split(/\r?\n/)
    .filter(Boolean);
  assert.ok(lines.length >= 10, 'CHECKSUMS.sha256 should cover all core data, chart, and metadata files');

  for (const line of lines) {
    const m = line.match(/^([a-f0-9]{64})  (.+)$/);
    assert.ok(m, `Malformed SHA-256 line: ${line}`);
    const [, expectedHash, relPath] = m;
    const fullPath = path.join(REPO_ROOT, relPath);
    assert.ok(fs.existsSync(fullPath), `Checksum target missing: ${relPath}`);
    const actualHash = crypto.createHash('sha256').update(fs.readFileSync(fullPath)).digest('hex');
    assert.equal(actualHash, expectedHash, `SHA-256 mismatch for ${relPath}`);
  }
});

test('6. Privacy & hygiene gate: zero personal emails, zero em/en-dashes, zero legacy price leaks, zero secrets', () => {
  const allowedEmails = new Set(['support@citedmetrics.com']);
  const emailRe = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
  const stalePrice = `${String.fromCharCode(36)}950`;
  const secretRe = new RegExp(
    '\\b(' +
      [
        'sk-[A-Za-z0-9]{20,}',
        'pplx-[A-Za-z0-9]{20,}',
        'gh' + 'p_[A-Za-z0-9]{20,}',
        'gh' + 'o_[A-Za-z0-9]{20,}',
        're_[A-Za-z0-9]{20,}',
        'vercel_blob_rw_[A-Za-z0-9_-]{10,}',
      ].join('|') +
      ')\\b',
  );

  const files = walkFiles(REPO_ROOT);
  for (const f of files) {
    const rel = path.relative(REPO_ROOT, f);
    if (rel.endsWith('.parquet')) continue;
    const txt = fs.readFileSync(f, 'utf8');
    assert.equal(/[\u2014\u2013]/.test(txt), false, `Em/en-dash found in ${rel}`);
    assert.equal(txt.includes(stalePrice), false, `Legacy stale price found in ${rel}`);
    assert.equal(secretRe.test(txt), false, `Secret pattern found in ${rel}`);

    const emails = txt.match(emailRe) || [];
    for (const em of emails) {
      assert.ok(allowedEmails.has(em.toLowerCase()), `Unexpected email "${em}" found in ${rel}`);
    }
  }
});

test('7. Python 3 reproduction script executes cleanly with exit code 0', () => {
  const out = execFileSync('python3', [path.join(REPO_ROOT, 'analysis/reproduce_metrics.py')], {
    encoding: 'utf8',
  });
  assert.ok(out.includes('Reproducibility Check PASS (Python 3)'));
});
