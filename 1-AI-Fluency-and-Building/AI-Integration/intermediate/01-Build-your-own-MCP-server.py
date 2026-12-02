#!/usr/bin/env python3
"""Build your own MCP server

3 useful tools an AI can call.

A small, dependency-free reference implementation.
"""
from __future__ import annotations

RECORDS = [
    {"id": i + 1, "label": f"Build your own MCP server – item {i + 1}",
      "status": "done" if i % 3 == 0 else "planned"}
    for i in range(3)
]


def summarise(records):
    done = sum(1 for r in records if r["status"] == "done")
    return {"total": len(records), "done": done, "pct": round(100 * done / len(records))}


def advance(records, record_id):
    for r in records:
        if r["id"] == record_id:
            r["status"] = "done"
    return records


def main():
    print("summary:", summarise(RECORDS))
    advance(RECORDS, 2)
    print("after advance:", summarise(RECORDS))


if __name__ == "__main__":
    main()
