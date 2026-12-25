# 6-Minute Academic DOI, Hugging Face & Kaggle Upload Checklist

- **Target GitHub Repo:** `https://github.com/kingymon1/us-b2b-ai-citation-benchmark-2026` (`PUBLIC`, `CC-BY-4.0`)
- **Cash Spend:** `$0.00` (all three academic/data registries are 100% free)
- **Why Do This:** Minting a Zenodo DataCite DOI (`10.5281/zenodo.XXXXXXX`) pushes our `n=159` study into **OpenAlex, Semantic Scholar, Google Scholar, and Perplexity Academic mode**, while Hugging Face + Kaggle add two high-authority external `Dataset.sameAs` roots.

---

## Step 1 (2 mins): Mint Permanent Zenodo DataCite DOI via GitHub Webhook

1. Open [https://zenodo.org/login/](https://zenodo.org/login/) and click **Log in with GitHub** (`kingymon1`).
2. Open [https://zenodo.org/account/settings/github/](https://zenodo.org/account/settings/github/) and click **Sync now** if `us-b2b-ai-citation-benchmark-2026` does not appear immediately.
3. Flip the toggle **ON** next to `kingymon1/us-b2b-ai-citation-benchmark-2026`.
4. **CRITICAL ZENODO RULE:** Zenodo's GitHub webhook ONLY archives releases published *after* you flip the toggle ON. Trigger your first Zenodo snapshot cleanly from Terminal in 5 seconds:
   ```bash
   cd "/Users/user/Desktop/Make Money/citedmetrics-oss/us-b2b-ai-citation-benchmark-2026"
   gh release create v1.0.1 \
     --title "v1.0.1 - Zenodo Permanent DOI Archive" \
     --notes "Triggers Zenodo DataCite DOI archival using .zenodo.json metadata." \
     data/dataset-2026.csv data/dataset-2026.json data/dataset-2026.parquet
   ```
5. Refresh [https://zenodo.org/account/settings/github/](https://zenodo.org/account/settings/github/) (~30 seconds). Because `.zenodo.json` is already in the repo root, Zenodo auto-populates title, author (`King, David`, `CitedMetrics`), `CC-BY-4.0`, keywords, and `related_identifiers`.
6. Copy the minted **DOI** (`10.5281/zenodo.<YOUR_ID>`).

---

## Step 2 (2 mins): Publish to Hugging Face Datasets (Auto Parquet Viewer)

1. Sign in at [https://huggingface.co/login](https://huggingface.co/login) (create/use personal account `kingymon1` or org `citedmetrics`).
2. Open [https://huggingface.co/new-dataset](https://huggingface.co/new-dataset):
   - **Dataset name:** `us-b2b-ai-citation-benchmark-2026`
   - **License:** `cc-by-4.0`
   - **Visibility:** `Public` -> click **Create dataset**.
3. Upload these files from `/Users/user/Desktop/Make Money/citedmetrics-oss/us-b2b-ai-citation-benchmark-2026/`:
   - Upload `huggingface/README.md` as root **`README.md`** (the YAML front-matter auto-configures the Parquet viewer!).
   - Create folder `data/` and upload `data/dataset-2026.parquet`, `data/dataset-2026.csv`, and `data/dataset-2026.json`.
   - *(Optional CLI alternative after `hf auth login`:)*
     ```bash
     hf upload kingymon1/us-b2b-ai-citation-benchmark-2026 huggingface/README.md README.md --repo-type dataset
     hf upload kingymon1/us-b2b-ai-citation-benchmark-2026 data data --repo-type dataset
     ```
4. Confirm the Hugging Face **Dataset Viewer** renders all `159` rows cleanly and copy your live Hugging Face dataset URL.

---

## Step 3 (1 min): Publish to Kaggle Datasets

1. Sign in at [https://www.kaggle.com/](https://www.kaggle.com/) (handle `davidking100` or your existing Kaggle handle; if your Kaggle username differs from `davidking100`, update `"id"` in `kaggle/dataset-metadata.json`).
2. **Web UI option (fastest):** Open [https://www.kaggle.com/datasets](https://www.kaggle.com/datasets) -> click **New Dataset** -> upload `data/dataset-2026.csv`, `data/dataset-2026.json`, `data/dataset-2026.parquet` -> paste title (`US B2B AI Citation Benchmark 2026 (n=159)`), subtitle, and description from `kaggle/dataset-metadata.json` -> select **CC BY 4.0** -> set **Public** -> **Create**.
3. **CLI option (if `~/.kaggle/kaggle.json` is present):**
   ```bash
   cp kaggle/dataset-metadata.json /tmp/cm-kaggle-upload/dataset-metadata.json
   cp -R data /tmp/cm-kaggle-upload/data
   kaggle datasets create -p /tmp/cm-kaggle-upload --dir-mode zip
   ```
4. Copy your live Kaggle dataset URL (`https://www.kaggle.com/datasets/<USER>/us-b2b-ai-citation-benchmark-2026`).

---

## Step 4 (1 min): Wire Live DOI + Registry URLs Back Into `citedmetrics.com` (`sync-zenodo-doi.mjs`)

1. Dry-run first (live-verifies `https://doi.org/10.5281/zenodo.<ID>` and every URL returns `200`/`302`, writing nothing):
   ```bash
   node "/Users/user/Desktop/Make Money/citedmetrics-fulfillment/dogfood/sync-zenodo-doi.mjs" \
     --doi "10.5281/zenodo.<YOUR_ID>" \
     --hf-url "https://huggingface.co/datasets/<USER>/us-b2b-ai-citation-benchmark-2026" \
     --kaggle-url "https://www.kaggle.com/datasets/<USER>/us-b2b-ai-citation-benchmark-2026"
   ```
2. Apply changes (`--write`) so `entity-sameas-registry.json`, `citedmetrics-site/site/src/data/entity-sameas.json`, and `CITATION.cff` update automatically, then follow the printed `npm run build` + `vercel --prod` + `push-live-indexing.mjs --live` commands so `Dataset.identifier` (`doi.org/...`) and all 3 registry `sameAs` links go live on `https://citedmetrics.com/research/` and `/entity.json`!
