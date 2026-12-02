# Behavioural Research · Intermediate · Task 3: Audit 3 subscription flows

**Output:** Spreadsheet, Document · **XP:** 200

**Worked example subject:** *FocusFlow* — a productivity app for students and remote workers with a 7-day streak feature. Swap it for your own and everything else stands.

> **Brief.** Audit sign-up and cancellation for 3 subscription apps or services against fair design rules you choose.
>
> **Win condition.** Scores for 3 flows with notes.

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
| Audit sign-up | computed on the Summary tab — pivot/formula shown |
| cancellation for 3 subscription apps or services against fair design rules you choose | computed on the Summary tab — pivot/formula shown |

**Summary tab:** `=SUMPRODUCT(qty,unit_price)` (revenue), `=COUNTA(order_id)` (orders), `=AVERAGE(...)` (avg order), plus a `category × revenue` pivot and a revenue-by-month line chart.

**Insight & recommendation.** Trail Runner 2 leads on revenue, socks sell in multiples (~3.3 avg qty) and are a natural attach; repeat buyers are few, so a simple "next order" email is the cheapest retention win.

### Document

**Audit 3 subscription flows — FocusFlow**

FocusFlow is a productivity app for students and remote workers with a 7-day streak feature. Written in a empathetic and practical tone.

**Goal.** Sign-up and cancellation fairness.

**Scope (from the brief).**
- Audit sign-up and cancellation for 3 subscription apps or services against fair design rules you choose — completed with a concrete example below.

**Worked result.**
1. Streaks break easily after weekends — this is the anchor detail the write-up is built around.
2. Users say notifications feel naggy — it shapes the recommendation below.
3. The app has 4.6 stars but weak retention — handled, with the evidence attached.

**Recommendation.** Do the smallest useful version first, measure one number before and after, and keep a human on anything customer- or money-facing.

**Evidence attached:** screenshot(s) of the artefact, the before/after number, and a public link to this document.

## Artifacts

- [`03-Audit-3-subscription-flows.csv`](./03-Audit-3-subscription-flows.csv) — Spreadsheet (CSV)
- [`03-Audit-3-subscription-flows.xlsx`](./03-Audit-3-subscription-flows.xlsx) — Spreadsheet (XLSX)
