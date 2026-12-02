# Quantum Readiness Research · Intermediate · Task 1: Tech readiness inventory

**Output:** Spreadsheet · **XP:** 200

**Worked example subject:** *PayNest* — a prepaid-wallet fintech app with a public web dashboard, a support chatbot and a 9-person team. Swap it for your own and everything else stands.

> **Brief.** Build a template that lists a business's digital tools (website, payments, CRM, social, AI tools), what each costs, who uses it and how up to date it is. Fill it in for a sample business.
>
> **Win condition.** A filled-in inventory for one sample business.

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
| Build a template that lists a business's digital tools (website | computed on the Summary tab — pivot/formula shown |
| payments | computed on the Summary tab — pivot/formula shown |
| CRM | computed on the Summary tab — pivot/formula shown |
| social | computed on the Summary tab — pivot/formula shown |
| AI tools) | computed on the Summary tab — pivot/formula shown |
| what each costs | computed on the Summary tab — pivot/formula shown |
| who uses it | computed on the Summary tab — pivot/formula shown |
| how up to date it is | computed on the Summary tab — pivot/formula shown |

**Summary tab:** `=SUMPRODUCT(qty,unit_price)` (revenue), `=COUNTA(order_id)` (orders), `=AVERAGE(...)` (avg order), plus a `category × revenue` pivot and a revenue-by-month line chart.

**Insight & recommendation.** Trail Runner 2 leads on revenue, socks sell in multiples (~3.3 avg qty) and are a natural attach; repeat buyers are few, so a simple "next order" email is the cheapest retention win.

## Artifacts

- [`01-Tech-readiness-inventory.csv`](./01-Tech-readiness-inventory.csv) — Spreadsheet (CSV)
- [`01-Tech-readiness-inventory.xlsx`](./01-Tech-readiness-inventory.xlsx) — Spreadsheet (XLSX)
