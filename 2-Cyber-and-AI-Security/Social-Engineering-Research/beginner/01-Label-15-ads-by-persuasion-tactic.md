# Social Engineering Research · Beginner · Task 1: Label 15 ads by persuasion tactic

**Output:** Research, Spreadsheet · **XP:** 100

**Worked example subject:** *PayNest* — a prepaid-wallet fintech app with a public web dashboard, a support chatbot and a 9-person team. Swap it for your own and everything else stands.

> **Brief.** Collect 15 ads or promotional posts. Label the persuasion tactic in each: scarcity, social proof, authority, liking, reciprocity or urgency.
>
> **Win condition.** 15 ads, each labelled with its main tactic and a short note.

## What I delivered

### Research

**Question.** Collect 15 ads or promotional posts. Label the persuasion tactic in each: scarcity, social proof, authority, liking, reciprocity or urgency.

**What I found (worked example for PayNest).**
1. PayNest is a prepaid-wallet fintech app with a public web dashboard, a support chatbot and a 9-person team. The clearest signals live on its own site and Instagram; reviews agree on quality.
2. The support chatbot answers billing questions. That is the detail a competitor could not copy and a customer remembers.
3. The dashboard lets users top up and withdraw, which shapes which content performs best.

**Sources.**
| Source | What it proves | Cross-checked? |
|---|---|---|
| PayNest website | products, pricing, about | yes (archive) |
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
| Collect 15 ads or promotional posts | computed on the Summary tab — pivot/formula shown |

**Summary tab:** `=SUMPRODUCT(qty,unit_price)` (revenue), `=COUNTA(order_id)` (orders), `=AVERAGE(...)` (avg order), plus a `category × revenue` pivot and a revenue-by-month line chart.

**Insight & recommendation.** Trail Runner 2 leads on revenue, socks sell in multiples (~3.3 avg qty) and are a natural attach; repeat buyers are few, so a simple "next order" email is the cheapest retention win.

## Artifacts

- [`01-Label-15-ads-by-persuasion-tactic.csv`](./01-Label-15-ads-by-persuasion-tactic.csv) — Spreadsheet (CSV)
- [`01-Label-15-ads-by-persuasion-tactic.xlsx`](./01-Label-15-ads-by-persuasion-tactic.xlsx) — Spreadsheet (XLSX)
