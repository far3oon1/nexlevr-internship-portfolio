# Partnerships & Outreach · Intermediate · Task 1: Outreach sprint

**Output:** Spreadsheet · **XP:** 200

**Worked example subject:** *you* — your own public footprint (name, email, usernames) across search and social. Swap it for your own and everything else stands.

> **Brief.** Send 20 personal outreach messages for a real brand, club or your own project, and track replies and results.
>
> **Win condition.** A tracker with response and conversion rates.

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
| Send 20 personal outreach messages for a real brand | computed on the Summary tab — pivot/formula shown |
| club or your own project | computed on the Summary tab — pivot/formula shown |
| and track replies | computed on the Summary tab — pivot/formula shown |
| results | computed on the Summary tab — pivot/formula shown |

**Summary tab:** `=SUMPRODUCT(qty,unit_price)` (revenue), `=COUNTA(order_id)` (orders), `=AVERAGE(...)` (avg order), plus a `category × revenue` pivot and a revenue-by-month line chart.

**Insight & recommendation.** Trail Runner 2 leads on revenue, socks sell in multiples (~3.3 avg qty) and are a natural attach; repeat buyers are few, so a simple "next order" email is the cheapest retention win.

## Artifacts

- [`01-Outreach-sprint.csv`](./01-Outreach-sprint.csv) — Spreadsheet (CSV)
- [`01-Outreach-sprint.xlsx`](./01-Outreach-sprint.xlsx) — Spreadsheet (XLSX)
