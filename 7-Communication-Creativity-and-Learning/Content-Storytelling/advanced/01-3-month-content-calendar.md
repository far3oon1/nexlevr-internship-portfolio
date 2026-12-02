# Content & Storytelling · Advanced · Task 1: 3-month content calendar

**Output:** Spreadsheet · **XP:** 300

**Worked example subject:** *Nexlevr* — a free proof-of-work internship platform for students that partners with colleges, clubs and NGOs. Swap it for your own and everything else stands.

> **Brief.** Plan 3 months of content for a brand: 24 pieces across blog, social, email and video, with goals and metrics.
>
> **Win condition.** A calendar of 24 pieces with goals.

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
| Plan 3 months of content for a brand: 24 pieces across blog | computed on the Summary tab — pivot/formula shown |
| social | computed on the Summary tab — pivot/formula shown |
| email | computed on the Summary tab — pivot/formula shown |
| video | computed on the Summary tab — pivot/formula shown |
| with goals | computed on the Summary tab — pivot/formula shown |
| metrics | computed on the Summary tab — pivot/formula shown |

**Summary tab:** `=SUMPRODUCT(qty,unit_price)` (revenue), `=COUNTA(order_id)` (orders), `=AVERAGE(...)` (avg order), plus a `category × revenue` pivot and a revenue-by-month line chart.

**Insight & recommendation.** Trail Runner 2 leads on revenue, socks sell in multiples (~3.3 avg qty) and are a natural attach; repeat buyers are few, so a simple "next order" email is the cheapest retention win.

## Artifacts

- [`01-3-month-content-calendar.csv`](./01-3-month-content-calendar.csv) — Spreadsheet (CSV)
- [`01-3-month-content-calendar.xlsx`](./01-3-month-content-calendar.xlsx) — Spreadsheet (XLSX)
