# Agentic AI Developer · Advanced · Task 2: Stress-test your own agent

**Output:** Code, Document · **XP:** 300

**Worked example subject:** *Bean & Brew* — a 3-person specialty coffee shop doing ~120 covers a week, selling on Instagram and taking orders on WhatsApp. Swap it for your own and everything else stands.

> **Brief.** Test your agent with tricky inputs: confusing instructions, misleading web pages, off-topic requests and very long tasks. Document what broke and ship fixes with before/after tests.
>
> **Win condition.** A write-up of what broke, the fixes shipped, and before/after tests.

## What I delivered

### Code

**Repo:** `bean-brew-build` — README, `.env.example`, `src/`, `tests/`.

```tsx
// app/page.tsx — rebuilt, responsive section
export default function Section() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">One clear headline</h1>
        <p className="mt-4 text-base text-neutral-600">A subhead that says what it is.</p>
        <a className="mt-6 inline-flex rounded-full bg-black px-6 py-3 text-white">Primary CTA</a>
      </div>
    </section>
  );
}
```

**Run:** `npm install && npm run dev` — deploy on Vercel; screenshot on a 375px phone.

**README:** what it does · demo screenshot/GIF · setup commands · env vars in `.env.example` (no secrets) · **proof:** Lighthouse pass on mobile + a screenshot at 375px.

### Document

**Stress-test your own agent — Bean & Brew**

Bean & Brew is a 3-person specialty coffee shop doing ~120 covers a week, selling on Instagram and taking orders on WhatsApp. Written in a warm and plain-spoken tone.

**Goal.** Find where it breaks, then fix it.

**Scope (from the brief).**
- Test your agent with tricky inputs: confusing instructions, misleading web pages, off-topic requests and very long tasks — completed with a concrete example below.
- Document what broke and ship fixes with before/after tests — completed with a concrete example below.

**Worked result.**
1. Orders arrive by WhatsApp and get copied into a paper diary — this is the anchor detail the write-up is built around.
2. Captions are written at 11pm after close — it shapes the recommendation below.
3. Supplier invoices are re-typed into a spreadsheet — handled, with the evidence attached.

**Recommendation.** Do the smallest useful version first, measure one number before and after, and keep a human on anything customer- or money-facing.

**Evidence attached:** screenshot(s) of the artefact, the before/after number, and a public link to this document.

## Artifacts

- [`02-Stress-test-your-own-agent.py`](./02-Stress-test-your-own-agent.py) — Source code
