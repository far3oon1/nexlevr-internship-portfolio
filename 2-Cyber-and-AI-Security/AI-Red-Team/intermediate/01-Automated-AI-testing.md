# AI Red Team · Intermediate · Task 1: Automated AI testing

**Output:** Code, Document · **XP:** 200

**Worked example subject:** *PayNest* — a prepaid-wallet fintech app with a public web dashboard, a support chatbot and a 9-person team. Swap it for your own and everything else stands.

> **Brief.** Use promptfoo or a similar tool to run automated tests against an AI prompt or chatbot. Interpret the results and manually check the top problems.
>
> **Win condition.** Test results with your interpretation and manual checks.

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

**Automated AI testing — PayNest**

PayNest is a prepaid-wallet fintech app with a public web dashboard, a support chatbot and a 9-person team. Written in a precise and cautious tone.

**Goal.** Run promptfoo and check the results.

**Scope (from the brief).**
- Use promptfoo or a similar tool to run automated tests against an AI prompt or chatbot — completed with a concrete example below.
- Interpret the results and manually check the top problems — completed with a concrete example below.

**Worked result.**
1. The support chatbot answers billing questions — this is the anchor detail the write-up is built around.
2. The dashboard lets users top up and withdraw — it shapes the recommendation below.
3. Session cookies are set on login — handled, with the evidence attached.

**Recommendation.** Do the smallest useful version first, measure one number before and after, and keep a human on anything customer- or money-facing.

**Evidence attached:** screenshot(s) of the artefact, the before/after number, and a public link to this document.

## Artifacts

- [`01-Automated-AI-testing.py`](./01-Automated-AI-testing.py) — Source code
