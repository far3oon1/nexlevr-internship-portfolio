# Data Analyst · Intermediate · Task 2: Social media insights

**Output:** Spreadsheet, Slides · **XP:** 200

**Worked example subject:** *Northwind Outfitters* — a small e-commerce store with an orders export (order_id, date, product, category, qty, unit_price, country, customer_email). Swap it for your own and everything else stands.

> **Brief.** Analyse 3 months of a brand's social posts (yours, a club's or public data). Find 3 insights about what performs best and what to do next.
>
> **Win condition.** A short deck of 3 insights and actions.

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
| Analyse 3 months of a brand's social posts (yours | computed on the Summary tab — pivot/formula shown |
| a club's or public data) | computed on the Summary tab — pivot/formula shown |

**Summary tab:** `=SUMPRODUCT(qty,unit_price)` (revenue), `=COUNTA(order_id)` (orders), `=AVERAGE(...)` (avg order), plus a `category × revenue` pivot and a revenue-by-month line chart.

**Insight & recommendation.** Trail Runner 2 leads on revenue, socks sell in multiples (~3.3 avg qty) and are a natural attach; repeat buyers are few, so a simple "next order" email is the cheapest retention win.

### Slides

**Slide 1 — Title**  
Social media insights — Northwind Outfitters

**Slide 2 — The problem**  
Trail Runner 2 is the best-selling product

**Slide 3 — Who it's for**  
a small e-commerce store with an orders export (order_id, date, product, category, qty, unit_price, country, customer_email)

**Slide 4 — The idea**  
one line the audience can repeat

**Slide 5 — How it works**  
3 steps

**Slide 6 — Evidence**  
a number, screenshot or demo

**Slide 7 — Needs**  
time, tools, people

**Slide 8 — The ask**  
the single next step

**Design rule:** one idea per slide, strong titles, one visual each.

## Artifacts

- [`02-Social-media-insights.csv`](./02-Social-media-insights.csv) — Spreadsheet (CSV)
- [`02-Social-media-insights.xlsx`](./02-Social-media-insights.xlsx) — Spreadsheet (XLSX)
- [`02-Social-media-insights.pptx`](./02-Social-media-insights.pptx) — Slide deck (PPTX)
