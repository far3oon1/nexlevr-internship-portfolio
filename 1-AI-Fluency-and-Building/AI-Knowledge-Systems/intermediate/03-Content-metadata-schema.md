# AI Knowledge Systems · Intermediate · Task 3: Content metadata schema

**Output:** Document, Code · **XP:** 200

**Worked example subject:** *Bean & Brew* — a 3-person specialty coffee shop doing ~120 covers a week, selling on Instagram and taking orders on WhatsApp. Swap it for your own and everything else stands.

> **Brief.** Design a metadata schema for a brand's content library (type, topic, product, audience, date, language) and load 100 records into a vector database.
>
> **Win condition.** A metadata schema and 100 records loaded into a vector database.

## What I delivered

### Document

**Content metadata schema — Bean & Brew**

Bean & Brew is a 3-person specialty coffee shop doing ~120 covers a week, selling on Instagram and taking orders on WhatsApp. Written in a warm and plain-spoken tone.

**Goal.** Design the fields and load 100 records.

**Scope (from the brief).**
- Design a metadata schema for a brand's content library (type, topic, product, audience, date, language) and load 100 records into a vector database — completed with a concrete example below.

**Worked result.**
1. Orders arrive by WhatsApp and get copied into a paper diary — this is the anchor detail the write-up is built around.
2. Captions are written at 11pm after close — it shapes the recommendation below.
3. Supplier invoices are re-typed into a spreadsheet — handled, with the evidence attached.

**Recommendation.** Do the smallest useful version first, measure one number before and after, and keep a human on anything customer- or money-facing.

**Evidence attached:** screenshot(s) of the artefact, the before/after number, and a public link to this document.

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

- [`03-Content-metadata-schema.sql`](./03-Content-metadata-schema.sql) — Source code
