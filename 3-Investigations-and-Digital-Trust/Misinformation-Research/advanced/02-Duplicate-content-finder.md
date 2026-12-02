# Misinformation Research · Advanced · Task 2: Duplicate content finder

**Output:** Code · **XP:** 300

**Worked example subject:** *Lumen Botanics* — a direct-to-consumer skincare brand selling on its own site and Instagram. Swap it for your own and everything else stands.

> **Brief.** Build a notebook or tool that finds near-duplicate posts or reviews in a dataset, useful for spotting spam or copied content.
>
> **Win condition.** A notebook or tool that groups near-duplicate content.

## What I delivered

### Code

**Repo:** `lumen-botanics-build` — README, `.env.example`, `src/`, `tests/`.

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

- [`02-Duplicate-content-finder.py`](./02-Duplicate-content-finder.py) — Source code
