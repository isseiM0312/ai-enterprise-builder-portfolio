# AI Enterprise Builder — Portfolio

This repository summarizes selected AI / LLM systems I designed and implemented
in **enterprise contexts** (chemical / manufacturing industry, enterprise consulting,
and customer-support automation).

It exists as a public, sanitized technical portfolio so that the depth of the work
can be evaluated without exposing any confidential material.

> **Note on confidentiality**
> Some implementation details, client names, and screenshots are **anonymized** due
> to confidentiality obligations. **No client data, personal information, credentials,
> or proprietary source code are included.** All sample data in this repository is
> **synthetic**, and all tool/function examples are **mocks** written for illustration.

---

## About me

I work as a technical lead / builder for AI & LLM systems in enterprise settings —
covering business requirement discovery, agent / system architecture, PoC delivery,
accuracy tuning, and production rollout.

- **GitHub profile:** https://github.com/isseiM0312
- **ABeam × Wanderlust public press release:** https://www.abeam.com/jp/ja/news/2025/0508/

---

## Case studies

| # | Case | Domain | Core tech |
|---|------|--------|-----------|
| 01 | [Multi-Agent Workflow for Plant Data Analysis](cases/01-multi-agent-plant-data-analysis.md) | Chemical plant data analysis | Azure OpenAI, multi-agent, function calling, Python, AWS |
| 02 | [LLM-native Enterprise Development Method](cases/02-llm-native-enterprise-development.md) | Enterprise software development | LLM + human-in-the-loop dev workflow |
| 03 | [ark etl — RAG Preprocessing Pipeline](cases/03-ark-etl-rag-preprocessing.md) | Document ETL for RAG | LLM enrichment, metadata, chunking, vector/search index |
| 04 | [Enterprise RAG for Customer Support](cases/04-enterprise-rag-customer-support.md) | Customer support automation | Azure OpenAI, Azure AI Search, App Service, Front Door, Cosmos DB |

Each case study follows the same structure:
**Purpose / Background · What I Built · My Role · Challenges · Solution · Technical Details · Impact · Confidentiality Note.**

---

## Repository layout

```text
.
├── README.md
├── cases/                      # Anonymized case studies
│   ├── 01-multi-agent-plant-data-analysis.md
│   ├── 02-llm-native-enterprise-development.md
│   ├── 03-ark-etl-rag-preprocessing.md
│   └── 04-enterprise-rag-customer-support.md
├── diagrams/                   # Architecture & workflow diagrams (Mermaid)
│   ├── multi-agent-workflow.md
│   ├── llm-native-development-flow.md
│   ├── ark-etl-flow.md
│   └── enterprise-rag-architecture.md
├── samples/                    # Synthetic data & mock tooling (no real data)
│   ├── synthetic-input.md
│   ├── synthetic-output.md
│   └── mock-tools.py
└── slides/                     # Zero-dependency HTML slide system + synthetic demo deck
    ├── slide-system.css
    ├── slide-system.js
    ├── export-pdf.mjs
    ├── demo.html
    ├── package.json
    └── README.md
```

The Mermaid diagrams render directly on GitHub. The `samples/` directory contains
only fabricated examples used to illustrate input/output shapes and function-calling
patterns — none of it reflects real customer documents, data, or proprietary code.

The [`slides/`](slides/) directory is a small engineering artifact: a zero-dependency,
browser-native **HTML slide system** I built (keyboard navigation, overview grid,
auto-scaling, and PDF export), shipped here as the **sanitized engine plus a synthetic
demo deck**. The company-branded template, brand assets, the document-to-slide
generation pipeline, and all client decks are intentionally excluded.

---

## How to read this repository

1. Start with a case study in [`cases/`](cases/) for the narrative and my role.
2. Look at the matching diagram in [`diagrams/`](diagrams/) for the architecture.
3. Inspect [`samples/`](samples/) to see the data shapes and tool interfaces using
   synthetic, illustrative examples.
