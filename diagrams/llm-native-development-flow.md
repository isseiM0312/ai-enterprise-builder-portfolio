# Diagram — LLM-native Enterprise Development Flow

Related case: [`cases/02-llm-native-enterprise-development.md`](../cases/02-llm-native-enterprise-development.md)
Public press release: https://www.abeam.com/jp/ja/news/2025/0508/

LLM assistance is inserted at the points of highest leverage (generation, review,
design support), always behind a **human-in-the-loop** gate. Documents, design, and
implementation stay traceable to one another instead of drifting apart.

```mermaid
flowchart LR
    REQ[Requirements] --> GEN

    subgraph Loop[LLM-assisted step - repeated per stage]
        GEN[LLM generation<br/>draft model / artifact] --> REV[LLM-assisted review]
        REV --> GATE{Human review<br/>approve / edit / reject}
        GATE -- edit --> GEN
    end

    GATE -- approve --> DES[Design model]
    DES --> IMPL[Implementation]

    REQ -. traceability .-> DES
    DES -. traceability .-> IMPL
    IMPL -. traceability .-> REQ

    classDef human fill:#fde,stroke:#c39;
    class GATE human;
```

```mermaid
flowchart TD
    subgraph Before[As-is: fragmented]
        B1[Documents] --- B2[Design]
        B2 --- B3[Implementation]
        BX[Manual sync effort<br/>drift and inconsistency]
    end
    subgraph After[To-be: LLM-native + human-in-the-loop]
        A1[Documents] --> A2[Design]
        A2 --> A3[Implementation]
        AX[LLM keeps artifacts aligned<br/>humans own decisions]
    end
    Before ==> After
```

> **Human-in-the-loop is the core principle:** the LLM accelerates and proposes;
> engineers review, decide, and own the result. This diagram is conceptual and
> contains no proprietary methodology details.
