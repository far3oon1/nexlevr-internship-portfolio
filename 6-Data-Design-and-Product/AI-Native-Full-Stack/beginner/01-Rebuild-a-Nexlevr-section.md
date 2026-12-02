# AI-Native Full Stack · Beginner · Task 1: Rebuild a Nexlevr section

**Output:** Code · **XP:** 100

**Worked example subject:** *Nexlevr* — a free proof-of-work internship platform for students that partners with colleges, clubs and NGOs. Swap it for your own and everything else stands.

> **Brief.** Pick one section of nexlevr.app (the hero, a services card or the footer) and rebuild it in Next.js and Tailwind with an AI assistant. Keep it responsive down to phone width.
>
> **Win condition.** A deployed link and a GitHub repo with the section.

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

## Artifacts

- [`01-Rebuild-a-Nexlevr-section.tsx`](./01-Rebuild-a-Nexlevr-section.tsx) — Source code
