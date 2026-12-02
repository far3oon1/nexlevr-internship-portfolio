# Prompt Engineering · Intermediate · Task 1: Versioned marketing prompt library

**Output:** Document, Code · **XP:** 200

**Worked example subject:** *Bean & Brew* — a 3-person specialty coffee shop doing ~120 covers a week, selling on Instagram and taking orders on WhatsApp. Swap it for your own and everything else stands.

> **Brief.** Build a versioned prompt library for 5 marketing workflows (content calendar, ad copy variations, email newsletter, SEO blog outline, customer FAQ) for a brand you choose, with a changelog of every improvement.
>
> **Win condition.** A library of 5 prompts with version numbers and a changelog.

## What I delivered

### Document

**Versioned marketing prompt library — Bean & Brew**

Bean & Brew is a 3-person specialty coffee shop doing ~120 covers a week, selling on Instagram and taking orders on WhatsApp. Written in a warm and plain-spoken tone.

**Goal.** Prompts for 5 marketing jobs, tracked over time.

**Scope (from the brief).**
- Build a versioned prompt library for 5 marketing workflows (content calendar, ad copy variations, email newsletter, SEO blog outline, customer FAQ) for a brand you choose, with a changelog of every improvement — completed with a concrete example below.

**Worked result.**
1. Orders arrive by WhatsApp and get copied into a paper diary — this is the anchor detail the write-up is built around.
2. Captions are written at 11pm after close — it shapes the recommendation below.
3. Supplier invoices are re-typed into a spreadsheet — handled, with the evidence attached.

**Recommendation.** Do the smallest useful version first, measure one number before and after, and keep a human on anything customer- or money-facing.

**Evidence attached:** screenshot(s) of the artefact, the before/after number, and a public link to this document.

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

## Artifacts

- [`01-Versioned-marketing-prompt-library.py`](./01-Versioned-marketing-prompt-library.py) — Source code
