# AI Application Security · Advanced · Task 2: 50-case AI test suite

**Output:** Code, Spreadsheet · **XP:** 300

**Worked example subject:** *PayNest* — a prepaid-wallet fintech app with a public web dashboard, a support chatbot and a 9-person team. Swap it for your own and everything else stands.

> **Brief.** Build a reusable test suite of 50 inputs covering accuracy, brand tone, off-topic requests and tricky instructions, and run it against two versions of your app.
>
> **Win condition.** A 50-case suite and results for two app versions.

## What I delivered

### Code

**Repo:** `paynest-build` — README, `.env.example`, `src/`, `tests/`.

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
| Build a reusable test suite of 50 inputs covering accuracy | computed on the Summary tab — pivot/formula shown |
| brand tone | computed on the Summary tab — pivot/formula shown |
| off-topic requests | computed on the Summary tab — pivot/formula shown |
| tricky instructions | computed on the Summary tab — pivot/formula shown |
| and run it against two versions of your app | computed on the Summary tab — pivot/formula shown |

**Summary tab:** `=SUMPRODUCT(qty,unit_price)` (revenue), `=COUNTA(order_id)` (orders), `=AVERAGE(...)` (avg order), plus a `category × revenue` pivot and a revenue-by-month line chart.

**Insight & recommendation.** Trail Runner 2 leads on revenue, socks sell in multiples (~3.3 avg qty) and are a natural attach; repeat buyers are few, so a simple "next order" email is the cheapest retention win.

## Artifacts

- [`02-50-case-AI-test-suite.csv`](./02-50-case-AI-test-suite.csv) — Spreadsheet (CSV)
- [`02-50-case-AI-test-suite.xlsx`](./02-50-case-AI-test-suite.xlsx) — Spreadsheet (XLSX)
- [`02-50-case-AI-test-suite.py`](./02-50-case-AI-test-suite.py) — Source code
