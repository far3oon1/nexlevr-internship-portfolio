# AI Knowledge Systems · Advanced · Task 1: Full brand knowledge assistant

**Output:** Code · **XP:** 300

**Worked example subject:** *Bean & Brew* — a 3-person specialty coffee shop doing ~120 covers a week, selling on Instagram and taking orders on WhatsApp. Swap it for your own and everything else stands.

> **Brief.** Build an assistant that pulls in a brand's website pages and new blog posts automatically, removes duplicates, uses hybrid search, cites its sources, and honestly says 'I don't know' when the answer isn't there.
>
> **Win condition.** A working assistant that cites sources and says 'I don't know' when it should.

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

## Artifacts

- [`01-Full-brand-knowledge-assistant.py`](./01-Full-brand-knowledge-assistant.py) — Source code
