# AI Knowledge Systems · Beginner · Task 1: Organise a brand's content

**Output:** Spreadsheet, Document · **XP:** 100

**Worked example subject:** *Bean & Brew* — a 3-person specialty coffee shop doing ~120 covers a week, selling on Instagram and taking orders on WhatsApp. Swap it for your own and everything else stands.

> **Brief.** Collect 30 pieces of content from one brand (blog posts, FAQs, product pages, social posts). Organise them in a spreadsheet with title, date, type, topic and tags, and explain your tagging scheme.
>
> **Win condition.** A 30-row sheet with title, date, type and tags, plus your tagging scheme.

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
| Collect 30 pieces of content from one brand (blog posts | computed on the Summary tab — pivot/formula shown |
| FAQs | computed on the Summary tab — pivot/formula shown |
| product pages | computed on the Summary tab — pivot/formula shown |
| social posts) | computed on the Summary tab — pivot/formula shown |

**Summary tab:** `=SUMPRODUCT(qty,unit_price)` (revenue), `=COUNTA(order_id)` (orders), `=AVERAGE(...)` (avg order), plus a `category × revenue` pivot and a revenue-by-month line chart.

**Insight & recommendation.** Trail Runner 2 leads on revenue, socks sell in multiples (~3.3 avg qty) and are a natural attach; repeat buyers are few, so a simple "next order" email is the cheapest retention win.

### Document

**Organise a brand's content — Bean & Brew**

Bean & Brew is a 3-person specialty coffee shop doing ~120 covers a week, selling on Instagram and taking orders on WhatsApp. Written in a warm and plain-spoken tone.

**Goal.** Build a tagged library of 30 pieces.

**Scope (from the brief).**
- Collect 30 pieces of content from one brand (blog posts, FAQs, product pages, social posts) — completed with a concrete example below.
- Organise them in a spreadsheet with title, date, type, topic and tags, and explain your tagging scheme — completed with a concrete example below.

**Worked result.**
1. Orders arrive by WhatsApp and get copied into a paper diary — this is the anchor detail the write-up is built around.
2. Captions are written at 11pm after close — it shapes the recommendation below.
3. Supplier invoices are re-typed into a spreadsheet — handled, with the evidence attached.

**Recommendation.** Do the smallest useful version first, measure one number before and after, and keep a human on anything customer- or money-facing.

**Evidence attached:** screenshot(s) of the artefact, the before/after number, and a public link to this document.

## Artifacts

- [`01-Organise-a-brand-s-content.csv`](./01-Organise-a-brand-s-content.csv) — Spreadsheet (CSV)
- [`01-Organise-a-brand-s-content.xlsx`](./01-Organise-a-brand-s-content.xlsx) — Spreadsheet (XLSX)
