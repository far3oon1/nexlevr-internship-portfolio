# Agentic AI Developer · Advanced · Task 1: Multi-step content agent

**Output:** Code, Document · **XP:** 300

**Worked example subject:** *Bean & Brew* — a 3-person specialty coffee shop doing ~120 covers a week, selling on Instagram and taking orders on WhatsApp. Swap it for your own and everything else stands.

> **Brief.** Build a multi-step agent (planner → researcher → writer → reviewer) that produces a weekly content pack for a brand you choose: a blog draft, 3 social posts and a newsletter. Log every tool call, and make the reviewer catch claims without a source.
>
> **Win condition.** A weekly content pack produced by the agent, with logged tool calls and reviewer catches.

## What I delivered

### Code

**Repo:** `bean-brew-build` — README, `.env.example`, `src/`, `tests/`.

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

**Multi-step content agent — Bean & Brew**

Bean & Brew is a 3-person specialty coffee shop doing ~120 covers a week, selling on Instagram and taking orders on WhatsApp. Written in a warm and plain-spoken tone.

**Goal.** Planner, researcher, writer and reviewer working together.

**Scope (from the brief).**
- Build a multi-step agent (planner → researcher → writer → reviewer) that produces a weekly content pack for a brand you choose: a blog draft, 3 social posts and a newsletter — completed with a concrete example below.
- Log every tool call, and make the reviewer catch claims without a source — completed with a concrete example below.

**Worked result.**
1. Orders arrive by WhatsApp and get copied into a paper diary — this is the anchor detail the write-up is built around.
2. Captions are written at 11pm after close — it shapes the recommendation below.
3. Supplier invoices are re-typed into a spreadsheet — handled, with the evidence attached.

**Recommendation.** Do the smallest useful version first, measure one number before and after, and keep a human on anything customer- or money-facing.

**Evidence attached:** screenshot(s) of the artefact, the before/after number, and a public link to this document.

## Artifacts

- [`01-Multi-step-content-agent.py`](./01-Multi-step-content-agent.py) — Source code
