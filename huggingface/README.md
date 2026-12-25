---
license: cc-by-4.0
language:
  - en
size_categories:
  - n<1K
task_categories:
  - tabular-classification
  - other
pretty_name: "CitedMetrics 2026 US B2B AI Search Citation Benchmark (n=159)"
tags:
  - geo
  - ai-search
  - benchmark
  - b2b-saas
  - robots-txt
  - json-ld
  - perplexity
  - chatgpt-search
configs:
  - config_name: default
    data_files:
      - split: train
        path: data/dataset-2026.parquet
dataset_info:
  features:
    - name: record_id
      dtype: string
    - name: vertical
      dtype: string
    - name: visibility_score
      dtype: int64
    - name: cited_any
      dtype: bool
    - name: perplexity_cited
      dtype: bool
    - name: chatgpt_cited
      dtype: bool
    - name: perplexity_answers_cited
      dtype: int64
    - name: perplexity_answers_total
      dtype: int64
    - name: chatgpt_answers_cited
      dtype: int64
    - name: chatgpt_answers_total
      dtype: int64
    - name: robots_allows_ai
      dtype: bool
    - name: has_llms_txt
      dtype: bool
    - name: has_jsonld
      dtype: bool
    - name: has_commercial_schema
      dtype: bool
    - name: ssr_pass
      dtype: bool
  splits:
    - name: train
      num_examples: 159
---

# CitedMetrics 2026 US B2B AI Search Citation Benchmark (`n=159`, Anonymized)

An open, strictly anonymized **CC-BY-4.0** empirical benchmark measuring live AI search brand citations and technical AI readability across **159 US B2B companies** and **636 live unbranded buying-intent answers** (477 Perplexity Sonar answers + 159 ChatGPT Web Search answers, collected `2026-12-24`).

- **Canonical Study & Interactive Explorer:** [https://citedmetrics.com/research/](https://citedmetrics.com/research/)
- **Methodology & ACRS v1.0 Specification:** [https://citedmetrics.com/methodology/](https://citedmetrics.com/methodology/)
- **GitHub Source & Reproducibility Scripts:** [https://github.com/kingymon1/us-b2b-ai-citation-benchmark-2026](https://github.com/kingymon1/us-b2b-ai-citation-benchmark-2026)
- **Open-Source Technical Checker CLI:** [https://github.com/kingymon1/citedmetrics-check](https://github.com/kingymon1/citedmetrics-check)

## Key Empirical Findings (`2026-12-24` Cohort)

| Vertical | Records (`n`) | Live Answers | Median Score | Uncited (`0` Citations) | `robots.txt` Allows AI | Has `/llms.txt` | Any JSON-LD | Commercial Schema |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| **All US B2B Cohort** | **159** | **636** | **32.0** | **67.3%** (`107/159`) | **96.2%** (`153/159`) | **49.7%** (`79/159`) | **83.0%** (`132/159`) | **40.3%** (`64/159`) |
| US B2B SaaS (`$3M-$50M` ARR) | 84 | 336 | 35.0 | 54.8% (`46/84`) | 97.6% (`82/84`) | 57.1% (`48/84`) | 77.4% (`65/84`) | 36.9% (`31/84`) |
| US Cybersecurity MSPs & MSSPs | 28 | 112 | 21.0 | 96.4% (`27/28`) | 92.9% (`26/28`) | 39.3% (`11/28`) | 78.6% (`22/28`) | 17.9% (`5/28`) |
| US MedSpa & Dental DSOs | 27 | 108 | 29.0 | 74.1% (`20/27`) | 92.6% (`25/27`) | 40.7% (`11/27`) | 96.3% (`26/27`) | 55.6% (`15/27`) |
| US Personal Injury Law Firms | 20 | 80 | 33.5 | 70.0% (`14/20`) | 100.0% (`20/20`) | 45.0% (`9/20`) | 95.0% (`19/20`) | 65.0% (`13/20`) |

## Quick Load

```python
from datasets import load_dataset
ds = load_dataset("kingymon1/us-b2b-ai-citation-benchmark-2026", split="train")
df = ds.to_pandas()
print(df.groupby("vertical")["cited_any"].mean())
```

## Schema (`15` Columns)

- `record_id` (`string`): Opaque anonymized identifier (`CM-2026-001` through `CM-2026-159`)
- `vertical` (`string`): One of `b2b-saas`, `cybersecurity-msp`, `personal-injury-law`, `medspa-dental-dso`
- `visibility_score` (`int64`): Composite AI citation visibility score (`0-100`)
- `cited_any` (`bool`): Whether the brand was named in at least 1 of 4 live unbranded answers
- `perplexity_cited` (`bool`): Whether the brand was named in at least 1 of 3 Perplexity Sonar answers
- `chatgpt_cited` (`bool`): Whether the brand was named in the ChatGPT Web Search answer
- `perplexity_answers_cited` (`int64`): Count (`0-3`) of Perplexity answers naming the brand
- `perplexity_answers_total` (`int64`): Total Perplexity answers evaluated (`3`)
- `chatgpt_answers_cited` (`int64`): Count (`0-1`) of ChatGPT Web Search answers naming the brand
- `chatgpt_answers_total` (`int64`): Total ChatGPT Web Search answers evaluated (`1`)
- `robots_allows_ai` (`bool`): Whether `robots.txt` allowed all checked AI crawlers
- `has_llms_txt` (`bool`): Whether a valid plain-text `/llms.txt` file was detected
- `has_jsonld` (`bool`): Whether at least one JSON-LD script block was detected
- `has_commercial_schema` (`bool`): Whether commercial Schema.org markup (`Product`, `SoftwareApplication`, `Service`, `Offer`, `LegalService`, `MedicalBusiness`, `FAQPage`, etc.) was detected
- `ssr_pass` (`bool`): Whether server-rendered HTML passed readability checks without client-side JavaScript

## Anonymization & Provenance

All 159 audited companies are strictly anonymized using opaque IDs (`CM-2026-001` through `CM-2026-159`). Zero company names, zero domains, zero URLs, zero emails, and zero geographic locations are published. Results represent observational market-level associations from a single dated snapshot (`2026-12-24`), not causal guarantees.

**Entity Disambiguation:** CitedMetrics (`https://citedmetrics.com`) is an independent done-for-you GEO engineering desk founded by David King and is not affiliated with CiteMetrix (`citemetrix.com`) or Cited (`cited.io`).

## Citation (`CC-BY-4.0`)

```bibtex
@dataset{citedmetrics_us_b2b_ai_citation_benchmark_2026,
  author       = {King, David},
  title        = {{CitedMetrics 2026 US B2B AI Search Citation Benchmark Dataset (n=159, Anonymized)}},
  month        = dec,
  year         = 2026,
  publisher    = {CitedMetrics},
  version      = {1.0.0},
  url          = {https://citedmetrics.com/research/}
}
```
