# Agentic AI Developer · Intermediate · Task 2: Add guardrails to your agent

**Output:** Code · **XP:** 200

**Worked example subject:** *Bean & Brew* — a 3-person specialty coffee shop doing ~120 covers a week, selling on Instagram and taking orders on WhatsApp. Swap it for your own and everything else stands.

> **Brief.** Add guardrails to your agent: a step limit, an allowed-tool list, a cost cap, and a human approval step before it posts, sends or publishes anything.
>
> **Win condition.** Your agent with all 4 guardrails working and a short demo of each.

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

## Artifacts

- [`02-Add-guardrails-to-your-agent.py`](./02-Add-guardrails-to-your-agent.py) — Source code
