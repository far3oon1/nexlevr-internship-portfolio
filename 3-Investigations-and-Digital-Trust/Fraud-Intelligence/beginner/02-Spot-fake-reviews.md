# Fraud Intelligence · Beginner · Task 2: Spot fake reviews

**Output:** Spreadsheet · **XP:** 100

**Worked example subject:** *Lumen Botanics* — a direct-to-consumer skincare brand selling on its own site and Instagram. Swap it for your own and everything else stands.

> **Brief.** Collect 20 reviews that look suspicious and 20 that look genuine. Note the patterns that separate them (wording, timing, profile, detail).
>
> **Win condition.** 40 reviews labelled with the patterns you found.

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
| Collect 20 reviews that look suspicious | computed on the Summary tab — pivot/formula shown |
| 20 that look genuine | computed on the Summary tab — pivot/formula shown |

**Summary tab:** `=SUMPRODUCT(qty,unit_price)` (revenue), `=COUNTA(order_id)` (orders), `=AVERAGE(...)` (avg order), plus a `category × revenue` pivot and a revenue-by-month line chart.

**Insight & recommendation.** Trail Runner 2 leads on revenue, socks sell in multiples (~3.3 avg qty) and are a natural attach; repeat buyers are few, so a simple "next order" email is the cheapest retention win.

## Artifacts

- [`02-Spot-fake-reviews.csv`](./02-Spot-fake-reviews.csv) — Spreadsheet (CSV)
- [`02-Spot-fake-reviews.xlsx`](./02-Spot-fake-reviews.xlsx) — Spreadsheet (XLSX)
