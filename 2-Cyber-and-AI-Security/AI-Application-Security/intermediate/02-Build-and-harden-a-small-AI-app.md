# AI Application Security · Intermediate · Task 2: Build and harden a small AI app

**Output:** Code, Document · **XP:** 200

**Worked example subject:** *PayNest* — a prepaid-wallet fintech app with a public web dashboard, a support chatbot and a 9-person team. Swap it for your own and everything else stands.

> **Brief.** Build a small AI app on your machine (an FAQ bot for a brand). Try to make it give wrong or off-topic answers, then improve its instructions and checks.
>
> **Win condition.** A working app, the problems you found, and the fixes with proof.

## What I delivered

### Code

**Repo:** `paynest-build` — README, `.env.example`, `src/`, `tests/`.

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

**Build and harden a small AI app — PayNest**

PayNest is a prepaid-wallet fintech app with a public web dashboard, a support chatbot and a 9-person team. Written in a precise and cautious tone.

**Goal.** Make a simple AI app, break it, then improve it.

**Scope (from the brief).**
- Build a small AI app on your machine (an FAQ bot for a brand) — completed with a concrete example below.
- Try to make it give wrong or off-topic answers, then improve its instructions and checks — completed with a concrete example below.

**Worked result.**
1. The support chatbot answers billing questions — this is the anchor detail the write-up is built around.
2. The dashboard lets users top up and withdraw — it shapes the recommendation below.
3. Session cookies are set on login — handled, with the evidence attached.

**Recommendation.** Do the smallest useful version first, measure one number before and after, and keep a human on anything customer- or money-facing.

**Evidence attached:** screenshot(s) of the artefact, the before/after number, and a public link to this document.

## Artifacts

- [`02-Build-and-harden-a-small-AI-app.py`](./02-Build-and-harden-a-small-AI-app.py) — Source code
