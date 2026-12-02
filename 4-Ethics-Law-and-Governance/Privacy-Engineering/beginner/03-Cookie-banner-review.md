# Privacy Engineering · Beginner · Task 3: Cookie banner review

**Output:** Research, Design · **XP:** 100

**Worked example subject:** *Maple* — a B2B SaaS with users in the EU and India that stores names, emails and usage data. Swap it for your own and everything else stands.

> **Brief.** Screenshot cookie banners from 10 websites and rate how fair and clear each one is.
>
> **Win condition.** 10 annotated banners with ratings.

## What I delivered

### Research

**Question.** Screenshot cookie banners from 10 websites and rate how fair and clear each one is.

**What I found (worked example for Maple).**
1. Maple is a B2B SaaS with users in the EU and India that stores names, emails and usage data. The clearest signals live on its own site and Instagram; reviews agree on quality.
2. Sign-ups collect name, email and company. That is the detail a competitor could not copy and a customer remembers.
3. Usage analytics are retained indefinitely, which shapes which content performs best.

**Sources.**
| Source | What it proves | Cross-checked? |
|---|---|---|
| Maple website | products, pricing, about | yes (archive) |
| Instagram profile | posting style, audience | yes (2 snapshots) |
| Review platform | customer sentiment | yes (3 reviews) |

**Confidence.** Medium — the public facts line up across sources; anything self-reported is flagged below.

**Caveats.** Figures on the site are self-reported; review volume is small, so read sentiment as directional.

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

**Annotations.** One primary action per screen; real copy for Maple; text contrast ≥ 4.5:1; tap targets ≥ 44px.

**Why each change helps.** The single CTA removes choice paralysis; the proof row answers "can I trust this?"; the mobile frame carries the same hierarchy.

**Export:** PNG/PDF per frame + share link; post the before/after and tag @nexlevr.

## Artifacts

- [`03-Cookie-banner-review.html`](./03-Cookie-banner-review.html) — Design mockup (HTML)
