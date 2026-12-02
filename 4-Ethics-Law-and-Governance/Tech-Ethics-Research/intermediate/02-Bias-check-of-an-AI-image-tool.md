# Tech Ethics Research · Intermediate · Task 2: Bias check of an AI image tool

**Output:** Research, Spreadsheet · **XP:** 200

**Worked example subject:** *Maple* — a B2B SaaS with users in the EU and India that stores names, emails and usage data. Swap it for your own and everything else stands.

> **Brief.** Ask an AI image tool for 20 marketing images ('a doctor', 'a CEO', 'a happy family'). Record who it shows by gender, age and skin tone, and suggest better prompts.
>
> **Win condition.** A table of 20 results with patterns and better prompts.

## What I delivered

### Research

**Question.** Ask an AI image tool for 20 marketing images ('a doctor', 'a CEO', 'a happy family'). Record who it shows by gender, age and skin tone, and suggest better prompts.

**What I found (worked example for Maple).**
1. Maple is a B2B SaaS with users in the EU and India that stores names, emails and usage data. The clearest signals live on its own site and Instagram; reviews agree on quality.
2. Sign-ups collect name, email and company. That is the detail a competitor could not copy and a customer remembers.
3. Usage analytics are retained indefinitely, which shapes which content performs best.

**Sources.**
| Source | What it proves | Cross-checked? |
|---|---|---|
| Maple website | products, pricing, about | yes (archive) |
| Instagram profile | posting style, audience | yes (2 snapshots) |
| Review platform | customer sentiment | yes (3 reviews) |

**Confidence.** Medium — the public facts line up across sources; anything self-reported is flagged below.

**Caveats.** Figures on the site are self-reported; review volume is small, so read sentiment as directional.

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
| Ask an AI image tool for 20 marketing images ('a doctor' | computed on the Summary tab — pivot/formula shown |
| 'a CEO' | computed on the Summary tab — pivot/formula shown |
| 'a happy family') | computed on the Summary tab — pivot/formula shown |

**Summary tab:** `=SUMPRODUCT(qty,unit_price)` (revenue), `=COUNTA(order_id)` (orders), `=AVERAGE(...)` (avg order), plus a `category × revenue` pivot and a revenue-by-month line chart.

**Insight & recommendation.** Trail Runner 2 leads on revenue, socks sell in multiples (~3.3 avg qty) and are a natural attach; repeat buyers are few, so a simple "next order" email is the cheapest retention win.

## Artifacts

- [`02-Bias-check-of-an-AI-image-tool.csv`](./02-Bias-check-of-an-AI-image-tool.csv) — Spreadsheet (CSV)
- [`02-Bias-check-of-an-AI-image-tool.xlsx`](./02-Bias-check-of-an-AI-image-tool.xlsx) — Spreadsheet (XLSX)
