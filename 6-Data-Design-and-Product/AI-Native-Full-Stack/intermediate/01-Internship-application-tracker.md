# AI-Native Full Stack · Intermediate · Task 1: Internship application tracker

**Output:** Code · **XP:** 200

**Worked example subject:** *Nexlevr* — a free proof-of-work internship platform for students that partners with colleges, clubs and NGOs. Swap it for your own and everything else stands.

> **Brief.** Build a Nexlevr internship application tracker: a form, a database and an admin view that lists applications by domain.
>
> **Win condition.** A deployed app where a new application shows up in the admin list.

## What I delivered

### Code

**Repo:** `nexlevr-build` — README, `.env.example`, `src/`, `tests/`.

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

- [`01-Internship-application-tracker.sql`](./01-Internship-application-tracker.sql) — Source code
