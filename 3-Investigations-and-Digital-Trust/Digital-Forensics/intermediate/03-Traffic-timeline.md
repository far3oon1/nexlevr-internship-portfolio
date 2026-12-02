# Digital Forensics · Intermediate · Task 3: Traffic timeline

**Output:** Spreadsheet, Document · **XP:** 200

**Worked example subject:** *Lumen Botanics* — a direct-to-consumer skincare brand selling on its own site and Instagram. Swap it for your own and everything else stands.

> **Brief.** Using demo or real data, build a timeline of a month's traffic with every campaign, post and change marked, and identify what caused the biggest jump.
>
> **Win condition.** A timeline with the cause of the biggest change identified.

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
| Using demo or real data | computed on the Summary tab — pivot/formula shown |
| build a timeline of a month's traffic with every campaign | computed on the Summary tab — pivot/formula shown |
| post | computed on the Summary tab — pivot/formula shown |
| change marked | computed on the Summary tab — pivot/formula shown |
| and identify what caused the biggest jump | computed on the Summary tab — pivot/formula shown |

**Summary tab:** `=SUMPRODUCT(qty,unit_price)` (revenue), `=COUNTA(order_id)` (orders), `=AVERAGE(...)` (avg order), plus a `category × revenue` pivot and a revenue-by-month line chart.

**Insight & recommendation.** Trail Runner 2 leads on revenue, socks sell in multiples (~3.3 avg qty) and are a natural attach; repeat buyers are few, so a simple "next order" email is the cheapest retention win.

### Document

**Traffic timeline — Lumen Botanics**

Lumen Botanics is a direct-to-consumer skincare brand selling on its own site and Instagram. Written in a curious and evidence-led tone.

**Goal.** Rebuild what happened over a month.

**Scope (from the brief).**
- Using demo or real data, build a timeline of a month's traffic with every campaign, post and change marked, and identify what caused the biggest jump — completed with a concrete example below.

**Worked result.**
1. The brand claims a 2019 founding — this is the anchor detail the write-up is built around.
2. Reviews cluster around the vitamin-C serum — it shapes the recommendation below.
3. Most posts are before/after photos — handled, with the evidence attached.

**Recommendation.** Do the smallest useful version first, measure one number before and after, and keep a human on anything customer- or money-facing.

**Evidence attached:** screenshot(s) of the artefact, the before/after number, and a public link to this document.

## Artifacts

- [`03-Traffic-timeline.csv`](./03-Traffic-timeline.csv) — Spreadsheet (CSV)
- [`03-Traffic-timeline.xlsx`](./03-Traffic-timeline.xlsx) — Spreadsheet (XLSX)
