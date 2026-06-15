# Synthetic Input — ark etl Preprocessing Example

> **Fictional document.** This file does not represent any real client, product, or
> data. It exists only to illustrate the *kind* of raw input the `ark etl` pipeline
> ingests (see [`cases/03-ark-etl-rag-preprocessing.md`](../cases/03-ark-etl-rag-preprocessing.md)
> and [`diagrams/ark-etl-flow.md`](../diagrams/ark-etl-flow.md)).

The pipeline receives raw, loosely structured documents like the one below — extracted
text from a PDF/DOCX/HTML source, with inconsistent headings, no metadata, and mixed
content. This is the "before" state.

---

## Raw extracted document (synthetic)

```text
ACME Polymers — Operating Manual (Excerpt)
Document ref: DOC-0007  (FICTIONAL)

1 Reactor Startup
Before starting the reactor confirm that the feed valves are closed and the
nitrogen purge has completed. Target reactor temperature is 180 C. Do not exceed
210 C under any circumstance. Pressure should stabilise around 350 kPa.

1.1 Common faults
If temperature rises above 200 C the interlock should trip. If it does not trip,
shut the feed manually and notify the shift lead.

2 Shutdown
Reduce feed flow gradually. Maintain cooling until reactor temp is below 60 C.

FAQ
Q: What is the normal operating pressure?
A: Around 350 kPa during steady state.
Q: When does the high-temperature interlock trip?
A: At 200 C.

Notes: revised 2025. Internal reference only (FICTIONAL SAMPLE).
```

Observations about this raw input:

- Headings are inconsistent (`1`, `1.1`, `FAQ`) and carry no machine-readable structure.
- There is **no metadata** (no title field, no section tags, no summary, no source type).
- Content mixes **procedures** and **Q&A**, which retrieve best with different chunking.
- Naive fixed-size chunking would split the interlock rule away from its context and
  hurt retrieval quality.

See [`synthetic-output.md`](./synthetic-output.md) for how the pipeline transforms this.
