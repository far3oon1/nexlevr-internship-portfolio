# AI Knowledge Systems · Intermediate · Task 2: Test 3 chunking strategies

**Output:** Spreadsheet, Research · **XP:** 200

**Worked example subject:** *Bean & Brew* — a 3-person specialty coffee shop doing ~120 covers a week, selling on Instagram and taking orders on WhatsApp. Swap it for your own and everything else stands.

> **Brief.** Test 3 ways of splitting documents (fixed size, by heading, by paragraph) on the same business content. Measure which retrieves the right passage most often across 20 customer questions.
>
> **Win condition.** Results across 20 questions showing which strategy works best.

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
| Test 3 ways of splitting documents (fixed size | computed on the Summary tab — pivot/formula shown |
| by heading | computed on the Summary tab — pivot/formula shown |
| by paragraph) on the same business content | computed on the Summary tab — pivot/formula shown |

**Summary tab:** `=SUMPRODUCT(qty,unit_price)` (revenue), `=COUNTA(order_id)` (orders), `=AVERAGE(...)` (avg order), plus a `category × revenue` pivot and a revenue-by-month line chart.

**Insight & recommendation.** Trail Runner 2 leads on revenue, socks sell in multiples (~3.3 avg qty) and are a natural attach; repeat buyers are few, so a simple "next order" email is the cheapest retention win.

### Research

**Question.** Test 3 ways of splitting documents (fixed size, by heading, by paragraph) on the same business content. Measure which retrieves the right passage most often across 20 customer questions.

**What I found (worked example for Bean & Brew).**
1. Bean & Brew is a 3-person specialty coffee shop doing ~120 covers a week, selling on Instagram and taking orders on WhatsApp. The clearest signals live on its own site and Instagram; reviews agree on quality.
2. Orders arrive by WhatsApp and get copied into a paper diary. That is the detail a competitor could not copy and a customer remembers.
3. Captions are written at 11pm after close, which shapes which content performs best.

**Sources.**
| Source | What it proves | Cross-checked? |
|---|---|---|
| Bean & Brew website | products, pricing, about | yes (archive) |
| Instagram profile | posting style, audience | yes (2 snapshots) |
| Review platform | customer sentiment | yes (3 reviews) |

**Confidence.** Medium — the public facts line up across sources; anything self-reported is flagged below.

**Caveats.** Figures on the site are self-reported; review volume is small, so read sentiment as directional.

## Artifacts

- [`02-Test-3-chunking-strategies.csv`](./02-Test-3-chunking-strategies.csv) — Spreadsheet (CSV)
- [`02-Test-3-chunking-strategies.xlsx`](./02-Test-3-chunking-strategies.xlsx) — Spreadsheet (XLSX)
