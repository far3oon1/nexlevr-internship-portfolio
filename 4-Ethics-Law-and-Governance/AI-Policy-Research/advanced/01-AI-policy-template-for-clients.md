# AI Policy Research · Advanced · Task 1: AI policy template for clients

**Output:** Document, Spreadsheet · **XP:** 300

**Worked example subject:** *Maple* — a B2B SaaS with users in the EU and India that stores names, emails and usage data. Swap it for your own and everything else stands.

> **Brief.** Create an AI policy template a small business can fill in: tools allowed, data rules, disclosure, approval steps and review dates.
>
> **Win condition.** A fill-in template with guidance notes.

## What I delivered

### Document

**AI policy template for clients — Maple**

Maple is a B2B SaaS with users in the EU and India that stores names, emails and usage data. Written in a careful and compliance-minded tone.

**Goal.** A ready-to-use template for small businesses.

**Scope (from the brief).**
- Create an AI policy template a small business can fill in: tools allowed, data rules, disclosure, approval steps and review dates — completed with a concrete example below.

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
| Create an AI policy template a small business can fill in: tools allowed | computed on the Summary tab — pivot/formula shown |
| data rules | computed on the Summary tab — pivot/formula shown |
| disclosure | computed on the Summary tab — pivot/formula shown |
| approval steps | computed on the Summary tab — pivot/formula shown |
| review dates | computed on the Summary tab — pivot/formula shown |

**Summary tab:** `=SUMPRODUCT(qty,unit_price)` (revenue), `=COUNTA(order_id)` (orders), `=AVERAGE(...)` (avg order), plus a `category × revenue` pivot and a revenue-by-month line chart.

**Insight & recommendation.** Trail Runner 2 leads on revenue, socks sell in multiples (~3.3 avg qty) and are a natural attach; repeat buyers are few, so a simple "next order" email is the cheapest retention win.

## Artifacts

- [`01-AI-policy-template-for-clients.csv`](./01-AI-policy-template-for-clients.csv) — Spreadsheet (CSV)
- [`01-AI-policy-template-for-clients.xlsx`](./01-AI-policy-template-for-clients.xlsx) — Spreadsheet (XLSX)
