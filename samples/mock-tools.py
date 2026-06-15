"""Mock function-calling tools for the multi-agent plant-data-analysis workflow.

This file is ILLUSTRATIVE ONLY.

- No real client code, data, or credentials are included.
- All data returned here is SYNTHETIC and generated in-memory.
- The function signatures show the *shape* of the function-calling tools used by the
  domain agents (see cases/01 and diagrams/multi-agent-workflow.md), not the
  production implementation.

Pattern shown:
    1. Tools are plain, deterministic Python functions.
    2. Each tool has an OpenAI-style JSON schema so an LLM can call it via
       function calling / tool calling.
    3. The LLM orchestrates and explains; these tools compute. Numeric results
       never come from the model.
"""

from __future__ import annotations

import random
import statistics
from dataclasses import dataclass, field
from datetime import datetime, timedelta
from typing import Any, Callable


# --------------------------------------------------------------------------- #
# Synthetic data source (stands in for a real plant data store)
# --------------------------------------------------------------------------- #

SYNTHETIC_SENSORS = ["reactor_temp_c", "reactor_pressure_kpa", "feed_flow_lpm", "yield_pct"]


def _synthetic_series(sensor_id: str, n: int, seed: int = 42) -> list[dict[str, Any]]:
    """Generate a deterministic synthetic time series for a sensor."""
    rng = random.Random(f"{sensor_id}-{seed}")
    base = {
        "reactor_temp_c": 180.0,
        "reactor_pressure_kpa": 350.0,
        "feed_flow_lpm": 120.0,
        "yield_pct": 92.0,
    }.get(sensor_id, 100.0)

    start = datetime(2025, 1, 1, 0, 0, 0)
    out: list[dict[str, Any]] = []
    for i in range(n):
        ts = start + timedelta(hours=i)
        value = round(base + rng.gauss(0, base * 0.02), 3)
        out.append({"timestamp": ts.isoformat(), "sensor_id": sensor_id, "value": value})
    return out


# --------------------------------------------------------------------------- #
# Tools (deterministic functions the agents call)
# --------------------------------------------------------------------------- #

def query_sensor_data(sensor_id: str, hours: int = 24) -> dict[str, Any]:
    """Return a synthetic time series for a sensor over the last `hours` points."""
    if sensor_id not in SYNTHETIC_SENSORS:
        return {"error": f"unknown sensor_id: {sensor_id}", "known": SYNTHETIC_SENSORS}
    series = _synthetic_series(sensor_id, hours)
    return {"sensor_id": sensor_id, "count": len(series), "series": series}


def aggregate_metrics(sensor_id: str, hours: int = 24) -> dict[str, Any]:
    """Compute summary statistics for a sensor over a window (synthetic data)."""
    data = query_sensor_data(sensor_id, hours)
    if "error" in data:
        return data
    values = [p["value"] for p in data["series"]]
    return {
        "sensor_id": sensor_id,
        "n": len(values),
        "mean": round(statistics.mean(values), 3),
        "stdev": round(statistics.pstdev(values), 3),
        "min": min(values),
        "max": max(values),
    }


def compute_correlation(sensor_a: str, sensor_b: str, hours: int = 48) -> dict[str, Any]:
    """Pearson correlation between two sensors over a window (synthetic data)."""
    a = query_sensor_data(sensor_a, hours)
    b = query_sensor_data(sensor_b, hours)
    if "error" in a:
        return a
    if "error" in b:
        return b
    xa = [p["value"] for p in a["series"]]
    xb = [p["value"] for p in b["series"]]
    try:
        r = statistics.correlation(xa, xb)  # py >= 3.10
    except Exception:
        r = 0.0
    return {"sensor_a": sensor_a, "sensor_b": sensor_b, "pearson_r": round(r, 4)}


def detect_anomalies(sensor_id: str, hours: int = 48, z_threshold: float = 2.5) -> dict[str, Any]:
    """Flag points whose z-score exceeds a threshold (synthetic data)."""
    data = query_sensor_data(sensor_id, hours)
    if "error" in data:
        return data
    values = [p["value"] for p in data["series"]]
    mean = statistics.mean(values)
    stdev = statistics.pstdev(values) or 1.0
    anomalies = [
        {"timestamp": p["timestamp"], "value": p["value"],
         "z": round((p["value"] - mean) / stdev, 3)}
        for p in data["series"]
        if abs((p["value"] - mean) / stdev) >= z_threshold
    ]
    return {"sensor_id": sensor_id, "threshold_z": z_threshold,
            "anomaly_count": len(anomalies), "anomalies": anomalies}


def render_summary(findings: dict[str, Any]) -> dict[str, Any]:
    """Turn structured findings into a short human-readable summary string."""
    parts = [f"{k}: {v}" for k, v in findings.items()]
    return {"summary": "Analysis summary -> " + "; ".join(parts)}


# --------------------------------------------------------------------------- #
# OpenAI-style tool schemas (what the LLM sees for function calling)
# --------------------------------------------------------------------------- #

TOOL_SCHEMAS: list[dict[str, Any]] = [
    {
        "type": "function",
        "function": {
            "name": "query_sensor_data",
            "description": "Fetch a time series of values for a single plant sensor.",
            "parameters": {
                "type": "object",
                "properties": {
                    "sensor_id": {"type": "string", "enum": SYNTHETIC_SENSORS},
                    "hours": {"type": "integer", "minimum": 1, "default": 24},
                },
                "required": ["sensor_id"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "aggregate_metrics",
            "description": "Compute mean/stdev/min/max for a sensor over a window.",
            "parameters": {
                "type": "object",
                "properties": {
                    "sensor_id": {"type": "string", "enum": SYNTHETIC_SENSORS},
                    "hours": {"type": "integer", "minimum": 1, "default": 24},
                },
                "required": ["sensor_id"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "compute_correlation",
            "description": "Pearson correlation between two sensors over a window.",
            "parameters": {
                "type": "object",
                "properties": {
                    "sensor_a": {"type": "string", "enum": SYNTHETIC_SENSORS},
                    "sensor_b": {"type": "string", "enum": SYNTHETIC_SENSORS},
                    "hours": {"type": "integer", "minimum": 1, "default": 48},
                },
                "required": ["sensor_a", "sensor_b"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "detect_anomalies",
            "description": "Flag points whose z-score exceeds a threshold.",
            "parameters": {
                "type": "object",
                "properties": {
                    "sensor_id": {"type": "string", "enum": SYNTHETIC_SENSORS},
                    "hours": {"type": "integer", "minimum": 1, "default": 48},
                    "z_threshold": {"type": "number", "default": 2.5},
                },
                "required": ["sensor_id"],
            },
        },
    },
]

TOOL_REGISTRY: dict[str, Callable[..., dict[str, Any]]] = {
    "query_sensor_data": query_sensor_data,
    "aggregate_metrics": aggregate_metrics,
    "compute_correlation": compute_correlation,
    "detect_anomalies": detect_anomalies,
    "render_summary": render_summary,
}


# --------------------------------------------------------------------------- #
# Mock agents (no real LLM call — illustrates the orchestration shape)
# --------------------------------------------------------------------------- #

@dataclass
class MockPlannerAgent:
    """Stand-in for an LLM planner. In production this would call Azure OpenAI."""

    def plan(self, question: str) -> list[dict[str, Any]]:
        """Return a (mocked) deterministic plan of tool calls for a question.

        A real planner agent would let the LLM decide which tools to call based on
        the registered TOOL_SCHEMAS. Here we hard-code a plan to keep the example
        runnable and offline.
        """
        q = question.lower()
        if "yield" in q and ("temp" in q or "why" in q):
            return [
                {"tool": "aggregate_metrics", "args": {"sensor_id": "yield_pct", "hours": 48}},
                {"tool": "compute_correlation",
                 "args": {"sensor_a": "yield_pct", "sensor_b": "reactor_temp_c", "hours": 48}},
                {"tool": "detect_anomalies", "args": {"sensor_id": "yield_pct", "hours": 48}},
            ]
        return [{"tool": "aggregate_metrics", "args": {"sensor_id": "yield_pct", "hours": 24}}]


@dataclass
class MockOrchestrator:
    registry: dict[str, Callable[..., dict[str, Any]]] = field(default_factory=lambda: TOOL_REGISTRY)

    def run(self, question: str) -> dict[str, Any]:
        planner = MockPlannerAgent()
        plan = planner.plan(question)
        findings: dict[str, Any] = {}
        for step in plan:
            tool = self.registry[step["tool"]]
            findings[step["tool"]] = tool(**step["args"])
        summary = self.registry["render_summary"](
            {k: (v.get("summary") or v) for k, v in findings.items()}
        )
        return {"question": question, "plan": plan, "findings": findings, "summary": summary}


if __name__ == "__main__":
    import json

    demo = MockOrchestrator().run("Why did yield drop relative to reactor temp last week?")
    print(json.dumps(demo, indent=2, ensure_ascii=False))
