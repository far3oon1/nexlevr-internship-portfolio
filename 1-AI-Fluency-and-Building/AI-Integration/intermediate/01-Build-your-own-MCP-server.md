# AI Integration · Intermediate · Task 1: Build your own MCP server

**Output:** Code · **XP:** 200

**Worked example subject:** *Bean & Brew* — a 3-person specialty coffee shop doing ~120 covers a week, selling on Instagram and taking orders on WhatsApp. Swap it for your own and everything else stands.

> **Brief.** Build an MCP server with 3 tools for a small business (for example: look up a product, check stock in a CSV, create a to-do). Publish it on GitHub with setup instructions.
>
> **Win condition.** An MCP server on GitHub with 3 tools and setup instructions.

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

- [`01-Build-your-own-MCP-server.py`](./01-Build-your-own-MCP-server.py) — Source code
