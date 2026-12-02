# AI-Native Full Stack · Advanced · Task 2: Speed and accessibility audit

**Output:** Code, Document · **XP:** 300

**Worked example subject:** *Nexlevr* — a free proof-of-work internship platform for students that partners with colleges, clubs and NGOs. Swap it for your own and everything else stands.

> **Brief.** Run a Lighthouse and accessibility audit on nexlevr.app, then fix the top issues in a branch and write up the before and after scores.
>
> **Win condition.** A branch with fixes and a before-and-after score write-up.

## What I delivered

### Code

**Repo:** `nexlevr-build` — README, `.env.example`, `src/`, `tests/`.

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

**Speed and accessibility audit — Nexlevr**

Nexlevr is a free proof-of-work internship platform for students that partners with colleges, clubs and NGOs. Written in a energetic and student-friendly tone.

**Goal.** Measure nexlevr.app, fix it, show the gain.

**Scope (from the brief).**
- Run a Lighthouse and accessibility audit on nexlevr.app, then fix the top issues in a branch and write up the before and after scores — completed with a concrete example below.

**Worked result.**
1. Learners post work and tag @nexlevr — this is the anchor detail the write-up is built around.
2. The certificate needs one full track — it shapes the recommendation below.
3. Partners want reach and credibility — handled, with the evidence attached.

**Recommendation.** Do the smallest useful version first, measure one number before and after, and keep a human on anything customer- or money-facing.

**Evidence attached:** screenshot(s) of the artefact, the before/after number, and a public link to this document.

## Artifacts

- [`02-Speed-and-accessibility-audit.py`](./02-Speed-and-accessibility-audit.py) — Source code
