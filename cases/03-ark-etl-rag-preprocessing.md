# Case 03 — ark etl: RAG Preprocessing Pipeline

> **Anonymized.** The production pipeline code is confidential and is **not** included.
> This case is described through architecture, diagrams, and synthetic
> input/output examples only.

**Diagram:** [`diagrams/ark-etl-flow.md`](../diagrams/ark-etl-flow.md)
**Synthetic examples:** [`samples/synthetic-input.md`](../samples/synthetic-input.md) ·
[`samples/synthetic-output.md`](../samples/synthetic-output.md)

---

## Purpose / Background

Retrieval-Augmented Generation (RAG) quality is often blamed on "the model," but in
practice a large fraction of RAG quality is determined **before** the model is ever
called — in how source documents are **structured, enriched with metadata, and
chunked**, and how they are indexed for retrieval.

`ark etl` is a **document-preprocessing ETL pipeline** built to systematically raise
retrieval quality by treating preprocessing as a first-class engineering problem.

## What I Built

An ETL pipeline that ingests raw enterprise documents and produces **clean, enriched,
well-chunked, and indexed** content ready for RAG retrieval:

- **LLM-based text enrichment** — clean up, normalize, and enrich raw extracted text.
- **Metadata generation** — derive structured metadata (titles, sections, summaries,
  tags, source attributes) to enable precise filtering and retrieval.
- **Chunking** — split documents along semantically meaningful boundaries with sizing
  tuned for retrieval (rather than naive fixed-size splits).
- **Vector / search index integration** — write the processed chunks and their
  metadata into a vector / search index for downstream RAG.

## My Role

- **Designed** the pipeline architecture and the preprocessing strategy
  (enrichment → metadata → chunking → indexing).
- **Implemented** the pipeline.
- **Applied it across multiple client projects**, adapting it to different document
  types and retrieval requirements.

## Challenges

- **Heterogeneous documents:** real enterprise documents vary wildly in structure,
  quality, and format, which degrades naive chunking and retrieval.
- **Metadata scarcity:** raw documents rarely carry the structured metadata needed for
  precise retrieval and filtering.
- **Chunk design trade-offs:** chunks that are too large dilute relevance; too small
  lose context. The split strategy materially changes answer quality.
- **Reusability:** the pipeline needed to be reusable across projects, not rebuilt
  per client.

## Solution

Treat preprocessing as the lever for RAG quality:

1. **Enrich** raw text with an LLM to normalize and clarify content.
2. **Generate metadata** so retrieval can filter and rank with structure, not just
   raw vector similarity.
3. **Chunk** along semantic boundaries with retrieval-tuned sizing.
4. **Index** chunks + metadata into a vector / search index.

Because the stages are modular, the same pipeline could be **re-applied across
multiple client engagements** by swapping configuration rather than rewriting logic.

## Technical Details

- **Enrichment & metadata:** LLM-based text enrichment and metadata generation
- **Chunking:** semantic, retrieval-aware chunking strategy
- **Indexing:** vector / search index integration
- **Design goal:** reusable, configurable preprocessing as a standalone ETL stage that
  sits in front of any RAG system

The synthetic examples show how a fictional input document is transformed into
enriched, metadata-tagged, chunked output:
[`samples/synthetic-input.md`](../samples/synthetic-input.md) →
[`samples/synthetic-output.md`](../samples/synthetic-output.md).

## Impact

- **Reused across multiple client projects**, providing a consistent preprocessing
  foundation that improved retrieval quality without rebuilding per engagement.
- Established preprocessing (structure, metadata, chunking) as a deliberate,
  measurable part of RAG quality rather than an afterthought.

## Confidentiality Note

The production `ark etl` source code and any client documents/data are confidential
and are **not** included here. All input/output examples in `samples/` are
**synthetic** and were created purely to illustrate the transformation the pipeline
performs.
