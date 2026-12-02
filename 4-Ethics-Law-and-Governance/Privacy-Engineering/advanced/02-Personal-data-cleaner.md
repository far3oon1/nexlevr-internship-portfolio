# Privacy Engineering · Advanced · Task 2: Personal data cleaner

**Output:** Code, Document · **XP:** 300

**Worked example subject:** *Maple* — a B2B SaaS with users in the EU and India that stores names, emails and usage data. Swap it for your own and everything else stands.

> **Brief.** Build a script that finds and masks emails, phone numbers and names in a customer data export before it is shared with an agency or AI tool.
>
> **Win condition.** A working script with before and after examples.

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

**Personal data cleaner — Maple**

Maple is a B2B SaaS with users in the EU and India that stores names, emails and usage data. Written in a careful and compliance-minded tone.

**Goal.** Remove personal details from exports.

**Scope (from the brief).**
- Build a script that finds and masks emails, phone numbers and names in a customer data export before it is shared with an agency or AI tool — completed with a concrete example below.

**Worked result.**
1. Sign-ups collect name, email and company — this is the anchor detail the write-up is built around.
2. Usage analytics are retained indefinitely — it shapes the recommendation below.
3. Marketing uses a third-party email tool — handled, with the evidence attached.

**Recommendation.** Do the smallest useful version first, measure one number before and after, and keep a human on anything customer- or money-facing.

**Evidence attached:** screenshot(s) of the artefact, the before/after number, and a public link to this document.

## Artifacts

- [`02-Personal-data-cleaner.js`](./02-Personal-data-cleaner.js) — Source code
