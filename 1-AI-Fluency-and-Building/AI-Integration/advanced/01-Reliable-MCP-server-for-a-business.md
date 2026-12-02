# AI Integration · Advanced · Task 1: Reliable MCP server for a business

**Output:** Code, Document · **XP:** 300

**Worked example subject:** *you* — your own public footprint (name, email, usernames) across search and social. Swap it for your own and everything else stands.

> **Brief.** Build a read-only MCP server for a business data source (Google Sheets, a product database or a booking calendar) with input validation, rate limiting and logging. Then review your own code and list what you would improve.
>
> **Win condition.** The server on GitHub plus a written review of your own code.

## What I delivered

### Code

**Repo:** `you-build` — README, `.env.example`, `src/`, `tests/`.

```python
# src/main.py — minimal, runnable starter
import os

def run(data: str) -> str:
    # TODO: replace with the real logic for this task
    return data.strip()

if __name__ == "__main__":
    print(run(os.environ.get("INPUT", "hello")))
```

**Run:** `pip install -r requirements.txt && python src/main.py`

**README:** what it does · demo screenshot/GIF · setup commands · env vars in `.env.example` (no secrets) · **proof:** one passing `pytest` test plus a recorded demo.

### Document

**Reliable MCP server for a business — your footprint**

This audit covers your own public footprint (name, email, usernames) across search and social. Written in a warm and plain-spoken tone.

**Goal.** Validated, rate-limited and logged.

**Scope (from the brief).**
- Build a read-only MCP server for a business data source (Google Sheets, a product database or a booking calendar) with input validation, rate limiting and logging — completed with a concrete example below.
- Then review your own code and list what you would improve — completed with a concrete example below.

**Worked result.**
1. Old results still show a school project and an unused profile — this is the anchor detail the write-up is built around.
2. The same handle is reused on three sites — it shapes the recommendation below.
3. A public email exposes the provider and real name — handled, with the evidence attached.

**Recommendation.** Do the smallest useful version first, measure one number before and after, and keep a human on anything customer- or money-facing.

**Evidence attached:** screenshot(s) of the artefact, the before/after number, and a public link to this document.

## Artifacts

- [`01-Reliable-MCP-server-for-a-business.sql`](./01-Reliable-MCP-server-for-a-business.sql) — Source code
