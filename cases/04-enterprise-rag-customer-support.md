# Case 04 — Enterprise RAG for Customer Support

> **Anonymized.** Client name, real data, and production screens are intentionally
> omitted. Architecture is described at a conceptual level using public cloud-service
> names only.

**Diagram:** [`diagrams/enterprise-rag-architecture.md`](../diagrams/enterprise-rag-architecture.md)

---

## Purpose / Background

A large chemical-sector enterprise had built an **in-house RAG system** to power
customer support, but its **question-answering accuracy had not reached a practical,
production-grade level**. Support agents (and/or customers) could not rely on the
answers, which limited adoption and the system's value.

The objective was to **re-architect and tune** the system so that QA accuracy,
reliability, maintainability, and security all met production requirements.

## What I Built

A re-designed, production-grade **enterprise RAG system for customer support** on
Azure, replacing/upgrading the client's in-house version. The system handles support
questions over the client's knowledge base with materially higher answer accuracy,
delivered with production concerns (availability, security, maintainability) addressed.

## My Role

**Technical lead.** I owned the technical delivery:

- **Technology selection** for the re-architecture.
- **Accuracy improvement / tuning** of the RAG pipeline.
- **Aligning maintainability and security** requirements with the client.
- **Production release.**

## Challenges

- **Insufficient accuracy:** the existing in-house RAG did not answer reliably enough
  for real support use.
- **Production constraints:** the solution had to satisfy availability, security, and
  maintainability standards expected of an enterprise production system.
- **Stakeholder alignment:** maintainability and security expectations had to be
  negotiated and agreed with the client, not just implemented.

## Solution

Re-design the system on managed Azure services and tune the RAG pipeline for accuracy:

1. **Retrieval & generation** rebuilt on **Azure OpenAI** + **Azure AI Search**,
   with retrieval and prompting tuned for the client's domain.
2. **Application layer** hosted on **Azure App Service**.
3. **Edge / delivery & security** via **Azure Front Door**.
4. **State / data** stored in **Azure Cosmos DB**.
5. Iterative **accuracy tuning** (retrieval quality, prompting, evaluation) to push QA
   accuracy to a practical level.

See [`diagrams/enterprise-rag-architecture.md`](../diagrams/enterprise-rag-architecture.md)
for the component architecture.

## Technical Details

- **LLM:** Azure OpenAI
- **Retrieval:** Azure AI Search
- **Application hosting:** Azure App Service
- **Edge / delivery / security:** Azure Front Door
- **Data store:** Azure Cosmos DB
- **Focus areas:** retrieval & prompt tuning for accuracy, plus production-grade
  security and maintainability

## Impact

- **Improved QA accuracy by ~30%** relative to the client's existing in-house RAG,
  bringing it to a practical, production-usable level.
- Delivered the system into **production**, with security and maintainability
  explicitly aligned with the client.

## Confidentiality Note

The client's identity, real support data, internal screens, and production
configuration are confidential and are **not** included here. Only public Azure
service names and a conceptual architecture are described; no proprietary code or data
is included.
