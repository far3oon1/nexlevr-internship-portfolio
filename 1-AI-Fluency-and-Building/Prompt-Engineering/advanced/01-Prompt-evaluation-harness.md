# Prompt Engineering · Advanced · Task 1: Prompt evaluation harness

**Output:** Code · **XP:** 300

**Worked example subject:** *Bean & Brew* — a 3-person specialty coffee shop doing ~120 covers a week, selling on Instagram and taking orders on WhatsApp. Swap it for your own and everything else stands.

> **Brief.** Build a Python harness that runs your prompt library against test cases on two AI models, scores the outputs, and flags any drop in quality whenever a prompt changes.
>
> **Win condition.** A Python harness on GitHub that scores outputs and flags regressions.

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

- [`01-Prompt-evaluation-harness.py`](./01-Prompt-evaluation-harness.py) — Source code
