# Diagram — Multi-Agent Workflow for Plant Data Analysis

Related case: [`cases/01-multi-agent-plant-data-analysis.md`](../cases/01-multi-agent-plant-data-analysis.md)

The planner agent interprets the user's request and produces a plan. Domain-specific
agents each own a narrow capability and call deterministic tools via function calling.
A synthesis step assembles the final, explainable answer.

```mermaid
flowchart TD
    U([Domain user<br/>natural-language question]) --> P[Planner Agent<br/>interpret intent and build plan]

    P --> R[Data Retrieval Agent]
    P --> S[Statistical Analysis Agent]
    P --> A[Anomaly Detection Agent]
    P --> RP[Reporting Agent]

    subgraph Tools[Deterministic tools - function calling]
        T1[(query_sensor_data)]
        T2[(aggregate_metrics)]
        T3[(compute_correlation)]
        T4[(detect_anomalies)]
        T5[(render_summary)]
    end

    R -->|function call| T1
    S -->|function call| T2
    S -->|function call| T3
    A -->|function call| T4
    RP -->|function call| T5

    T1 --> DS[(Plant data store<br/>synthetic)]
    T2 --> DS
    T3 --> DS
    T4 --> DS

    R --> SY[Synthesis<br/>assemble answer + evidence]
    S --> SY
    A --> SY
    RP --> SY
    SY --> OUT([Explainable answer<br/>result + steps + evidence])
```

```mermaid
sequenceDiagram
    participant U as User
    participant P as Planner Agent
    participant D as Domain Agents
    participant T as Tools
    U->>P: "Why did yield drop on line X last week?"
    P->>P: Build inspectable plan
    P->>D: Dispatch sub-tasks
    D->>T: function calls (retrieve / aggregate / correlate)
    T-->>D: deterministic results
    D-->>P: partial findings
    P->>U: Synthesized answer with supporting evidence
```

> The LLM **orchestrates and explains**; the **tools compute**. Numeric results come
> from deterministic tools, not from the model, so answers are reproducible and
> verifiable. All data shown is synthetic.
