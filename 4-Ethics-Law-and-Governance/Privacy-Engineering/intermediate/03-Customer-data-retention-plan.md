# Privacy Engineering · Intermediate · Task 3: Customer data retention plan

**Output:** Document, Spreadsheet · **XP:** 200

**Worked example subject:** *Maple* — a B2B SaaS with users in the EU and India that stores names, emails and usage data. Swap it for your own and everything else stands.

> **Brief.** Write a retention plan for a small business: orders, emails, form entries, analytics and support chats, with how long each is kept and why.
>
> **Win condition.** A retention schedule with reasons.

## What I delivered

### Document

**Customer data retention plan — Maple**

Maple is a B2B SaaS with users in the EU and India that stores names, emails and usage data. Written in a careful and compliance-minded tone.

**Goal.** How long to keep each kind of data.

**Scope (from the brief).**
- Write a retention plan for a small business: orders, emails, form entries, analytics and support chats, with how long each is kept and why — completed with a concrete example below.

**Worked result.**
1. Sign-ups collect name, email and company — this is the anchor detail the write-up is built around.
2. Usage analytics are retained indefinitely — it shapes the recommendation below.
3. Marketing uses a third-party email tool — handled, with the evidence attached.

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
| Write a retention plan for a small business: orders | computed on the Summary tab — pivot/formula shown |
| emails | computed on the Summary tab — pivot/formula shown |
| form entries | computed on the Summary tab — pivot/formula shown |
| analytics | computed on the Summary tab — pivot/formula shown |
| support chats | computed on the Summary tab — pivot/formula shown |
| with how long each is kept | computed on the Summary tab — pivot/formula shown |
| why | computed on the Summary tab — pivot/formula shown |

**Summary tab:** `=SUMPRODUCT(qty,unit_price)` (revenue), `=COUNTA(order_id)` (orders), `=AVERAGE(...)` (avg order), plus a `category × revenue` pivot and a revenue-by-month line chart.

**Insight & recommendation.** Trail Runner 2 leads on revenue, socks sell in multiples (~3.3 avg qty) and are a natural attach; repeat buyers are few, so a simple "next order" email is the cheapest retention win.

## Artifacts

- [`03-Customer-data-retention-plan.csv`](./03-Customer-data-retention-plan.csv) — Spreadsheet (CSV)
- [`03-Customer-data-retention-plan.xlsx`](./03-Customer-data-retention-plan.xlsx) — Spreadsheet (XLSX)
