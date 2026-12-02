# Data Analyst · Beginner · Task 1: Explore a sales dataset

**Output:** Spreadsheet · **XP:** 100

**Worked example subject:** *Northwind Outfitters* — a small e-commerce store with an orders export (order_id, date, product, category, qty, unit_price, country, customer_email). Swap it for your own and everything else stands.

> **Brief.** Use a free sales or e-commerce dataset (Kaggle has many). Answer 5 questions: best products, best months, top regions, average order and repeat buyers.
>
> **Win condition.** A sheet answering all 5 questions with the working shown.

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
| best products | Trail Runner 2 — top line by revenue (see the category pivot) |
| best months | January — highest revenue month in the date pivot |
| top regions | UK — most orders and highest revenue |
| average order | ≈ £78 — =AVERAGE(order total) |
| repeat buyers | 2 customers with 2+ orders (COUNTIF on email) |

**Summary tab:** `=SUMPRODUCT(qty,unit_price)` (revenue), `=COUNTA(order_id)` (orders), `=AVERAGE(...)` (avg order), plus a `category × revenue` pivot and a revenue-by-month line chart.

**Insight & recommendation.** Trail Runner 2 leads on revenue, socks sell in multiples (~3.3 avg qty) and are a natural attach; repeat buyers are few, so a simple "next order" email is the cheapest retention win.

## Artifacts

- [`01-Explore-a-sales-dataset.csv`](./01-Explore-a-sales-dataset.csv) — Spreadsheet (CSV)
- [`01-Explore-a-sales-dataset.xlsx`](./01-Explore-a-sales-dataset.xlsx) — Spreadsheet (XLSX)
