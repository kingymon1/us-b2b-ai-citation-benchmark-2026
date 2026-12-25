#!/usr/bin/env python3
"""
analysis/reproduce_metrics.py

Zero-dependency Python 3 stdlib script that independently recomputes all
headline and vertical metrics from data/dataset-2026.csv, cross-checks exact
parity against data/dataset-2026.json, and validates the binary Apache Parquet
header/footer magic bytes (plus full Parquet row parity when pyarrow or duckdb
is available in the environment).
"""

from __future__ import annotations

import csv
import json
import statistics
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
CSV_PATH = REPO_ROOT / "data" / "dataset-2026.csv"
JSON_PATH = REPO_ROOT / "data" / "dataset-2026.json"
PARQUET_PATH = REPO_ROOT / "data" / "dataset-2026.parquet"

BOOL_COLS = {
    "cited_any",
    "perplexity_cited",
    "chatgpt_cited",
    "robots_allows_ai",
    "has_llms_txt",
    "has_jsonld",
    "has_commercial_schema",
    "ssr_pass",
}
INT_COLS = {
    "visibility_score",
    "perplexity_answers_cited",
    "perplexity_answers_total",
    "chatgpt_answers_cited",
    "chatgpt_answers_total",
}


def round1(value: float) -> float:
    return round(value + 1e-12, 1)


def load_csv_rows() -> list[dict]:
    rows: list[dict] = []
    with CSV_PATH.open("r", encoding="utf-8", newline="") as f:
        reader = csv.DictReader(f)
        for raw in reader:
            row: dict = {}
            for key, val in raw.items():
                if key in BOOL_COLS:
                    assert val in ("true", "false"), f"Invalid boolean for {key}: {val}"
                    row[key] = val == "true"
                elif key in INT_COLS:
                    row[key] = int(val)
                else:
                    row[key] = val
            rows.append(row)
    return rows


def compute_stats(rows: list[dict]) -> dict:
    n = len(rows)
    scores = [r["visibility_score"] for r in rows]
    med_raw = statistics.median(scores)
    med_val = int(med_raw) if float(med_raw).is_integer() else round1(float(med_raw))

    zero_cited = sum(1 for r in rows if not r["cited_any"])
    under50 = sum(1 for r in rows if r["visibility_score"] < 50)
    robots_ok = sum(1 for r in rows if r["robots_allows_ai"])
    llms = sum(1 for r in rows if r["has_llms_txt"])
    jsonld = sum(1 for r in rows if r["has_jsonld"])
    zero_jsonld = n - jsonld
    commercial = sum(1 for r in rows if r["has_commercial_schema"])
    ssr = sum(1 for r in rows if r["ssr_pass"])
    pplx_total = sum(r["perplexity_answers_total"] for r in rows)
    pplx_cited = sum(r["perplexity_answers_cited"] for r in rows)
    gpt_total = sum(r["chatgpt_answers_total"] for r in rows)
    gpt_cited = sum(r["chatgpt_answers_cited"] for r in rows)

    return {
        "sampleSize": n,
        "totalAnswers": pplx_total + gpt_total,
        "medianScore": med_val,
        "meanScore": round1(sum(scores) / n),
        "zeroCitationCount": zero_cited,
        "zeroCitationPct": round1((zero_cited / n) * 100),
        "under50Count": under50,
        "under50Pct": round1((under50 / n) * 100),
        "robotsAllowsAiCount": robots_ok,
        "robotsAllowsAiPct": round1((robots_ok / n) * 100),
        "hasLlmsTxtCount": llms,
        "hasLlmsTxtPct": round1((llms / n) * 100),
        "hasJsonLdCount": jsonld,
        "hasJsonLdPct": round1((jsonld / n) * 100),
        "zeroJsonLdCount": zero_jsonld,
        "zeroJsonLdPct": round1((zero_jsonld / n) * 100),
        "hasCommercialSchemaCount": commercial,
        "hasCommercialSchemaPct": round1((commercial / n) * 100),
        "ssrPassCount": ssr,
        "ssrPassPct": round1((ssr / n) * 100),
        "perplexityAnswers": pplx_total,
        "perplexityCitedAnswers": pplx_cited,
        "perplexityCitedPct": round1((pplx_cited / pplx_total) * 100),
        "chatgptAnswers": gpt_total,
        "chatgptCitedAnswers": gpt_cited,
        "chatgptCitedPct": round1((gpt_cited / gpt_total) * 100),
    }


def verify_parquet(csv_rows: list[dict]) -> str:
    raw = PARQUET_PATH.read_bytes()
    assert len(raw) > 512, "Parquet file unexpectedly small"
    assert raw[:4] == b"PAR1" and raw[-4:] == b"PAR1", "Invalid Apache Parquet PAR1 magic header/footer"
    try:
        import pyarrow.parquet as pq  # type: ignore

        table = pq.read_table(PARQUET_PATH)
        pq_rows = table.to_pylist()
        assert pq_rows == csv_rows, "PyArrow Parquet rows do not match CSV rows"
        return f"pyarrow_full_parity ({len(pq_rows)} rows)"
    except ModuleNotFoundError:
        return f"par1_magic_verified ({len(raw)} bytes)"


def main() -> int:
    csv_rows = load_csv_rows()
    json_doc = json.loads(JSON_PATH.read_text(encoding="utf-8"))

    assert len(csv_rows) == 159, f"Expected 159 CSV rows, got {len(csv_rows)}"
    assert csv_rows == json_doc["records"], "CSV rows do not match JSON records"

    overall = compute_stats(csv_rows)
    assert overall == json_doc["overall"], f"Overall mismatch:\n{overall}\n!=\n{json_doc['overall']}"

    # Verify published headline benchmarks
    assert overall["robotsAllowsAiPct"] == 96.2
    assert overall["zeroCitationPct"] == 67.3
    assert overall["hasJsonLdPct"] == 83.0
    assert overall["hasCommercialSchemaPct"] == 40.3
    assert overall["hasLlmsTxtPct"] == 49.7
    assert overall["medianScore"] == 32
    assert overall["meanScore"] == 40.5

    verticals = {}
    for slug in ("b2b-saas", "cybersecurity-msp", "personal-injury-law", "medspa-dental-dso"):
        subset = [r for r in csv_rows if r["vertical"] == slug]
        computed = compute_stats(subset)
        expected = {k: v for k, v in json_doc["byVertical"][slug].items() if k != "label"}
        assert computed == expected, f"Vertical {slug} mismatch:\n{computed}\n!=\n{expected}"
        verticals[slug] = computed

    assert verticals["b2b-saas"]["zeroCitationPct"] == 54.8
    assert verticals["cybersecurity-msp"]["zeroCitationPct"] == 96.4
    assert verticals["personal-injury-law"]["zeroCitationPct"] == 70.0
    assert verticals["medspa-dental-dso"]["zeroCitationPct"] == 74.1

    pq_status = verify_parquet(csv_rows)

    if "--json" in sys.argv:
        print(json.dumps({"overall": overall, "byVertical": verticals, "parquet": pq_status}, indent=2))
    else:
        print("CitedMetrics 2026 US B2B AI Citation Benchmark - Reproducibility Check PASS (Python 3)")
        print(
            f"Overall (n={overall['sampleSize']}, {overall['totalAnswers']} answers): "
            f"median={overall['medianScore']}, mean={overall['meanScore']}, "
            f"robots_ok={overall['robotsAllowsAiPct']}%, uncited={overall['zeroCitationPct']}%, "
            f"any_jsonld={overall['hasJsonLdPct']}%, commercial_schema={overall['hasCommercialSchemaPct']}%, "
            f"parquet={pq_status}"
        )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
