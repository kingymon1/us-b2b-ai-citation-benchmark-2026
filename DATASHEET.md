# Datasheet: CitedMetrics 2026 US B2B AI Search Citation Benchmark Dataset (Anonymized)

This datasheet follows the framework of Gebru et al. (2021), "Datasheets for Datasets", Communications of the ACM, 64(12):86-92.

| Field | Value |
|---|---|
| Dataset | CitedMetrics 2026 US B2B AI Search Citation Benchmark Dataset (Anonymized) |
| Version | 1.0.0 |
| Audit date | 2026-12-24 |
| License | CC-BY-4.0 |
| Author | David King, Founder, CitedMetrics |
| Repository | https://github.com/kingymon1/us-b2b-ai-citation-benchmark-2026 |
| Size | 159 rows x 15 columns, summarizing 636 AI search answers |
| Formats | CSV, JSON, Parquet |

**Summary of principal limits**

- The dataset is a single dated snapshot. AI search answers are probabilistic and can change between runs.
- Each record rests on 4 answers. This supports vertical-level description, not judgments about individual companies.
- The data are observational. They can show association, not causation.
- The cohort should not be treated as a probability sample of US companies.

---

## 1. Motivation

**For what purpose was the dataset created?**

The dataset was created to provide a dated, reusable, and anonymized record of how often US companies in four commercial verticals are named in AI search answers to unbranded prompts, alongside a fixed set of website technical checks. It addresses two descriptive questions:

1. How does the frequency of AI search citation differ between verticals?
2. How do common technical signals, such as crawler access, `/llms.txt`, and structured data, co-occur with observed citation?

**Who created the dataset, and on behalf of which entity?**

David King created the dataset on behalf of CitedMetrics, of which he is the founder. His prior roles include Production Leader at Rolls-Royce, covering quality assurance in jet-engine assembly for Airbus and Boeing aircraft, and Production Manager at WEC Group.

**Who funded the creation of the dataset?**

The work was self-funded by CitedMetrics, with `$0` external sponsorship. There is no associated grant.

**Any other comments?**

Interest disclosure: CitedMetrics conducts AI citation audits for clients and therefore has a commercial interest in the subject area. Readers should weigh this when interpreting the data. The record-level files are published so that the aggregate figures can be recomputed independently.

---

## 2. Composition

**What do the instances represent?**

Each instance represents one active US business domain, audited on December 24, 2026, and identified only by an opaque record ID from `CM-2026-001` through `CM-2026-159`. The dataset title uses "B2B" as a cohort label. The cohort also includes service verticals that primarily serve consumers, namely personal injury law and medspa and dental organizations.

**How many instances are there?**

There are 159 instances, each summarizing 4 AI search answers, for a total of 636 answers.

| Vertical | Label | Records | Answers |
|---|---|---:|---:|
| `b2b-saas` | US B2B SaaS ($3M-$50M ARR) | 84 | 336 |
| `cybersecurity-msp` | US Cybersecurity MSPs & MSSPs | 28 | 112 |
| `personal-injury-law` | US Personal Injury Law Firms | 20 | 80 |
| `medspa-dental-dso` | US MedSpa & Dental DSOs | 27 | 108 |
| **Total** | | **159** | **636** |

**Does the dataset contain all possible instances, or is it a sample?**

It is a sample. No probability sampling design is documented for v1.0.0, so the cohort should be treated as a non-probability sample. It is not claimed to be representative of all US companies or of all companies within each vertical. B2B SaaS accounts for 52.8% of records, so pooled figures are weighted toward that vertical.

**What data does each instance consist of?**

Each instance consists of 15 derived fields. Raw answer text, prompt text, and raw HTML are not included in the rows.

| Field | Type | Description |
|---|---|---|
| `record_id` | String | Opaque anonymized identifier (`CM-2026-001` to `CM-2026-159`) |
| `vertical` | Categorical | `b2b-saas`, `cybersecurity-msp`, `personal-injury-law`, or `medspa-dental-dso` |
| `visibility_score` | Numeric | Composite AI citation visibility score (0-100) |
| `cited_any` | Boolean | Brand named in at least 1 of 4 live unbranded AI answers |
| `perplexity_cited` | Boolean | Brand named in at least 1 of 3 Perplexity Sonar answers |
| `chatgpt_cited` | Boolean | Brand named in the ChatGPT Web Search answer |
| `perplexity_answers_cited` | Integer (0-3) | Count of Perplexity Sonar answers naming the brand |
| `perplexity_answers_total` | Integer (3) | Perplexity Sonar answers evaluated |
| `chatgpt_answers_cited` | Integer (0-1) | Count of ChatGPT Web Search answers naming the brand |
| `chatgpt_answers_total` | Integer (1) | ChatGPT Web Search answers evaluated |
| `robots_allows_ai` | Boolean | `robots.txt` allowed all checked AI crawlers |
| `has_llms_txt` | Boolean | Valid plain-text `/llms.txt` file detected |
| `has_jsonld` | Boolean | At least one JSON-LD script block detected |
| `has_commercial_schema` | Boolean | Commercial Schema.org entity markup detected (Product, SoftwareApplication, Service, Offer, LegalService, MedicalBusiness, FAQPage, and similar types) |
| `ssr_pass` | Boolean | Server-rendered HTML passed readability checks without client-side JavaScript |

In this dataset, "cited" means that the audited brand was named in the answer. It does not indicate prominence, sentiment, factual accuracy, or a clickable source link.

**Is there a label or target associated with each instance?**

There is no designated prediction target. The citation fields are the natural outcome variables for descriptive analysis.

**What are the aggregate characteristics of the data?**

Outcome measures:

| Measure | All | B2B SaaS | Cybersecurity MSP | Personal injury law | MedSpa and dental |
|---|---:|---:|---:|---:|---:|
| Records | 159 | 84 | 28 | 20 | 27 |
| Median score | 32 | 35 | 21 | 33.5 | 29 |
| Mean score | 40.5 | 45.7 | 25.2 | 43.1 | 38.3 |
| Zero citations in 4 answers | 107 (67.3%) | 46 (54.8%) | 27 (96.4%) | 14 (70.0%) | 20 (74.1%) |
| Score under 50 | 117 (73.6%) | 54 (64.3%) | 27 (96.4%) | 14 (70.0%) | 22 (81.5%) |
| Perplexity answers naming brand | 110 of 477 (23.1%) | 77 of 252 (30.6%) | 3 of 84 (3.6%) | 16 of 60 (26.7%) | 14 of 81 (17.3%) |
| ChatGPT answers naming brand | 33 of 159 (20.8%) | 24 of 84 (28.6%) | 1 of 28 (3.6%) | 3 of 20 (15.0%) | 5 of 27 (18.5%) |

Technical measures:

| Measure | All | B2B SaaS | Cybersecurity MSP | Personal injury law | MedSpa and dental |
|---|---:|---:|---:|---:|---:|
| `robots.txt` allows AI crawlers | 153 (96.2%) | 82 (97.6%) | 26 (92.9%) | 20 (100.0%) | 25 (92.6%) |
| `/llms.txt` present | 79 (49.7%) | 48 (57.1%) | 11 (39.3%) | 9 (45.0%) | 11 (40.7%) |
| JSON-LD present | 132 (83.0%) | 65 (77.4%) | 22 (78.6%) | 19 (95.0%) | 26 (96.3%) |
| No JSON-LD | 27 (17.0%) | 19 (22.6%) | 6 (21.4%) | 1 (5.0%) | 1 (3.7%) |
| Commercial schema present | 64 (40.3%) | 31 (36.9%) | 5 (17.9%) | 13 (65.0%) | 15 (55.6%) |
| Server-side HTML check passed | 154 (96.9%) | 81 (96.4%) | 27 (96.4%) | 19 (95.0%) | 27 (100.0%) |

**Is any information missing from individual instances?**

No. There are zero missing values across the 159 rows and 15 columns. Identifying fields were excluded by design and are not represented as missing values.

**Are relationships between instances made explicit?**

The only explicit relationship is shared membership of a vertical. No competitor, ownership, or other company-level relationships are recorded.

**Are there recommended data splits?**

No. The dataset is intended for descriptive analysis. With 159 records, it is poorly suited to training and evaluating predictive models.

**Are there errors, sources of noise, or redundancies?**

- **Answer variability.** AI search answers vary between runs. For illustration, if a brand had a true 20% chance of being named in each of 4 independent answers, it would still receive zero citations about 41% of the time. A zero result therefore does not establish that a brand is never cited.
- **Coarse resolution.** Perplexity results rest on 3 answers per domain and ChatGPT results on 1. The two engine rates have different sampling bases and should be compared with caution.
- **Clustered observations.** The 636 answers are grouped within 159 domains and should not be analyzed as 636 independent observations.
- **Small vertical cohorts.** One record represents 5.0 percentage points in personal injury law, 3.7 in medspa and dental, 3.6 in cybersecurity, and 1.2 in B2B SaaS.
- **Composite score.** `visibility_score` is not a pure citation rate. The overall median is 32 although 67.3% of records have zero citations, so the score takes nonzero values without observed citation. Correlating it with the technical fields may be partly circular. The citation count fields are the preferred outcomes for such analysis.
- **Derived fields.** `cited_any`, `perplexity_cited`, and `chatgpt_cited` can be derived from the count fields. The two answer-total fields are constant.
- **Detection error.** The technical fields record what automated checks detected at the time of access. They do not assess the quality, accuracy, or completeness of the markup or files.

**Is the dataset self-contained?**

Yes. It does not link to or depend on external resources. The original answers cannot be regenerated exactly, because the underlying AI search systems and web content change over time.

**Does the dataset contain confidential, personal, or identifying data?**

No. The dataset contains NO confidential, personal, or identifying fields. It contains no company names, domains, URLs, contact details, or record-level geographic locations. The only geographic information is the cohort-level statement that the audited companies are US companies.

**Does the dataset contain offensive or distressing content?**

No. It contains only identifiers, categories, numeric values, and Boolean values.

**Does the dataset relate to people or identify subpopulations?**

No. The unit of observation is a business domain. No individuals, demographic attributes, or sensitive personal characteristics are recorded.

---

## 3. Collection Process

**How was the data associated with each instance acquired?**

The data were directly observed through two automated procedures:

1. **Technical checks.** Live HTTP requests assessed `robots.txt` AI crawler access, `/llms.txt` discovery, JSON-LD presence, commercial JSON-LD entity schema, and server-side HTML readability.
2. **AI search queries.** Live API queries submitted 4 unbranded prompts per domain. Each answer was evaluated for whether it named the audited brand.

| Engine | Prompts per domain | Total answers |
|---|---:|---:|
| Perplexity Sonar | 3 | 477 |
| ChatGPT Web Search | 1 | 159 |
| **Total** | **4** | **636** |

An unbranded prompt does not contain the name of the audited brand.

**What was the sampling strategy?**

The cohort was organized into four predefined verticals with unequal sample sizes. No selection probabilities or sampling weights are supplied, so the data do not support design-based estimates for a wider population.

**Who was involved in data collection?**

Collection was carried out by David King / CitedMetrics using automated checks and API queries. It did not involve survey respondents or human participants.

**Over what timeframe was the data collected?**

All data were collected on December 24, 2026. The audit date falls within a US holiday period. The dataset contains no repeated measurements, so any effect of the date cannot be assessed.

**How does this design differ from an individual audit?**

This benchmark uses 4 answers per domain to support market-level vertical comparisons. Individual client audits conducted by CitedMetrics use 100 prompts run 3 times across 4 engines, for 1,200 answers. Results from the two designs are not interchangeable.

**Were ethical considerations addressed?**

- Technical checks were limited to publicly served web resources and conducted in compliance with `robots.txt`.
- No authentication barriers were bypassed, and no private or access-controlled content was collected.
- Company identities were removed before publication.
- No institutional review board process is reported. The work involved no human subjects.

**Were data collected from or about individuals?**

No. No human subjects were involved and no personal data were collected. Individual notification, consent, and consent-revocation procedures are therefore not applicable.

---

## 4. Preprocessing, Cleaning, and Anonymization

**Was any preprocessing, cleaning, or labeling done?**

Yes. Observations were reduced to the 15 fields described in Section 2. Brand mentions were coded as counts and Boolean values, and technical checks were coded as Boolean values.

**How was the dataset anonymized?**

1. **Removal of identifiers.** Company names, domains, URLs, and geographic locations were stripped from every record.
2. **Ordering.** Records were ordered by vertical, visibility score, and keyed hash.
3. **ID assignment.** Opaque identifiers from `CM-2026-001` through `CM-2026-159` were assigned in that order.
4. **Restriction of fields.** Only the 15 documented fields were released. Hash values, the hash key, and any mapping to original identities are not included in the dataset.

Because the ordering uses vertical and visibility score, adjacent IDs may have similar scores. This conveys no information beyond the published `vertical` and `visibility_score` fields. IDs should not be interpreted as company rankings.

**Why was the dataset anonymized?**

The dataset is intended to describe market-level patterns. It is not a list of underperforming companies. Four answers are insufficient to support a public claim about any named company, and publishing identities could cause reputational harm on the basis of a small, probabilistic sample. The research uses described in Section 5 do not require company identities.

**What residual re-identification risk remains?**

Removing direct identifiers reduces re-identification risk but cannot be shown to eliminate it. A third party could repeat the technical checks on candidate domains and compare the resulting patterns, particularly in small verticals or for records with unusual combinations of values. Such matches would be uncertain, because websites and AI answers change. Attempting them is outside the intended use of this dataset.

**Was the raw data saved and made available?**

Raw answers and identified audit records are not part of the public release, because they could disclose company identities. As a consequence, external users can recompute the published aggregates from the record-level files but cannot independently verify the original coding of each answer.

**How is consistency between file formats verified?**

The dataset is released in CSV, JSON, and Parquet formats with the same records and fields. Two controls apply:

- `CHECKSUMS.sha256` supports verification that downloaded files match the released files.
- Automated continuous integration tests check parity across the three formats.

These controls address file integrity and format consistency. They do not validate the accuracy of the original observations.

---

## 5. Uses

**Has the dataset been used already?**

The dataset supports aggregate benchmark reporting by CitedMetrics at https://citedmetrics.com/research/. No third-party uses are documented in this v1.0.0 datasheet.

**What are the intended uses?**

- Describing and comparing citation distributions across the four verticals.
- Studying gaps between technical signals and observed citation, including records that pass technical checks but receive no citations.
- Teaching reproducible generative engine optimization (GEO) measurement, including sampling limits, clustered observations, and composite-score construction.
- Providing a dated reference point for later cohorts, subject to checks of comparability in prompts, engines, and sample composition.

**What practices are recommended for analysis?**

- Report numerators and denominators alongside percentages.
- Report results by vertical as well as in aggregate.
- Include uncertainty intervals, and account for clustering when analyzing answers.
- Use citation counts instead of `visibility_score` when examining associations with technical fields.
- State the audit date and dataset version.

**What aspects of the dataset might affect future uses?**

The data reflect two AI search systems on one date. Changes to models, retrieval indexes, or interfaces may reduce the relevance of these figures to later periods. Differences between verticals may also reflect prompt selection, market structure, brand prominence, or cohort composition, none of which is controlled for in the published fields.

**For which tasks should the dataset not be used?**

The following uses are out of scope and should not be undertaken:

- **Re-identification.** Attempting to identify an anonymized company or domain, or linking records to external data for that purpose.
- **Causal claims.** Presenting the data as proof that `/llms.txt`, structured data, or any other technical feature causes or guarantees AI citation.
- **Individual rankings.** Treating 4-answer scores as rankings or performance assessments of individual companies.
- **Population estimates.** Generalizing the figures to all US companies without a separate, justified sampling framework.
- **Consequential decisions.** Using records for credit, investment, employment, procurement, or similar decisions about specific organizations.

These statements describe the scope and ethical expectations set by the author. They do not add legal restrictions to the CC-BY-4.0 license.

---

## 6. Distribution

**Will the dataset be distributed to third parties?**

Yes. The dataset is publicly available.

**How is the dataset distributed?**

| Channel | Location |
|---|---|
| GitHub | https://github.com/kingymon1/us-b2b-ai-citation-benchmark-2026 |
| CitedMetrics | https://citedmetrics.com/research/ |
| Zenodo | Archived release with a DataCite DOI, shown on the Zenodo record |
| Hugging Face Datasets | `kingymon1/us-b2b-ai-citation-benchmark-2026` |
| Kaggle | `davidking100/us-b2b-ai-citation-benchmark-2026` |

If copies differ, users should compare them with the GitHub `v1.0.0` release and its `CHECKSUMS.sha256` file.

**When is the dataset distributed?**

Version 1.0.0 is the first release and contains the cohort audited on December 24, 2026.

**Under what license is the dataset distributed?**

The dataset is distributed under the Creative Commons Attribution 4.0 International license (CC-BY-4.0): https://creativecommons.org/licenses/by/4.0/. Sharing and adaptation, including for commercial purposes, are permitted with appropriate credit, a link to the license, and an indication of any changes.

**Have third parties imposed intellectual property restrictions?**

No third-party intellectual property encumbrances are known to apply to the released data. The files contain derived measurements and do not reproduce website content or AI answer text. Product and engine names are used for identification only and do not imply endorsement.

**Do export controls or other regulatory restrictions apply?**

No export controls or other regulatory restrictions are known to apply.

**How should the dataset be cited?**

> King, D. (2026). CitedMetrics 2026 US B2B AI Search Citation Benchmark Dataset (Anonymized) (Version 1.0.0) [Data set]. CitedMetrics. https://github.com/kingymon1/us-b2b-ai-citation-benchmark-2026

Where a persistent identifier is required, use the DOI shown on the Zenodo record.

---

## 7. Maintenance

**Who supports and maintains the dataset?**

David King / CitedMetrics maintains the dataset.

**How can the maintainer be contacted?**

- GitHub Issues: https://github.com/kingymon1/us-b2b-ai-citation-benchmark-2026/issues
- Publisher site: https://citedmetrics.com/research/

GitHub Issues are public. Reports must not include the suspected identity of any anonymized company or domain.

**Will the dataset be updated?**

Future quarterly re-audits are planned and will be issued under new version numbers using semantic versioning. The published `v1.0.0` data will not be mutated. A later re-audit should be treated as a separate dated snapshot. Differences between versions may reflect changes in cohort, prompts, or engines as well as changes in citation behavior.

**Is there an erratum or correction policy?**

1. Suspected errors should be reported through GitHub Issues with the dataset version, file format, affected field or `record_id`, and a description of the discrepancy.
2. Confirmed errors will be documented publicly in the repository.
3. Corrected data will be released under a new version number, with a description of the change and its effect on aggregate figures.
4. The original `v1.0.0` files will remain unchanged so that prior analyses can be reproduced.

**Will older versions continue to be available?**

Yes. Version 1.0.0 is intended to remain available through the tagged GitHub release and the Zenodo archive. Analyses should cite the specific version used.

**Are there retention limits relating to individuals?**

Not applicable. The dataset contains no personal data.

**Can others extend or contribute to the dataset?**

Yes. Corrections, documentation improvements, and methodological suggestions can be proposed through GitHub Issues. Derivative datasets are permitted under CC-BY-4.0 with attribution and an indication of changes. Contributions that contain company identities, domains, or personal data will not be accepted.

**Is the publisher affiliated with similarly named organizations?**

No. CitedMetrics, at `citedmetrics.com`, is distinct from CiteMetrix, at `citemetrix.com`, and from Cited, at `cited.io`. This dataset should not be attributed to either of those entities.

---

## Reference

Gebru, T., Morgenstern, J., Vecchione, B., Vaughan, J. W., Wallach, H., Daumé III, H., and Crawford, K. (2021). Datasheets for Datasets. Communications of the ACM, 64(12):86-92. https://doi.org/10.1145/3458723
