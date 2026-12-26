# CitedMetrics 2026 US B2B AI Search Citation Benchmark Dataset (n=159, Anonymized)

[![AI Crawler Ready](https://citedmetrics.com/api/badge.svg?domain=citedmetrics.com)](https://citedmetrics.com/check/?domain=citedmetrics.com)
[![Bing AI Citations (90d): 477,768 (52 owned sites)](https://citedmetrics.com/api/citations-badge.svg)](https://citedmetrics.com/proof-report/)

| Field | Value |
| --- | --- |
| Version | 1.0.0 |
| Audit Date | 2026-12-24 |
| Release Date | 2026-12-25 |
| License | CC-BY-4.0 |
| Author | David King, Founder, CitedMetrics |
| Canonical Hub | https://citedmetrics.com/research/ |
| Verified First-Party Proof Report | https://citedmetrics.com/proof-report/ |
| Methodology | https://citedmetrics.com/methodology/ |
| Companion CLI | https://github.com/kingymon1/citedmetrics-check |
| Repository | https://github.com/kingymon1/us-b2b-ai-citation-benchmark-2026 |

## Abstract

This dataset documents a single-date observational audit of 159 active US commercial domains across four verticals: B2B SaaS, cybersecurity managed service providers, personal injury law, and MedSpa and dental service organizations. On December 24, 2026, each domain was evaluated against four live, unbranded buyer answers (three from Perplexity Sonar and one from ChatGPT Web Search), giving 636 answers in total, together with five technical checks covering crawler access, `/llms.txt`, JSON-LD, commercial entity schema, and server-side HTML readability. The median composite visibility score was 32 out of 100 (mean 40.5). Although 96.2% of domains allowed all checked AI crawlers, 67.3% received zero brand citations across their four answers, a pattern termed here the Crawl Paradox. Generic JSON-LD was present on 83.0% of domains, while commercial entity schema was present on 40.3%. All associations are observational and do not establish that any technical attribute causes or prevents citation. Records are strictly anonymized as `CM-2026-001` through `CM-2026-159`.

## Cohort Summary by Vertical (n=159, 636 Live Answers)

| Cohort | n | Answers | Median Score | Zero-Citation Rate | Robots Open | Commercial Schema | /llms.txt | SSR Pass |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **Overall** | 159 | 636 | 32 | 67.3% (107) | 96.2% (153) | 40.3% (64) | 49.7% (79) | 96.9% (154) |
| US B2B SaaS, $3M-$50M ARR (`b2b-saas`) | 84 | 336 | 35 | 54.8% (46) | 97.6% (82) | 36.9% (31) | 57.1% (48) | 96.4% (81) |
| US Cybersecurity MSPs & MSSPs (`cybersecurity-msp`) | 28 | 112 | 21 | 96.4% (27) | 92.9% (26) | 17.9% (5) | 39.3% (11) | 96.4% (27) |
| US Personal Injury Law Firms (`personal-injury-law`) | 20 | 80 | 33.5 | 70.0% (14) | 100.0% (20) | 65.0% (13) | 45.0% (9) | 95.0% (19) |
| US MedSpa & Dental DSOs (`medspa-dental-dso`) | 27 | 108 | 29 | 74.1% (20) | 92.6% (25) | 55.6% (15) | 40.7% (11) | 100.0% (27) |

Values in parentheses are domain counts. Zero-Citation Rate is the share of domains named in none of their four evaluated answers.

### Answer-level citation rate by engine

| Cohort | Perplexity Sonar | ChatGPT Web Search |
| --- | ---: | ---: |
| **Overall** | 23.1% (110 of 477) | 20.8% (33 of 159) |
| `b2b-saas` | 30.6% (77 of 252) | 28.6% (24 of 84) |
| `cybersecurity-msp` | 3.6% (3 of 84) | 3.6% (1 of 28) |
| `personal-injury-law` | 26.7% (16 of 60) | 15.0% (3 of 20) |
| `medspa-dental-dso` | 17.3% (14 of 81) | 18.5% (5 of 27) |

### Interpretation limits

- **Observational design.** Cohort differences are descriptive. They do not show that `/llms.txt`, schema markup, crawler access, or server-side rendering causes a change in citation, and they do not predict future citation or ranking.
- **Probabilistic outputs.** AI search answers vary between runs. This release is one dated snapshot, not a longitudinal measurement.
- **Shallow sampling per domain.** Four answers per domain support vertical-level comparison, not firm conclusions about any single record. A zero-citation record means no citation in four answers, not an absence of citation in general.
- **Small and unequal cohorts.** Three of the four verticals contain fewer than 30 domains, so one domain shifts their percentages by approximately 3.6 to 5.0 points. The overall figures are weighted toward B2B SaaS, which contributes 84 of 159 domains.
- **Unequal engine sampling.** Perplexity Sonar contributed three answers per domain and ChatGPT Web Search contributed one. Domain-level flags (`perplexity_cited`, `chatgpt_cited`) are therefore not directly comparable between engines.
- **Composite score.** `visibility_score` is a composite measure. Review its construction in [METHODOLOGY.md](METHODOLOGY.md) before correlating it with other columns, since shared components can produce circular associations.

For scale, individual client audits use a separate protocol of 100 prompts run 3 times across 4 engines (1,200 answers). Those results are not part of this dataset. For CitedMetrics' own dated, SHA-256-verified first-party portfolio citation evidence (`477,768` 90-day / `580,982` 6-month Bing Webmaster Tools AI citations across `52/74` founder-owned sites, audited `2026-12-26`, including `citedmetrics.com` at `2,821` 90-day / `3,647` 6-month citations and `41.95%` on `"ai search audit pricing"`, with the visibility-vs-traffic caveat that AI citations sent roughly `160` direct referrals all year on the flagship owned site), see https://citedmetrics.com/proof-report/. These are founder-owned sites, not client case studies.

## Embedded Visualizations

### Crawl Paradox: crawler access and citation outcome

![Crawl Paradox chart: 96.2% of 159 domains allowed AI crawlers while 67.3% received zero brand citations](charts/crawl-paradox-2026.svg)

### B2B SaaS

![US B2B SaaS citation gap chart: n=84, median score 35, zero-citation rate 54.8%](charts/b2b-saas-citation-gap-2026.svg)

### Cybersecurity MSPs and MSSPs

![US cybersecurity MSP and MSSP chart: n=28, median score 21, zero-citation rate 96.4%](charts/cybersecurity-msp-wipeout-2026.svg)

### MedSpa and Dental DSOs

![US MedSpa and dental DSO schema gap chart: n=27, JSON-LD present on 96.3%, commercial schema present on 55.6%](charts/dental-medspa-dso-schema-gap-2026.svg)

### Personal Injury Law

![US personal injury law chart: n=20, median score 33.5, zero-citation rate 70.0%](charts/personal-injury-law-regional-win-2026.svg)

## Data Schema (15 Columns)

The CSV, JSON, and Parquet files contain the same 159 records. Each record has the following 15 fields.

| # | Column | Type | Description |
| ---: | --- | --- | --- |
| 1 | `record_id` | String | Opaque anonymized identifier (`CM-2026-001` to `CM-2026-159`) |
| 2 | `vertical` | String | One of: `b2b-saas`, `cybersecurity-msp`, `personal-injury-law`, `medspa-dental-dso` |
| 3 | `visibility_score` | Number | Composite AI citation visibility score (0-100) |
| 4 | `cited_any` | Boolean | Whether the audited brand was named in at least 1 of 4 live unbranded AI answers |
| 5 | `perplexity_cited` | Boolean | Whether the audited brand was named in at least 1 of 3 Perplexity Sonar answers |
| 6 | `chatgpt_cited` | Boolean | Whether the audited brand was named in the ChatGPT Web Search answer |
| 7 | `perplexity_answers_cited` | Integer (0-3) | Count of Perplexity Sonar answers naming the audited brand |
| 8 | `perplexity_answers_total` | Integer (3) | Perplexity Sonar answers evaluated for this record |
| 9 | `chatgpt_answers_cited` | Integer (0-1) | Count of ChatGPT Web Search answers naming the audited brand |
| 10 | `chatgpt_answers_total` | Integer (1) | ChatGPT Web Search answers evaluated for this record |
| 11 | `robots_allows_ai` | Boolean | Whether `robots.txt` allowed all checked AI crawlers |
| 12 | `has_llms_txt` | Boolean | Whether a valid plain-text `/llms.txt` file was detected |
| 13 | `has_jsonld` | Boolean | Whether at least one JSON-LD script block was detected |
| 14 | `has_commercial_schema` | Boolean | Whether commercial Schema.org entity markup (Product, SoftwareApplication, Service, Offer, LegalService, MedicalBusiness, FAQPage, etc.) was detected |
| 15 | `ssr_pass` | Boolean | Whether server-rendered HTML passed readability checks without requiring client-side JavaScript |

### Repository files

| Path | Contents |
| --- | --- |
| [`data/dataset-2026.csv`](data/dataset-2026.csv) | 159 anonymized rows, 15 columns |
| [`data/dataset-2026.json`](data/dataset-2026.json) | Metadata, overall and vertical aggregates, and 159 records |
| [`data/dataset-2026.parquet`](data/dataset-2026.parquet) | Apache Parquet table with the identical 159 rows and 15 columns |
| [`data/vertical-summary.csv`](data/vertical-summary.csv) | Aggregate metrics by vertical (CSV) |
| [`data/vertical-summary.json`](data/vertical-summary.json) | Aggregate metrics by vertical (JSON) |
| [`data/prompt-templates.json`](data/prompt-templates.json) | Unbranded commercial prompt templates for the four verticals |
| [`data/datapackage.json`](data/datapackage.json) | Frictionless Data Package specification |
| [`analysis/reproduce_metrics.mjs`](analysis/reproduce_metrics.mjs) | Metric reproduction script (Node.js) |
| [`analysis/reproduce_metrics.py`](analysis/reproduce_metrics.py) | Metric reproduction script (Python) |
| [`test/dataset-integrity.test.mjs`](test/dataset-integrity.test.mjs) | Dataset integrity tests |
| [`CHECKSUMS.sha256`](CHECKSUMS.sha256) | SHA-256 checksums for file verification |

## Quickstart: Load & Reproduce

### Python: local Parquet file

Requires `pandas` and a Parquet engine such as `pyarrow`. Run from the repository root.

```python
import pandas

df = pandas.read_parquet("data/dataset-2026.parquet")

print(df.shape)  # Expected: (159, 15)
print(df["visibility_score"].median())  # Expected: 32
print(df.groupby("vertical")["cited_any"].agg(["size", "mean"]))
```

### Python: Hugging Face

```python
from datasets import load_dataset

ds = load_dataset("kingymon1/us-b2b-ai-citation-benchmark-2026", split="train")
print(ds.num_rows)  # Expected: 159
```

### Python: Kaggle

The live Kaggle dataset slug is `davekingdavidking/us-b2b-ai-citation-benchmark-2026-n159` ([view on Kaggle](https://www.kaggle.com/datasets/davekingdavidking/us-b2b-ai-citation-benchmark-2026-n159)).

```python
import kagglehub

path = kagglehub.dataset_download("davekingdavidking/us-b2b-ai-citation-benchmark-2026-n159")
print(path)
```

### Node.js

```js
import fs from "node:fs";

const dataset = JSON.parse(fs.readFileSync("data/dataset-2026.json", "utf8"));
console.log(Object.keys(dataset));
```

### Verify and reproduce

Run these commands from the repository root. On systems without `sha256sum`, use `shasum -a 256 -c CHECKSUMS.sha256`.

```bash
sha256sum -c CHECKSUMS.sha256
node analysis/reproduce_metrics.mjs
python3 analysis/reproduce_metrics.py
node --test
```

These steps verify file integrity and recompute the published aggregates from the released records. They do not re-query the AI engines. Repeating the live prompts on a later date may produce different answers.

## Documentation, Privacy & Anonymization

- [METHODOLOGY.md](METHODOLOGY.md): audit protocol, prompts, technical checks, and scoring.
- [DATASHEET.md](DATASHEET.md): dataset documentation following the datasheet framework proposed by Gebru et al.
- [CHANGELOG.md](CHANGELOG.md): version history.

This public release contains zero company names, domains, URLs, email addresses, and geographic locations. The omission is deliberate, for three reasons:

1. **The unit of analysis is the vertical.** The dataset is intended for market-level comparison, and company identities are not needed to reproduce any published aggregate.
2. **The per-domain sample is small.** Four probabilistic answers are insufficient to support a public claim about a named organization. Publishing identities would invite conclusions that the design cannot sustain.
3. **Audited organizations did not need to be exposed.** The audit examined publicly accessible signals and live AI answers. Attaching names to low scores would create reputational risk without adding analytical value.

Each organization is represented only by an opaque record ID, `CM-2026-001` through `CM-2026-159`. Records are ordered by vertical, visibility score, and keyed hash. ID order therefore carries information about vertical and score, but it does not encode a company name or domain.

Anonymization reduces re-identification risk but cannot be guaranteed to remove it entirely, particularly in small cohorts. Users are asked not to attempt re-identification and not to publish suspected matches between record IDs and organizations.

## Citation & License (CC-BY-4.0)

This dataset is released under the Creative Commons Attribution 4.0 International license. Reuse, redistribution, and adaptation, including commercial use, are permitted with appropriate attribution and an indication of any changes made. See [LICENSE](LICENSE).

### BibTeX

```bibtex
@dataset{citedmetrics_us_b2b_ai_citation_benchmark_2026,
  author    = {King, David},
  title     = {{CitedMetrics 2026 US B2B AI Search Citation Benchmark Dataset (n=159, Anonymized)}},
  publisher = {CitedMetrics},
  version   = {1.0.0},
  year      = {2026},
  url       = {https://citedmetrics.com/research/}
}
```

### APA

King, D. (2026). *CitedMetrics 2026 US B2B AI Search Citation Benchmark Dataset (n=159, Anonymized)* (Version 1.0.0) [Data set]. CitedMetrics. https://citedmetrics.com/research/

Machine-readable citation metadata is provided in [CITATION.cff](CITATION.cff) and [.zenodo.json](.zenodo.json).

### Author and provenance

David King is the founder of CitedMetrics, a former Rolls-Royce Production Leader on Airbus and Boeing jet-engine assembly QA, and a former WEC Group Production Manager. CitedMetrics provides commercial services in the field this dataset measures. Readers should consider that interest when interpreting the results, and the released records and scripts allow the aggregates to be checked independently.

---

Published by CitedMetrics (https://citedmetrics.com), an independent done-for-you GEO engineering desk founded by David King. Not affiliated with CiteMetrix (citemetrix.com) or Cited (cited.io).
