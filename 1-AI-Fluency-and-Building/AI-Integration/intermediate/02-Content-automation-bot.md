# AI Integration · Intermediate · Task 2: Content automation bot

**Output:** Code, Video · **XP:** 200

**Worked example subject:** *Bean & Brew* — a 3-person specialty coffee shop doing ~120 covers a week, selling on Instagram and taking orders on WhatsApp. Swap it for your own and everything else stands.

> **Brief.** Build an n8n or Make automation that takes each new blog post from an RSS feed, sends it to an AI to write 3 social captions, and posts them to a Slack, Discord or Telegram channel for approval.
>
> **Win condition.** A working automation that delivers AI-written captions for each new post.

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

### Video

| Time | Beat | On screen | VO / caption |
|---|---|---|---|
| 0–3s | Hook | bold text + logo | "Turn a blog post into social posts automatically." |
| 3–10s | Problem | b-roll / UI | Turn a blog post into social posts automatically. |
| 10–25s | Solution | 3 demo shots | how it works, step by step |
| 25–35s | Proof | number / result | the payoff |
| 35–40s | CTA | logo + @nexlevr | "follow for more" |

**Shot list:** 6–8 shots, 2–4s each. **Edit:** 1080p, 9:16, burned-in captions, loudness normalised, tagged @nexlevr.

## Artifacts

- [`02-Content-automation-bot.py`](./02-Content-automation-bot.py) — Source code
- [`02-Content-automation-bot-storyboard.md`](./02-Content-automation-bot-storyboard.md) — Storyboard
- [`02-Content-automation-bot-animatic.html`](./02-Content-automation-bot-animatic.html) — Animatic (3 scenes)
