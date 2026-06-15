# Diagram — Enterprise RAG Architecture for Customer Support

Related case: [`cases/04-enterprise-rag-customer-support.md`](../cases/04-enterprise-rag-customer-support.md)

Re-architected on managed Azure services, with retrieval and generation tuned for
production-grade QA accuracy, security, and maintainability.

```mermaid
flowchart TD
    USER([Support user]) --> FD[Azure Front Door<br/>edge / delivery / security]
    FD --> APP[Azure App Service<br/>application layer]

    APP --> ORCH[RAG orchestration]
    ORCH --> SEARCH[Azure AI Search<br/>retrieval]
    ORCH --> AOAI[Azure OpenAI<br/>generation]
    APP --> COSMOS[(Azure Cosmos DB<br/>state / data)]

    SEARCH --> KB[(Indexed knowledge base)]
    AOAI --> ANS([Answer])
    ANS --> APP

    classDef azure fill:#e6f0ff,stroke:#0a64c2;
    class FD,APP,SEARCH,AOAI,COSMOS azure;
```

```mermaid
flowchart LR
    subgraph Tuning[Accuracy tuning loop]
        Q[Eval questions] --> RET[Retrieval tuning]
        RET --> PR[Prompt tuning]
        PR --> EV[Evaluate QA accuracy]
        EV -->|iterate| RET
    end
    EV --> REL[Production release<br/>~30% QA accuracy improvement vs in-house]
```

> Re-design goal: move from an in-house RAG with insufficient accuracy to a
> production-grade system. Only public Azure service names and a conceptual
> architecture are shown; no client data or proprietary configuration is included.
