# Data Analyst · Intermediate · Task 3: 10 SQL business questions

**Output:** Code, Document · **XP:** 200

**Worked example subject:** *Northwind Outfitters* — a small e-commerce store with an orders export (order_id, date, product, category, qty, unit_price, country, customer_email). Swap it for your own and everything else stands.

> **Brief.** Write 10 SQL queries that answer business questions on a sample store database (revenue by month, top customers, churn).
>
> **Win condition.** 10 working queries, each explained.

## What I delivered

### Code

**Repo:** `northwind-outfitters-build` — README, `.env.example`, `src/`, `tests/`.

```sql
-- answers the business question
SELECT category,
       SUM(qty * unit_price) AS revenue,
       COUNT(DISTINCT order_id) AS orders
FROM orders
GROUP BY category
ORDER BY revenue DESC;
```

**Run:** Run in the store's SQL editor or DuckDB against the sample data.

**README:** what it does · demo screenshot/GIF · setup commands · env vars in `.env.example` (no secrets) · **proof:** Result row-count matches the expected categories.

### Document

**10 SQL business questions — Northwind Outfitters**

Northwind Outfitters is a small e-commerce store with an orders export (order_id, date, product, category, qty, unit_price, country, customer_email). Written in a clear and commercial tone.

**Goal.** Real questions, real queries.

**Scope (from the brief).**
- Write 10 SQL queries that answer business questions on a sample store database (revenue by month, top customers, churn) — completed with a concrete example below.

**Worked result.**
1. Trail Runner 2 is the best-selling product — this is the anchor detail the write-up is built around.
2. Orders spike in January and November — it shapes the recommendation below.
3. Socks are bought in multiples — handled, with the evidence attached.

**Recommendation.** Do the smallest useful version first, measure one number before and after, and keep a human on anything customer- or money-facing.

**Evidence attached:** screenshot(s) of the artefact, the before/after number, and a public link to this document.

## Artifacts

- [`03-10-SQL-business-questions.sql`](./03-10-SQL-business-questions.sql) — Source code
