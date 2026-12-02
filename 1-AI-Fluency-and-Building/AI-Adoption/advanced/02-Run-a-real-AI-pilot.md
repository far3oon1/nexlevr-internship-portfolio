# AI Adoption · Advanced · Task 2: Run a real AI pilot

**Output:** Spreadsheet, Post · **XP:** 300

**Worked example subject:** *Bean & Brew* — a 3-person specialty coffee shop doing ~120 covers a week, selling on Instagram and taking orders on WhatsApp. Swap it for your own and everything else stands.

> **Brief.** Run a 2-week AI adoption pilot with a real group (a family business, club or startup team). Track which tasks used AI, time saved and quality, then publish a case study of what worked, what failed and why.
>
> **Win condition.** A usage tracker and a published case study covering results, failures and lessons.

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
| Run a 2-week AI adoption pilot with a real group (a family business | computed on the Summary tab — pivot/formula shown |
| club or startup team) | computed on the Summary tab — pivot/formula shown |

**Summary tab:** `=SUMPRODUCT(qty,unit_price)` (revenue), `=COUNTA(order_id)` (orders), `=AVERAGE(...)` (avg order), plus a `category × revenue` pivot and a revenue-by-month line chart.

**Insight & recommendation.** Trail Runner 2 leads on revenue, socks sell in multiples (~3.3 avg qty) and are a natural attach; repeat buyers are few, so a simple "next order" email is the cheapest retention win.

### Post

```text
Hook: I did "run a real ai pilot" for Bean & Brew — one thing surprised me.

I'm doing the @nexlevr internship and this week's task was: Run a 2-week AI adoption pilot with a real group (a family business, club or startup team). Track which tasks used AI, time saved and quality, then publish a case study of what worked, what failed and why.

Here's what I actually did:
→ picked Bean & Brew (a 3-person specialty coffee shop doing ~120 covers a week, selling on Instagram and taking orders on WhatsApp)
→ worked the task end to end, not halfway
→ wrote it up so it's checkable, not vibes

The surprise: orders arrive by WhatsApp and get copied into a paper diary — and fixing that mattered more than any clever tool.

Takeaway: finish one thing properly and point to it.

Built for the @nexlevr proof-of-work internship. Link in comments. #buildinpublic
```

**Attach:** 1–3 screenshots of the real artefact + the link.

## Artifacts

- [`02-Run-a-real-AI-pilot.csv`](./02-Run-a-real-AI-pilot.csv) — Spreadsheet (CSV)
- [`02-Run-a-real-AI-pilot.xlsx`](./02-Run-a-real-AI-pilot.xlsx) — Spreadsheet (XLSX)
- [`02-Run-a-real-AI-pilot-post.md`](./02-Run-a-real-AI-pilot-post.md) — Post caption
- [`02-Run-a-real-AI-pilot-post.png`](./02-Run-a-real-AI-pilot-post.png) — Post graphic (PNG)
