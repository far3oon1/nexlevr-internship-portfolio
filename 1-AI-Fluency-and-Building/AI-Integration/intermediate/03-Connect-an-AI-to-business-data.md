# AI Integration · Intermediate · Task 3: Connect an AI to business data

**Output:** Code · **XP:** 200

**Worked example subject:** *Bean & Brew* — a 3-person specialty coffee shop doing ~120 covers a week, selling on Instagram and taking orders on WhatsApp. Swap it for your own and everything else stands.

> **Brief.** Wrap a business data file (a JSON or CSV menu, product list or price list) in a small FastAPI service, and connect an AI to it with function calling so it can answer customer questions.
>
> **Win condition.** A small API and a demo of the AI answering customer questions from it.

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

- [`03-Connect-an-AI-to-business-data.py`](./03-Connect-an-AI-to-business-data.py) — Source code
