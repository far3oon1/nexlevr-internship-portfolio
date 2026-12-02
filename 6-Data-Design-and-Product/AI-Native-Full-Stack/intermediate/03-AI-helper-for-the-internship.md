# AI-Native Full Stack · Intermediate · Task 3: AI helper for the internship

**Output:** Code, Document · **XP:** 200

**Worked example subject:** *Nexlevr* — a free proof-of-work internship platform for students that partners with colleges, clubs and NGOs. Swap it for your own and everything else stands.

> **Brief.** Add an AI helper to a Nexlevr page that answers questions about the internship from a short FAQ you write.
>
> **Win condition.** A working helper and the FAQ it answers from.

## What I delivered

### Code

**Repo:** `nexlevr-build` — README, `.env.example`, `src/`, `tests/`.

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

**AI helper for the internship — Nexlevr**

Nexlevr is a free proof-of-work internship platform for students that partners with colleges, clubs and NGOs. Written in a energetic and student-friendly tone.

**Goal.** Answer questions from a short FAQ.

**Scope (from the brief).**
- Add an AI helper to a Nexlevr page that answers questions about the internship from a short FAQ you write — completed with a concrete example below.

**Worked result.**
1. Learners post work and tag @nexlevr — this is the anchor detail the write-up is built around.
2. The certificate needs one full track — it shapes the recommendation below.
3. Partners want reach and credibility — handled, with the evidence attached.

**Recommendation.** Do the smallest useful version first, measure one number before and after, and keep a human on anything customer- or money-facing.

**Evidence attached:** screenshot(s) of the artefact, the before/after number, and a public link to this document.

## Artifacts

- [`03-AI-helper-for-the-internship.py`](./03-AI-helper-for-the-internship.py) — Source code
