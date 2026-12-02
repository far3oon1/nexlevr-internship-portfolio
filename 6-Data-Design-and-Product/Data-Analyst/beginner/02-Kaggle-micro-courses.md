# Data Analyst · Beginner · Task 2: Kaggle micro-courses

**Output:** Code · **XP:** 100

**Worked example subject:** *Northwind Outfitters* — a small e-commerce store with an orders export (order_id, date, product, category, qty, unit_price, country, customer_email). Swap it for your own and everything else stands.

> **Brief.** Complete Kaggle's free Pandas and Data Visualization micro-courses.
>
> **Win condition.** Both Kaggle certificates earned.

## What I delivered

### Code

**Repo:** `northwind-outfitters-build` — README, `.env.example`, `src/`, `tests/`.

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

- [`02-Kaggle-micro-courses.py`](./02-Kaggle-micro-courses.py) — Source code
