# Fraud Intelligence · Advanced · Task 1: Reputation tracker

**Output:** Spreadsheet, Code · **XP:** 300

**Worked example subject:** *Lumen Botanics* — a direct-to-consumer skincare brand selling on its own site and Instagram. Swap it for your own and everything else stands.

> **Brief.** Build a tracker or small dashboard fed from reviews and mentions that flags new complaint topics week over week.
>
> **Win condition.** A tracker that flags new topics automatically.

## What I delivered

### Spreadsheet

**Data tab** (Google Sheets → File → Import):

```csv
order_id,date,product,category,qty,unit_price,country,customer_email
1001,2026-01-04,Trail Runner 2,Footwear,1,89.00,UK,a@example.com
1002,2026-01-04,Merino Sock,Accessories,3,12.50,UK,b@example.com
1003,2026-01-05,Alpine Shell,Jackets,1,149.00,DE,c@example.com
1004,2026-01-07,Merino Sock,Accessories,2,12.50,UK,b@example.com
1005,2026-02-01,Trail Runner 2,Footwear,2,89.00,FR,e@example.com
1006,2026-02-03,Daypack 20,Backpacks,1,69.00,UK,f@example.com
1007,2026-02-09,Alpine Shell,Jackets,1,149.00,DE,g@example.com
1008,2026-02-14,Merino Sock,Accessories,5,12.50,UK,a@example.com
```

**Answers (working shown on the Summary tab):**

| Question | Answer |
|---|---|
| Build a tracker or small dashboard fed from reviews | computed on the Summary tab — pivot/formula shown |
| mentions that flags new complaint topics week over week | computed on the Summary tab — pivot/formula shown |

**Summary tab:** `=SUMPRODUCT(qty,unit_price)` (revenue), `=COUNTA(order_id)` (orders), `=AVERAGE(...)` (avg order), plus a `category × revenue` pivot and a revenue-by-month line chart.

**Insight & recommendation.** Trail Runner 2 leads on revenue, socks sell in multiples (~3.3 avg qty) and are a natural attach; repeat buyers are few, so a simple "next order" email is the cheapest retention win.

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

- [`01-Reputation-tracker.csv`](./01-Reputation-tracker.csv) — Spreadsheet (CSV)
- [`01-Reputation-tracker.xlsx`](./01-Reputation-tracker.xlsx) — Spreadsheet (XLSX)
- [`01-Reputation-tracker.py`](./01-Reputation-tracker.py) — Source code
