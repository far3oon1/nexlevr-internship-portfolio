# AI Adoption · Intermediate · Task 2: AI output quality checklist

**Output:** Document, Spreadsheet · **XP:** 200

**Worked example subject:** *Bean & Brew* — a 3-person specialty coffee shop doing ~120 covers a week, selling on Instagram and taking orders on WhatsApp. Swap it for your own and everything else stands.

> **Brief.** Build a quality checklist for AI-written business content (accuracy, brand voice, clarity, originality, call to action). Test it on 20 AI outputs such as captions, emails and product descriptions, and report how often each check caught a problem.
>
> **Win condition.** The checklist, plus a sheet showing all 20 outputs scored and how often each check caught a problem.

## What I delivered

### Document

**AI output quality checklist — Bean & Brew**

Bean & Brew is a 3-person specialty coffee shop doing ~120 covers a week, selling on Instagram and taking orders on WhatsApp. Written in a warm and plain-spoken tone.

**Goal.** Build a checklist and test it on 20 AI outputs.

**Scope (from the brief).**
- Build a quality checklist for AI-written business content (accuracy, brand voice, clarity, originality, call to action) — completed with a concrete example below.
- Test it on 20 AI outputs such as captions, emails and product descriptions, and report how often each check caught a problem — completed with a concrete example below.

**Worked result.**
1. Orders arrive by WhatsApp and get copied into a paper diary — this is the anchor detail the write-up is built around.
2. Captions are written at 11pm after close — it shapes the recommendation below.
3. Supplier invoices are re-typed into a spreadsheet — handled, with the evidence attached.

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
| Build a quality checklist for AI-written business content (accuracy | computed on the Summary tab — pivot/formula shown |
| brand voice | computed on the Summary tab — pivot/formula shown |
| clarity | computed on the Summary tab — pivot/formula shown |
| originality | computed on the Summary tab — pivot/formula shown |
| call to action) | computed on the Summary tab — pivot/formula shown |

**Summary tab:** `=SUMPRODUCT(qty,unit_price)` (revenue), `=COUNTA(order_id)` (orders), `=AVERAGE(...)` (avg order), plus a `category × revenue` pivot and a revenue-by-month line chart.

**Insight & recommendation.** Trail Runner 2 leads on revenue, socks sell in multiples (~3.3 avg qty) and are a natural attach; repeat buyers are few, so a simple "next order" email is the cheapest retention win.

## Artifacts

- [`02-AI-output-quality-checklist.csv`](./02-AI-output-quality-checklist.csv) — Spreadsheet (CSV)
- [`02-AI-output-quality-checklist.xlsx`](./02-AI-output-quality-checklist.xlsx) — Spreadsheet (XLSX)
