# Privacy Engineering · Intermediate · Task 1: Build a consent banner

**Output:** Code · **XP:** 200

**Worked example subject:** *Maple* — a B2B SaaS with users in the EU and India that stores names, emails and usage data. Swap it for your own and everything else stands.

> **Brief.** Build a cookie consent banner for a website that only loads analytics after the visitor agrees, with equal 'accept' and 'reject' options.
>
> **Win condition.** A working banner that blocks analytics until consent.

## What I delivered

### Code

**Repo:** `maple-build` — README, `.env.example`, `src/`, `tests/`.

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

- [`01-Build-a-consent-banner.py`](./01-Build-a-consent-banner.py) — Source code
