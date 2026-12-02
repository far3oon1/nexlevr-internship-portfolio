# Security Awareness · Advanced · Task 2: Interactive brand experience

**Output:** Code, Design · **XP:** 300

**Worked example subject:** *PayNest* — a prepaid-wallet fintech app with a public web dashboard, a support chatbot and a 9-person team. Swap it for your own and everything else stands.

> **Brief.** Build an interactive choose-your-path experience (a web page, quiz or Instagram story flow) where every choice teaches the user something about a brand's products or values.
>
> **Win condition.** A playable interactive experience with a lesson at every step.

## What I delivered

### Code

**Repo:** `paynest-build` — README, `.env.example`, `src/`, `tests/`.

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

### Design

**Frames (Figma, 1440 desktop + 375 mobile).**

```text
BEFORE                         AFTER
+--------------------------+   +--------------------------+
| logo   nav   [Sign up]   |   | logo   nav      [Book]   |
| Headline that says       |   | One clear headline       |
| 3 things at once         |   | subhead • primary CTA    |
| [A] [B] [C] buttons      |   | [ benefit ] [ benefit ]  |
| wall of text             |   | social proof • footer    |
+--------------------------+   +--------------------------+
```

**Annotations.** One primary action per screen; real copy for PayNest; text contrast ≥ 4.5:1; tap targets ≥ 44px.

**Why each change helps.** The single CTA removes choice paralysis; the proof row answers "can I trust this?"; the mobile frame carries the same hierarchy.

**Export:** PNG/PDF per frame + share link; post the before/after and tag @nexlevr.

## Artifacts

- [`02-Interactive-brand-experience.py`](./02-Interactive-brand-experience.py) — Source code
- [`02-Interactive-brand-experience.html`](./02-Interactive-brand-experience.html) — Design mockup (HTML)
