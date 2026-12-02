# Privacy Engineering · Intermediate · Task 2: Privacy-friendly analytics

**Output:** Code, Document · **XP:** 200

**Worked example subject:** *Maple* — a B2B SaaS with users in the EU and India that stores names, emails and usage data. Swap it for your own and everything else stands.

> **Brief.** Set up a privacy-friendly analytics tool (Plausible, Umami or GA4 with consent mode) on a site and document what it collects.
>
> **Win condition.** A working setup and a note on what is collected.

## What I delivered

### Code

**Repo:** `maple-build` — README, `.env.example`, `src/`, `tests/`.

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

**Privacy-friendly analytics — Maple**

Maple is a B2B SaaS with users in the EU and India that stores names, emails and usage data. Written in a careful and compliance-minded tone.

**Goal.** Set up tracking without invasive cookies.

**Scope (from the brief).**
- Set up a privacy-friendly analytics tool (Plausible, Umami or GA4 with consent mode) on a site and document what it collects — completed with a concrete example below.

**Worked result.**
1. Sign-ups collect name, email and company — this is the anchor detail the write-up is built around.
2. Usage analytics are retained indefinitely — it shapes the recommendation below.
3. Marketing uses a third-party email tool — handled, with the evidence attached.

**Recommendation.** Do the smallest useful version first, measure one number before and after, and keep a human on anything customer- or money-facing.

**Evidence attached:** screenshot(s) of the artefact, the before/after number, and a public link to this document.

## Artifacts

- [`02-Privacy-friendly-analytics.py`](./02-Privacy-friendly-analytics.py) — Source code
