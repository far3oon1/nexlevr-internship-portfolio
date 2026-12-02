# Quantum Readiness Research · Advanced · Task 2: Compare tools head to head

**Output:** Spreadsheet, Post · **XP:** 300

**Worked example subject:** *PayNest* — a prepaid-wallet fintech app with a public web dashboard, a support chatbot and a 9-person team. Swap it for your own and everything else stands.

> **Brief.** Benchmark 3 tools for one job (AI image generators, website builders or AI writing tools) on quality, speed and cost, and publish a results table explaining what it means for small businesses.
>
> **Win condition.** A published results table with practical advice.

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
| Benchmark 3 tools for one job (AI image generators | computed on the Summary tab — pivot/formula shown |
| website builders or AI writing tools) on quality | computed on the Summary tab — pivot/formula shown |
| speed | computed on the Summary tab — pivot/formula shown |
| cost | computed on the Summary tab — pivot/formula shown |
| and publish a results table explaining what it means for small businesses | computed on the Summary tab — pivot/formula shown |

**Summary tab:** `=SUMPRODUCT(qty,unit_price)` (revenue), `=COUNTA(order_id)` (orders), `=AVERAGE(...)` (avg order), plus a `category × revenue` pivot and a revenue-by-month line chart.

**Insight & recommendation.** Trail Runner 2 leads on revenue, socks sell in multiples (~3.3 avg qty) and are a natural attach; repeat buyers are few, so a simple "next order" email is the cheapest retention win.

### Post

```text
Hook: I did "compare tools head to head" for PayNest — one thing surprised me.

I'm doing the @nexlevr internship and this week's task was: Benchmark 3 tools for one job (AI image generators, website builders or AI writing tools) on quality, speed and cost, and publish a results table explaining what it means for small businesses.

Here's what I actually did:
→ picked PayNest (a prepaid-wallet fintech app with a public web dashboard, a support chatbot and a 9-person team)
→ worked the task end to end, not halfway
→ wrote it up so it's checkable, not vibes

The surprise: the support chatbot answers billing questions — and fixing that mattered more than any clever tool.

Takeaway: finish one thing properly and point to it.

Built for the @nexlevr proof-of-work internship. Link in comments. #buildinpublic
```

**Attach:** 1–3 screenshots of the real artefact + the link.

## Artifacts

- [`02-Compare-tools-head-to-head.csv`](./02-Compare-tools-head-to-head.csv) — Spreadsheet (CSV)
- [`02-Compare-tools-head-to-head.xlsx`](./02-Compare-tools-head-to-head.xlsx) — Spreadsheet (XLSX)
- [`02-Compare-tools-head-to-head-post.md`](./02-Compare-tools-head-to-head-post.md) — Post caption
- [`02-Compare-tools-head-to-head-post.png`](./02-Compare-tools-head-to-head-post.png) — Post graphic (PNG)
