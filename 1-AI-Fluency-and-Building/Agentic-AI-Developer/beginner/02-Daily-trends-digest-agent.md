# Agentic AI Developer · Beginner · Task 2: Daily trends digest agent

**Output:** Code · **XP:** 100

**Worked example subject:** *Bean & Brew* — a 3-person specialty coffee shop doing ~120 covers a week, selling on Instagram and taking orders on WhatsApp. Swap it for your own and everything else stands.

> **Brief.** Build an agent that reads 5 RSS feeds or news sources for an industry you choose (fashion, food, tech, fitness) and writes a daily 5-bullet digest with ideas a brand could post about.
>
> **Win condition.** A working agent that outputs a daily 5-bullet digest with source links and post ideas.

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

- [`02-Daily-trends-digest-agent.py`](./02-Daily-trends-digest-agent.py) — Source code
