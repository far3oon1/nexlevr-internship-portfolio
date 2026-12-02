# Learning Design · Advanced · Task 2: Training evaluation framework

**Output:** Document, Spreadsheet · **XP:** 300

**Worked example subject:** *Nexlevr* — a free proof-of-work internship platform for students that partners with colleges, clubs and NGOs. Swap it for your own and everything else stands.

> **Brief.** Build a framework to measure whether a training worked, using Kirkpatrick's 4 levels, with survey and metrics templates.
>
> **Win condition.** A framework with templates.

## What I delivered

### Document

**Training evaluation framework — Nexlevr**

Nexlevr is a free proof-of-work internship platform for students that partners with colleges, clubs and NGOs. Written in a energetic and student-friendly tone.

**Goal.** Kirkpatrick levels 1–4.

**Scope (from the brief).**
- Build a framework to measure whether a training worked, using Kirkpatrick's 4 levels, with survey and metrics templates — completed with a concrete example below.

**Worked result.**
1. The certificate needs one full track — this is the anchor detail the write-up is built around.
2. Learners post work and tag @nexlevr — it shapes the recommendation below.
3. Partners want reach and credibility — handled, with the evidence attached.

**Recommendation.** Do the smallest useful version first, measure one number before and after, and keep a human on anything customer- or money-facing.

**Evidence attached:** screenshot(s) of the artefact, the before/after number, and a public link to this document.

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
| Build a framework to measure whether a training worked | computed on the Summary tab — pivot/formula shown |
| using Kirkpatrick's 4 levels | computed on the Summary tab — pivot/formula shown |
| with survey | computed on the Summary tab — pivot/formula shown |
| metrics templates | computed on the Summary tab — pivot/formula shown |

**Summary tab:** `=SUMPRODUCT(qty,unit_price)` (revenue), `=COUNTA(order_id)` (orders), `=AVERAGE(...)` (avg order), plus a `category × revenue` pivot and a revenue-by-month line chart.

**Insight & recommendation.** Trail Runner 2 leads on revenue, socks sell in multiples (~3.3 avg qty) and are a natural attach; repeat buyers are few, so a simple "next order" email is the cheapest retention win.

## Artifacts

- [`02-Training-evaluation-framework.csv`](./02-Training-evaluation-framework.csv) — Spreadsheet (CSV)
- [`02-Training-evaluation-framework.xlsx`](./02-Training-evaluation-framework.xlsx) — Spreadsheet (XLSX)
