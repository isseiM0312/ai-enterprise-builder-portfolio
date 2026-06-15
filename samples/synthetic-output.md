# Synthetic Output — ark etl Preprocessing Example

> **Fictional, illustrative output.** Derived from [`synthetic-input.md`](./synthetic-input.md).
> No real data. Shows the "after" state produced by the `ark etl` pipeline:
> enriched text + generated metadata + semantic chunks ready for indexing.

Related: [`cases/03-ark-etl-rag-preprocessing.md`](../cases/03-ark-etl-rag-preprocessing.md) ·
[`diagrams/ark-etl-flow.md`](../diagrams/ark-etl-flow.md)

---

## 1. Document-level metadata (generated)

```json
{
  "doc_id": "synthetic-doc-0007",
  "title": "ACME Polymers Operating Manual (Excerpt)",
  "source_type": "operating_manual",
  "language": "en",
  "summary": "Reactor startup, fault handling, and shutdown procedures, plus an FAQ on normal operating pressure and the high-temperature interlock trip point.",
  "tags": ["reactor", "startup", "shutdown", "interlock", "safety", "faq"],
  "entities": ["reactor temperature", "reactor pressure", "feed flow", "interlock"],
  "is_synthetic": true
}
```

## 2. Semantic chunks (generated)

Chunks are split along **semantic boundaries** (procedure vs. fault vs. FAQ) rather
than by fixed character count, and each chunk carries its own metadata for precise,
filterable retrieval.

```json
[
  {
    "chunk_id": "synthetic-doc-0007#c1",
    "section_path": ["1 Reactor Startup"],
    "content_type": "procedure",
    "text": "Before reactor startup, confirm feed valves are closed and the nitrogen purge has completed. Target reactor temperature is 180 C (hard limit 210 C). Steady-state pressure stabilises around 350 kPa.",
    "metadata": {"topic": "startup", "limits": {"temp_target_c": 180, "temp_max_c": 210, "pressure_kpa": 350}}
  },
  {
    "chunk_id": "synthetic-doc-0007#c2",
    "section_path": ["1 Reactor Startup", "1.1 Common faults"],
    "content_type": "fault_handling",
    "text": "If reactor temperature rises above 200 C, the interlock should trip. If it fails to trip, manually shut the feed and notify the shift lead.",
    "metadata": {"topic": "interlock", "trip_temp_c": 200, "severity": "high"}
  },
  {
    "chunk_id": "synthetic-doc-0007#c3",
    "section_path": ["2 Shutdown"],
    "content_type": "procedure",
    "text": "During shutdown, reduce feed flow gradually and maintain cooling until reactor temperature is below 60 C.",
    "metadata": {"topic": "shutdown", "safe_temp_c": 60}
  },
  {
    "chunk_id": "synthetic-doc-0007#c4",
    "section_path": ["FAQ"],
    "content_type": "qa_pair",
    "text": "Q: What is the normal operating pressure? A: Around 350 kPa during steady state.",
    "metadata": {"topic": "pressure", "qa": true}
  },
  {
    "chunk_id": "synthetic-doc-0007#c5",
    "section_path": ["FAQ"],
    "content_type": "qa_pair",
    "text": "Q: When does the high-temperature interlock trip? A: At 200 C.",
    "metadata": {"topic": "interlock", "qa": true, "trip_temp_c": 200}
  }
]
```

## 3. Index record shape (generated)

Each chunk is embedded and written to the vector / search index together with its
metadata, enabling hybrid (vector + metadata filter) retrieval downstream.

```json
{
  "id": "synthetic-doc-0007#c2",
  "embedding": "[0.0123, -0.0456, ...]  (vector omitted)",
  "text": "If reactor temperature rises above 200 C, the interlock should trip...",
  "doc_id": "synthetic-doc-0007",
  "content_type": "fault_handling",
  "tags": ["interlock", "safety"],
  "trip_temp_c": 200,
  "is_synthetic": true
}
```

## Why this improves RAG quality

- **Metadata** enables filtered retrieval (e.g. only `content_type = "qa_pair"` for FAQ
  questions), not just raw vector similarity.
- **Semantic chunks** keep each rule/answer self-contained, so a retrieved chunk carries
  the full context needed to answer.
- **Consistent structure** makes the corpus reusable across projects with config changes
  rather than bespoke handling per document.
