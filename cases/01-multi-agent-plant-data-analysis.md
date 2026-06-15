# Case 01 — Multi-Agent Workflow for Plant Data Analysis

> **Anonymized.** Client name, real sensor data, screenshots, and production source code
> are intentionally omitted. The diagram and code samples in this repository use
> **synthetic data** and **mock tools** only.

**Diagram:** [`diagrams/multi-agent-workflow.md`](../diagrams/multi-agent-workflow.md)
**Mock tools:** [`samples/mock-tools.py`](../samples/mock-tools.py)

---

## Purpose / Background

A chemical-plant operator needed to analyze large volumes of process / sensor data
(temperatures, pressures, flow rates, batch logs, quality measurements) to support
operational decisions and continuous-improvement (DX) themes.

In the as-is state, every analysis request had to go through a small number of
data scientists. Each question — "why did yield drop on this line last week?",
"which sensors correlate with this anomaly?" — became a manual, bespoke analysis
task. This made the work **labor-intensive, slow, and a bottleneck**: the business
could not explore its own data without queuing behind specialists.

## What I Built

A **multi-agent workflow** that lets domain users ask plant-data questions in
natural language and receive analyst-quality answers, by decomposing the work into a
**planner agent** plus a set of **domain-specific agents** that call **tools
(function calling)** to fetch and analyze data.

Conceptually:

- A **planner agent** interprets the request, clarifies intent, and produces a plan.
- **Domain-specific agents** (e.g. data-retrieval, statistical analysis, anomaly
  detection, reporting) each own a narrow capability and a set of callable tools.
- **Function calling** bridges agents to deterministic tools (querying a data store,
  running an aggregation, computing correlations, rendering a summary).
- A final synthesis step assembles the result into a human-readable answer with the
  supporting evidence.

## My Role

**Technical lead.** I was responsible end-to-end on the technical side:

- Ran **business hearings** with plant / operations stakeholders to understand the
  real analysis questions and the decisions they fed.
- Designed the **agent architecture** (planner + domain agents + tool boundaries).
- Drove the **PoC** and demonstrated value against concrete, real analysis requests.
- **Engaged the customer** so they could own and extend the workflow — turning them
  from "requesters" into proposers of their own DX themes.

## Challenges

- **Specialist dependency / cost:** analysis throughput was capped by a few data
  scientists; the cost-per-question was high and turnaround slow.
- **Domain complexity:** plant data requires domain reasoning (units, normal ranges,
  process context) that a generic model does not have out of the box.
- **Trust & correctness:** business users need to trust the answer, so the system had
  to expose how it reached a conclusion and which data it used.
- **Tool/data integration:** analysis logic and data access had to be deterministic
  and reproducible, not "hallucinated" by the model.

## Solution

Decompose the monolithic "analysis" task into a coordinated set of agents and tools:

1. **Planner agent** turns an ambiguous request into an explicit, inspectable plan.
2. **Domain-specific agents** handle retrieval, statistics, anomaly detection, and
   reporting — each with a tight scope and its own tools.
3. **Function calling / tools** perform the actual data access and computation so the
   numeric results are deterministic and verifiable (the LLM orchestrates; the tools
   compute).
4. **Synthesis** produces a clear answer plus the supporting steps/evidence.

This shifted the model's job from "do the analysis" to "**orchestrate and explain**
the analysis," which is where LLMs are strong and where correctness can be controlled.

## Technical Details

- **LLM:** Azure OpenAI
- **Pattern:** multi-agent workflow (planner + domain agents), **function calling**
- **Language:** Python
- **Cloud:** Azure for the LLM layer, with **AWS integration** for data/services on
  the customer side
- **Tooling boundary:** deterministic tools for data retrieval and computation; agents
  orchestrate and never fabricate numeric results

A vendor-neutral, synthetic illustration of the function-calling tools is provided in
[`samples/mock-tools.py`](../samples/mock-tools.py), and the orchestration is shown in
[`diagrams/multi-agent-workflow.md`](../diagrams/multi-agent-workflow.md).

## Impact

- **Drove the marginal cost of routine data analysis toward ~zero** — questions that
  previously required a data scientist could be answered through the workflow.
- Removed the specialist bottleneck and **made data exploration self-service** for the
  business.
- Most importantly, it changed the customer's posture: with cheap, fast analysis
  available, **the customer began proposing their own DX themes** rather than waiting
  for the vendor — a self-sustaining improvement loop.

## Confidentiality Note

The client's identity, real sensor/process data, internal screens, and the production
implementation are confidential and are **not** included here. All code in
`samples/` is **mock** and all data is **synthetic**, provided solely to illustrate the
architecture and the function-calling pattern.
