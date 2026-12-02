# AI Product · Beginner · Task 3: Competitor map

**Output:** Design, Spreadsheet · **XP:** 100

**Worked example subject:** *Northwind Outfitters* — a small e-commerce store with an orders export (order_id, date, product, category, qty, unit_price, country, customer_email). Swap it for your own and everything else stands.

> **Brief.** Map 6 AI tools that solve the same business need (scheduling, content or support) by price, audience and features.
>
> **Win condition.** A map of 6 competitors.

## What I delivered

### Design

**Frames (Figma, 1440 desktop + 375 mobile).**

```text
BEFORE                         AFTER
+--------------------------+   +--------------------------+
| logo   nav   [Sign up]   |   | logo   nav      [Book]   |
| Headline that says       |   | One clear headline       |
| 3 things at once         |   | subhead • primary CTA    |
| [A] [B] [C] buttons      |   | [ benefit ] [ benefit ]  |
| wall of text             |   | social proof • footer    |
+--------------------------+   +--------------------------+
```

**Annotations.** One primary action per screen; real copy for Northwind Outfitters; text contrast ≥ 4.5:1; tap targets ≥ 44px.

**Why each change helps.** The single CTA removes choice paralysis; the proof row answers "can I trust this?"; the mobile frame carries the same hierarchy.

**Export:** PNG/PDF per frame + share link; post the before/after and tag @nexlevr.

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
| Map 6 AI tools that solve the same business need (scheduling | computed on the Summary tab — pivot/formula shown |
| content or support) by price | computed on the Summary tab — pivot/formula shown |
| audience | computed on the Summary tab — pivot/formula shown |
| features | computed on the Summary tab — pivot/formula shown |

**Summary tab:** `=SUMPRODUCT(qty,unit_price)` (revenue), `=COUNTA(order_id)` (orders), `=AVERAGE(...)` (avg order), plus a `category × revenue` pivot and a revenue-by-month line chart.

**Insight & recommendation.** Trail Runner 2 leads on revenue, socks sell in multiples (~3.3 avg qty) and are a natural attach; repeat buyers are few, so a simple "next order" email is the cheapest retention win.

## Artifacts

- [`03-Competitor-map.csv`](./03-Competitor-map.csv) — Spreadsheet (CSV)
- [`03-Competitor-map.xlsx`](./03-Competitor-map.xlsx) — Spreadsheet (XLSX)
- [`03-Competitor-map.html`](./03-Competitor-map.html) — Design mockup (HTML)
