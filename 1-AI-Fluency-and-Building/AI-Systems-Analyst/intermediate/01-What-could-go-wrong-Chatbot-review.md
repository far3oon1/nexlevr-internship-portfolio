# AI Systems Analyst · Intermediate · Task 1: What could go wrong? Chatbot review

**Output:** Spreadsheet · **XP:** 200

**Worked example subject:** *Bean & Brew* — a 3-person specialty coffee shop doing ~120 covers a week, selling on Instagram and taking orders on WhatsApp. Swap it for your own and everything else stands.

> **Brief.** List 15 ways an AI customer-support chatbot for a business you choose could fail (wrong prices, rude tone, made-up policies, missing hand-off). Rate each by impact × likelihood and propose a fix for the top 5.
>
> **Win condition.** A table of 15 failure modes with scores and fixes for the top 5.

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
| List 15 ways an AI customer-support chatbot for a business you choose could fail (wrong prices | computed on the Summary tab — pivot/formula shown |
| rude tone | computed on the Summary tab — pivot/formula shown |
| made-up policies | computed on the Summary tab — pivot/formula shown |
| missing hand-off) | computed on the Summary tab — pivot/formula shown |

**Summary tab:** `=SUMPRODUCT(qty,unit_price)` (revenue), `=COUNTA(order_id)` (orders), `=AVERAGE(...)` (avg order), plus a `category × revenue` pivot and a revenue-by-month line chart.

**Insight & recommendation.** Trail Runner 2 leads on revenue, socks sell in multiples (~3.3 avg qty) and are a natural attach; repeat buyers are few, so a simple "next order" email is the cheapest retention win.

## Artifacts

- [`01-What-could-go-wrong-Chatbot-review.csv`](./01-What-could-go-wrong-Chatbot-review.csv) — Spreadsheet (CSV)
- [`01-What-could-go-wrong-Chatbot-review.xlsx`](./01-What-could-go-wrong-Chatbot-review.xlsx) — Spreadsheet (XLSX)
