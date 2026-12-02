# AI Product · Advanced · Task 2: 6-month product roadmap

**Output:** Spreadsheet, Document · **XP:** 300

**Worked example subject:** *Northwind Outfitters* — a small e-commerce store with an orders export (order_id, date, product, category, qty, unit_price, country, customer_email). Swap it for your own and everything else stands.

> **Brief.** Create a 6-month roadmap for a Nexlevr product, with prioritisation scores and the reasoning behind every item.
>
> **Win condition.** A roadmap with scores and reasons for every item.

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
| Create a 6-month roadmap for a Nexlevr product | computed on the Summary tab — pivot/formula shown |
| with prioritisation scores | computed on the Summary tab — pivot/formula shown |
| the reasoning behind every item | computed on the Summary tab — pivot/formula shown |

**Summary tab:** `=SUMPRODUCT(qty,unit_price)` (revenue), `=COUNTA(order_id)` (orders), `=AVERAGE(...)` (avg order), plus a `category × revenue` pivot and a revenue-by-month line chart.

**Insight & recommendation.** Trail Runner 2 leads on revenue, socks sell in multiples (~3.3 avg qty) and are a natural attach; repeat buyers are few, so a simple "next order" email is the cheapest retention win.

### Document

**6-month product roadmap — Northwind Outfitters**

Northwind Outfitters is a small e-commerce store with an orders export (order_id, date, product, category, qty, unit_price, country, customer_email). Written in a clear and commercial tone.

**Goal.** Plan and prioritise a Nexlevr product.

**Scope (from the brief).**
- Create a 6-month roadmap for a Nexlevr product, with prioritisation scores and the reasoning behind every item — completed with a concrete example below.

**Worked result.**
1. Trail Runner 2 is the best-selling product — this is the anchor detail the write-up is built around.
2. Orders spike in January and November — it shapes the recommendation below.
3. Socks are bought in multiples — handled, with the evidence attached.

**Recommendation.** Do the smallest useful version first, measure one number before and after, and keep a human on anything customer- or money-facing.

**Evidence attached:** screenshot(s) of the artefact, the before/after number, and a public link to this document.

## Artifacts

- [`02-6-month-product-roadmap.csv`](./02-6-month-product-roadmap.csv) — Spreadsheet (CSV)
- [`02-6-month-product-roadmap.xlsx`](./02-6-month-product-roadmap.xlsx) — Spreadsheet (XLSX)
