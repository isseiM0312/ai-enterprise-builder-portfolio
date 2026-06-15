# Diagram — ark etl: RAG Preprocessing Flow

Related case: [`cases/03-ark-etl-rag-preprocessing.md`](../cases/03-ark-etl-rag-preprocessing.md)
Synthetic example: [`samples/synthetic-input.md`](../samples/synthetic-input.md) →
[`samples/synthetic-output.md`](../samples/synthetic-output.md)

Preprocessing is treated as a first-class lever for RAG quality:
raw documents → enrichment → metadata → semantic chunking → vector/search indexing.

```mermaid
flowchart LR
    SRC[(Raw enterprise documents<br/>PDF / DOCX / HTML)] --> EXT[Extract & normalize text]
    EXT --> ENR[LLM-based text enrichment<br/>clean / normalize / clarify]
    ENR --> META[Metadata generation<br/>title, section, summary, tags]
    META --> CHUNK[Semantic chunking<br/>retrieval-tuned sizing]
    CHUNK --> EMB[Embed chunks]
    EMB --> IDX[(Vector / search index)]
    IDX --> RAG[[Downstream RAG retrieval]]

    classDef llm fill:#def,stroke:#39c;
    class ENR,META,CHUNK llm;
```

```mermaid
flowchart TD
    subgraph Config[Reusable across projects]
        C1[Per-project config<br/>doc types, chunk sizing, metadata schema]
    end
    C1 --> P1[Pipeline run]
    P1 --> P2[Same modular stages<br/>swap config, not code]
    P2 --> OUT[Indexed, enriched, chunked corpus]
```

> The pipeline is **modular and configurable**, so the same stages were re-applied
> across multiple client engagements by swapping configuration rather than rewriting
> logic. No real documents are shown; see the synthetic example files.
