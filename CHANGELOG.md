# Changelog

All notable changes to `us-b2b-ai-citation-benchmark-2026` are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

No unreleased changes.

## [1.0.1] - 2026-12-25

### Changed

- Bumped dataset release metadata (`CITATION.cff`, `.zenodo.json`, `package.json`) to `1.0.1` and refreshed `CHECKSUMS.sha256` to trigger permanent Zenodo DataCite DOI archival.

## [1.0.0] - 2026-12-25

Initial public release of the anonymized 2026 US B2B AI Search Citation Benchmark Dataset, published under CC-BY-4.0. Author: David King, Founder, CitedMetrics.

### Added

#### Dataset

- Records for `n=159` US companies, covering `636` live answers from Perplexity Sonar and ChatGPT Web Search, collected December 24, 2026.
- Opaque record identifiers `CM-2026-001` to `CM-2026-159`. The release contains no company names, domains, or personally identifiable information.
- Record-level data: `data/dataset-2026.csv`, `data/dataset-2026.json`, and `data/dataset-2026.parquet`.
- Aggregate vertical metrics: `data/vertical-summary.csv` and `data/vertical-summary.json`.
- Prompt templates: `data/prompt-templates.json`.
- Frictionless Data Package descriptor: `data/datapackage.json`.
- SHA-256 checksums for file verification: `CHECKSUMS.sha256`.

#### Charts

Five static SVG charts (`1200x630`) under `charts/`:

- `crawl-paradox-2026.svg`
- `b2b-saas-citation-gap-2026.svg`
- `cybersecurity-msp-wipeout-2026.svg`
- `dental-medspa-dso-schema-gap-2026.svg`
- `personal-injury-law-regional-win-2026.svg`

#### Reproducibility and Verification

- Zero-dependency metric reproduction scripts: `analysis/reproduce_metrics.mjs` (Node.js) and `analysis/reproduce_metrics.py` (Python 3).
- Automated dataset integrity and zero-PII test suite: `test/dataset-integrity.test.mjs`.
- GitHub Actions verification workflow: `.github/workflows/verify-dataset.yml`.

#### Documentation and Registry Metadata

- `METHODOLOGY.md`: study design and methods, written for peer review.
- `DATASHEET.md`: dataset documentation following the Gebru et al. datasheet framework.
- `CITATION.cff`: citation metadata (Citation File Format `1.2.0`).
- `.zenodo.json`: Zenodo metadata for DataCite DOI archival.
- `huggingface/README.md`: Hugging Face dataset card.
- `kaggle/dataset-metadata.json`: Kaggle dataset metadata.

### Known Limitations

- All answers were collected on a single date. AI search outputs vary over time, and repeated collection may produce different results.
- Coverage is limited to two answer engines and 159 US companies. Results should not be generalized to other engines, countries, or periods without further evidence.
- The data are observational. Reported associations between site attributes and citation outcomes do not establish causation and do not predict future citation or ranking.

[Unreleased]: #unreleased
[1.0.1]: #101---2026-12-25
[1.0.0]: #100---2026-12-25
