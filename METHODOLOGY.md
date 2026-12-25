# Methodology: 2026 US B2B AI Citation Benchmark (n=159)

| Field | Value |
|---|---|
| Dataset | CitedMetrics 2026 US B2B AI Search Citation Benchmark Dataset (Anonymized) |
| Version | 1.0.0 |
| Audit date | 2026-12-24 |
| Records | 159 US companies |
| Live answers evaluated | 636 |
| License | CC-BY-4.0 |
| Author | David King, Founder, CitedMetrics |
| Repository | https://github.com/kingymon1/us-b2b-ai-citation-benchmark-2026 |
| Canonical methodology URL | https://citedmetrics.com/methodology/ |

## 1. Scope

This document describes how the dataset was collected, how each field is defined, and what the data can and cannot support.

The benchmark records two kinds of observation for each audited company:

1. Whether the company was named in live AI search answers to unbranded commercial prompts.
2. Whether its website passed a set of technical checks relevant to machine retrieval.

The study is observational and cross-sectional. It describes one cohort on one date. It does not test an intervention, and it does not estimate the effect of any technical change on citation outcomes.

**Disclosure of interest.** CitedMetrics, the publisher of this dataset, provides commercial AI citation auditing services. Record-level data and analysis scripts are published so that the reported aggregates can be checked independently.

## 2. Cohort Sampling and Eligibility Criteria

### 2.1 Cohort composition

The cohort contains 159 active US commercial domains across four B2B or high-lifetime-value service verticals.

| Vertical key | Description | Records | Share of cohort | Answers |
|---|---|---:|---:|---:|
| `b2b-saas` | US B2B SaaS ($3M-$50M ARR) | 84 | 52.8% | 336 |
| `cybersecurity-msp` | US Cybersecurity MSPs and MSSPs | 28 | 17.6% | 112 |
| `personal-injury-law` | US Personal Injury Law Firms | 20 | 12.6% | 80 |
| `medspa-dental-dso` | US MedSpa and Dental DSOs | 27 | 17.0% | 108 |
| **Total** | | **159** | **100.0%** | **636** |

Personal injury law firms and medspa or dental groups sell primarily to consumers. They are included as high-lifetime-value service categories, so the "B2B" label in the title is not a strict description of every record.

### 2.2 Eligibility

Each record was required to meet the following criteria:

- An active website returning HTTP 200 for its storefront or marketing site.
- A real commercial product or service offering.
- A US company within one of the four defined verticals.

The dataset contains zero synthetic records.

### 2.3 Sampling limits

The cohort should be treated as a non-probability sample. No claim is made that it was drawn at random or that it is statistically representative of all US companies in these verticals. Because `b2b-saas` contributes more than half of the records, overall figures are weighted toward that vertical. Vertical-level figures should be reported alongside any overall figure.

### 2.4 Anonymization

Companies are identified only by opaque record IDs, `CM-2026-001` through `CM-2026-159`. The release contains no company names, domains, URLs, or geographic locations.

IDs are ordered by vertical, visibility score, and keyed hash. ID order therefore reflects vertical and score, both of which are already published as fields. It carries no information about collection order.

## 3. Live Answer-Engine Prompt Design and Execution

### 3.1 Prompt allocation

Each domain was evaluated with four unbranded commercial buyer-intent prompts.

| Engine | Prompts per domain | Total answers |
|---|---:|---:|
| Perplexity Sonar | 3 | 477 |
| ChatGPT Web Search | 1 | 159 |
| **Total** | **4** | **636** |

All answers were collected live and are dated 2026-12-24.

### 3.2 Unbranded prompt rule

Prompts expressed the need of a commercial buyer in the relevant category. The audited company's name was never injected into a prompt. This rule matters because a prompt containing a brand name tends to elicit that name in the answer, which would measure prompt echo and not unprompted visibility.

### 3.3 Citation matching rules

In this dataset, a "citation" means that the audited brand was named in an AI answer. The following rules apply:

- **Unit of measurement.** Matching is binary per answer. Several mentions within one answer count as one cited answer.
- **Engine-level fields.** `perplexity_answers_cited` ranges from 0 to 3. `chatgpt_answers_cited` ranges from 0 to 1.
- **Engine-level flags.** `perplexity_cited` and `chatgpt_cited` are true when the corresponding count is at least 1.
- **Record-level flag.** `cited_any` is true when the brand was named in at least 1 of the 4 answers.
- **No quality weighting.** The fields do not record position, sentiment, prominence, or factual accuracy of the mention.
- **No separate link field.** The dataset does not separately report whether an answer linked to the company's website.

Prompt text and raw answer text are not included in this release.

### 3.4 Engine-level results

| Engine | Cited answers | Total answers | Answer-level citation rate |
|---|---:|---:|---:|
| Perplexity Sonar | 110 | 477 | 23.1% |
| ChatGPT Web Search | 33 | 159 | 20.8% |
| Both engines pooled | 143 | 636 | 22.5% |

| Vertical | Perplexity cited | Perplexity rate | ChatGPT cited | ChatGPT rate |
|---|---:|---:|---:|---:|
| `b2b-saas` | 77 / 252 | 30.6% | 24 / 84 | 28.6% |
| `cybersecurity-msp` | 3 / 84 | 3.6% | 1 / 28 | 3.6% |
| `personal-injury-law` | 16 / 60 | 26.7% | 3 / 20 | 15.0% |
| `medspa-dental-dso` | 14 / 81 | 17.3% | 5 / 27 | 18.5% |

The two engine rates should not be read as a controlled comparison. The engines received different numbers of prompts per domain, and the three Perplexity answers for a given domain are not statistically independent of one another.

### 3.5 Record-level results

Across the cohort, 107 of 159 companies (67.3%) were not named in any of their four answers. The intervals below are 95% Wilson score intervals calculated from the published counts.

| Group | Zero-citation records | Rate | 95% interval |
|---|---:|---:|---:|
| Overall | 107 / 159 | 67.3% | 59.7% to 74.1% |
| `b2b-saas` | 46 / 84 | 54.8% | 44.1% to 65.0% |
| `cybersecurity-msp` | 27 / 28 | 96.4% | 82.3% to 99.4% |
| `personal-injury-law` | 14 / 20 | 70.0% | 48.1% to 85.5% |
| `medspa-dental-dso` | 20 / 27 | 74.1% | 55.3% to 86.8% |

These intervals are illustrative. They assume simple random sampling, which section 2.3 does not claim, and they do not account for run-to-run variation in AI answers. Actual uncertainty is therefore greater than the intervals suggest.

## 4. Live Technical Readability Checks

### 4.1 Summary of pass rates

| Check | Dataset field | Passing records | Rate |
|---|---|---:|---:|
| robots.txt allows all checked AI crawlers | `robots_allows_ai` | 153 / 159 | 96.2% |
| Valid plain-text `/llms.txt` | `has_llms_txt` | 79 / 159 | 49.7% |
| Any JSON-LD | `has_jsonld` | 132 / 159 | 83.0% |
| Commercial entity schema | `has_commercial_schema` | 64 / 159 | 40.3% |
| Server-side HTML readability | `ssr_pass` | 154 / 159 | 96.9% |

### 4.2 robots.txt AI crawler access

The `/robots.txt` file is parsed according to RFC 9309, using these rules:

1. A group with an exact `User-agent` match overrides the wildcard (`*`) group.
2. The longest matching path pattern takes precedence.
3. When an `Allow` and a `Disallow` pattern have equal length, `Allow` takes precedence.
4. An empty `Disallow` value permits all paths.
5. An HTML response served at `/robots.txt` (a soft 404) is ignored, and the site is treated as having the allow-all default.

The methodology separates two classes of crawler:

- **Training crawlers**, which collect content that may be used in model development.
- **Live retrieval crawlers**, which fetch or index pages used in answering current queries.

The distinction matters because a site may reasonably block the first class while permitting the second. The published field does not preserve it. `robots_allows_ai` is true only when all checked AI crawlers are allowed, so a false value does not by itself show that live retrieval was blocked.

This check reads declared policy only. It does not detect blocking by firewalls, content delivery networks, or bot management services.

### 4.3 Plain-text `/llms.txt` validation

The file is requested from `/llms.txt` on the canonical final origin, after redirects. A record passes only when the response:

- is not an HTML soft-404 fallback, and
- contains non-empty plain text with Markdown structure.

The check confirms that a valid file exists. It does not assess the accuracy or completeness of its contents, or whether any answer engine requested it.

### 4.4 Any JSON-LD versus commercial entity schema

These are two separate measurements and should not be used interchangeably.

**Any JSON-LD** (`has_jsonld`, 83.0% overall) is true when at least one JSON-LD script block is detected. Generic site markup is sufficient.

**Commercial entity schema** (`has_commercial_schema`, 40.3% overall) is true when commercial Schema.org entity markup is detected. The parser reads every `<script type="application/ld+json">` block in the initial HTTP 200 HTML response, extracts `@type` values recursively (including those within `@graph` arrays), counts JSON parse errors, and compares the extracted types against the following 15 values.

`COMMERCIAL_SCHEMA_TYPES`:

1. `Product`
2. `SoftwareApplication`
3. `WebApplication`
4. `Service`
5. `Offer`
6. `FAQPage`
7. `LegalService`
8. `Attorney`
9. `MedicalBusiness`
10. `MedicalClinic`
11. `MedicalOrganization`
12. `MedicalProcedure`
13. `Dentist`
14. `LocalBusiness`
15. `ProfessionalService`

| Group | Any JSON-LD | Commercial entity schema |
|---|---:|---:|
| Overall | 132 / 159 (83.0%) | 64 / 159 (40.3%) |
| `b2b-saas` | 65 / 84 (77.4%) | 31 / 84 (36.9%) |
| `cybersecurity-msp` | 22 / 28 (78.6%) | 5 / 28 (17.9%) |
| `personal-injury-law` | 19 / 20 (95.0%) | 13 / 20 (65.0%) |
| `medspa-dental-dso` | 26 / 27 (96.3%) | 15 / 27 (55.6%) |

Overall, 68 records (42.8%) had some JSON-LD but no commercial entity type. Reporting only the first measure would overstate the prevalence of markup that describes a commercial offering.

The list includes several types specific to legal and medical services. Differences between verticals may partly reflect the vocabulary available to each vertical, and not only differences in implementation practice.

Markup injected by client-side JavaScript is not detected, because the parser reads only the initial HTML response.

### 4.5 Server-side rendered HTML readability

The check uses the raw `<body>` HTML of the HTTP 200 response. HTML comments and the following elements are removed: `<script>`, `<style>`, `<noscript>`, `<svg>`, `<template>`, `<iframe>`, `<object>`, and `<canvas>`. Alphanumeric words in the remaining text are then counted. No client-side JavaScript is executed.

The pass rate was 96.9% (154 of 159). The published field, `ssr_pass`, records the pass or fail outcome and not the underlying word count.

### 4.6 Composite visibility score

`visibility_score` ranges from 0 to 100 and combines two components:

| Component | Weight |
|---|---:|
| Live brand citation share across 4 unbranded buyer answers | 65% |
| Live technical AI-readability score | 35% |

```text
citation_share   = 100 * (perplexity_answers_cited + chatgpt_answers_cited) / 4
visibility_score = (0.65 * citation_share) + (0.35 * technical_score)
```

Several properties of the score affect its interpretation:

- **Ceiling for uncited records.** A company named in zero answers cannot score above 35, regardless of its technical results.
- **Coarse increments.** Citation share can take only five values (0, 25, 50, 75, or 100). Each additional cited answer adds 16.25 points.
- **Unequal engine weight.** Answers are weighted equally, so Perplexity contributes three quarters of the citation component.
- **Technical score not published separately.** The dataset provides the pass or fail fields in section 4.1 but no separate technical score column. The composite cannot be fully rebuilt from the published technical fields alone.
- **Weights are a design choice.** The 65/35 split was set by the author. It was not estimated from data.

| Group | Median score | Mean score | Records below 50 |
|---|---:|---:|---:|
| Overall | 32 | 40.5 | 117 (73.6%) |
| `b2b-saas` | 35 | 45.7 | 54 (64.3%) |
| `cybersecurity-msp` | 21 | 25.2 | 27 (96.4%) |
| `personal-injury-law` | 33.5 | 43.1 | 14 (70.0%) |
| `medspa-dental-dso` | 29 | 38.3 | 22 (81.5%) |

Means exceed medians in every vertical, which indicates right-skewed distributions. The median is the preferred summary statistic.

## 5. Observational Caveats

### 5.1 Association versus causation

This dataset reports observed pass rates and citation rates. It does not establish that any measured attribute causes AI citations. In particular:

- **robots.txt.** Access was nearly universal in the cohort (96.2%), while 67.3% of companies received no citations. Permitting crawlers was plainly not sufficient for citation in this sample. With only six failing records, the data offer little basis for comparing blocked and unblocked sites.
- **`/llms.txt`.** Any difference in citation rates between adopters and non-adopters may reflect company size, marketing investment, site age, or other unmeasured factors.
- **JSON-LD and commercial entity schema.** The same confounding applies. The presence of markup may indicate a better-resourced website and not an independent effect of the markup.

The dataset has no fields for likely confounders such as brand recognition, third-party coverage, review volume, directory presence, or content depth. Regression or matching on the published fields cannot correct for these omissions.

No result in this dataset supports a promise of placement, ranking, or citation in any AI answer engine.

### 5.2 Sources of uncertainty

- **Probabilistic model output.** AI answer engines are non-deterministic. The same prompt can produce different brands on repeated runs.
- **No repeated runs.** The benchmark does not include repeated runs of each prompt, so run-to-run variance cannot be estimated from this dataset.
- **Small per-domain sample.** Four answers per domain are too few to characterize an individual company. A zero-citation result means the company was not named in four specific answers, not that it is absent from AI search.
- **Small sub-cohorts.** `personal-injury-law` (n=20), `medspa-dental-dso` (n=27), and `cybersecurity-msp` (n=28) are small. One record changes a reported rate by 5.0, 3.7, and 3.6 percentage points respectively.
- **Point-in-time measurement.** Results reflect retrieval behavior on 2026-12-24. Models, search indexes, and websites change.
- **Limited engine coverage.** Only Perplexity Sonar and ChatGPT Web Search were tested. Results should not be generalized to other engines.

### 5.3 Market snapshot versus 3-run client audits

The public benchmark and the CitedMetrics **3-Run Multi-Engine Verification Standard** answer different questions and should not be compared directly.

| Attribute | Public market benchmark | 3-Run Multi-Engine Verification Standard |
|---|---|---|
| Purpose | Vertical-level statistical baselines | Assessment of one company |
| Unit of analysis | Cohort of 159 companies | Single company |
| Prompts | 4 per domain | 100 per audit |
| Engines | 2 | 4 |
| Runs per prompt | Single snapshot | 3 independent dated runs |
| Total answers | 636 across the cohort | 1,200 per company (100 x 4 x 3) |
| Run-to-run variance | Not measurable | Measured |

The four engines in the 3-run standard are ChatGPT Web Search, Perplexity Sonar, Claude Web Search, and Google AI Overviews / Gemini. The standard is documented at https://citedmetrics.com/methodology/.

Repeated runs reduce and quantify measurement noise. They do not remove it, and they do not convert observational results into causal evidence. No client audit data is included in this dataset.

### 5.4 Appropriate and inappropriate uses

**Appropriate uses**

- Describing citation rates and technical adoption within this cohort on the audit date.
- Comparing verticals, with sample sizes and uncertainty stated.
- Providing a dated baseline for later studies that use the same method.

**Inappropriate uses**

- Drawing conclusions about an individual record from four answers.
- Attempting to re-identify audited companies.
- Presenting any technical check as a proven cause of AI citations.
- Extrapolating to all US companies or to untested engines.

## 6. Reproducibility and Verification

### 6.1 Repository files

| File | Purpose |
|---|---|
| `analysis/reproduce_metrics.mjs` | Reproduces the reported aggregates using Node.js |
| `analysis/reproduce_metrics.py` | Reproduces the reported aggregates using Python |
| `CHECKSUMS.sha256` | SHA-256 checksums for verifying file integrity |

From the repository root:

```bash
# Verify file integrity (Linux)
sha256sum -c CHECKSUMS.sha256

# Verify file integrity (macOS)
shasum -a 256 -c CHECKSUMS.sha256

# Reproduce aggregate metrics
node analysis/reproduce_metrics.mjs
python3 analysis/reproduce_metrics.py
```

### 6.2 What can be reproduced

- **Reproducible from this release:** cohort counts, citation rates, technical pass rates, and score summaries, all computed from the anonymized records.
- **Repeatable as a method, but not identical in result:** live AI answers. A new run may produce different answers because engines and indexes change.
- **Not independently verifiable from this release:** the mapping between record IDs and companies, and the underlying prompts and answer text. This is a deliberate cost of the anonymization policy.

### 6.3 Companion technical tool

An open-source command-line tool for technical checks is available at https://github.com/kingymon1/citedmetrics-check. It examines technical readiness only and does not measure AI citations. Results obtained after 2026-12-24 may differ from the dataset because websites change.

## 7. Provenance and Name Disambiguation

This dataset was produced and published by **CitedMetrics** (https://citedmetrics.com), founded by David King, whose earlier career was in manufacturing: production leadership in jet-engine assembly quality assurance at Rolls-Royce and production management at WEC Group.

Similar names are in use by other entities. For accurate attribution:

| Name | Domain | Publisher of this dataset |
|---|---|---|
| **CitedMetrics** | `citedmetrics.com` | Yes |
| CiteMetrix | `citemetrix.com` | No |
| Cited | `cited.io` | No |

References to this work should use the full name "CitedMetrics" and include the dataset version and audit date.

**Suggested citation**

> King, D. (2026). *CitedMetrics 2026 US B2B AI Search Citation Benchmark Dataset (Anonymized)* (Version 1.0.0) [Data set]. CitedMetrics. https://github.com/kingymon1/us-b2b-ai-citation-benchmark-2026

The dataset is released under the Creative Commons Attribution 4.0 International license (CC-BY-4.0). Reuse and adaptation are permitted with attribution and an indication of any changes made.
