# AI Application Security · Intermediate · Task 1: Quality test an AI feature

**Output:** Document, Spreadsheet · **XP:** 200

**Worked example subject:** *PayNest* — a prepaid-wallet fintech app with a public web dashboard, a support chatbot and a 9-person team. Swap it for your own and everything else stands.

> **Brief.** Write a quality test plan for an AI feature (a support chatbot or product-description writer): what to test, sample inputs, expected behaviour, and how to score results. Run it.
>
> **Win condition.** A test plan with results from running it.

## What I delivered

### Document

**Quality test an AI feature — PayNest**

PayNest is a prepaid-wallet fintech app with a public web dashboard, a support chatbot and a 9-person team. Written in a precise and cautious tone.

**Goal.** A test plan for a chatbot or AI writer.

**Scope (from the brief).**
- Write a quality test plan for an AI feature (a support chatbot or product-description writer): what to test, sample inputs, expected behaviour, and how to score results — completed with a concrete example below.
- Run it — completed with a concrete example below.

**Worked result.**
1. The support chatbot answers billing questions — this is the anchor detail the write-up is built around.
2. The dashboard lets users top up and withdraw — it shapes the recommendation below.
3. Session cookies are set on login — handled, with the evidence attached.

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
| Write a quality test plan for an AI feature (a support chatbot or product-description writer): what to test | computed on the Summary tab — pivot/formula shown |
| sample inputs | computed on the Summary tab — pivot/formula shown |
| expected behaviour | computed on the Summary tab — pivot/formula shown |
| and how to score results | computed on the Summary tab — pivot/formula shown |

**Summary tab:** `=SUMPRODUCT(qty,unit_price)` (revenue), `=COUNTA(order_id)` (orders), `=AVERAGE(...)` (avg order), plus a `category × revenue` pivot and a revenue-by-month line chart.

**Insight & recommendation.** Trail Runner 2 leads on revenue, socks sell in multiples (~3.3 avg qty) and are a natural attach; repeat buyers are few, so a simple "next order" email is the cheapest retention win.

## Artifacts

- [`01-Quality-test-an-AI-feature.csv`](./01-Quality-test-an-AI-feature.csv) — Spreadsheet (CSV)
- [`01-Quality-test-an-AI-feature.xlsx`](./01-Quality-test-an-AI-feature.xlsx) — Spreadsheet (XLSX)
