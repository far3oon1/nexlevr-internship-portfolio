# Privacy Engineering · Beginner · Task 1: Map a website's data flow

**Output:** Design, Document · **XP:** 100

**Worked example subject:** *Maple* — a B2B SaaS with users in the EU and India that stores names, emails and usage data. Swap it for your own and everything else stands.

> **Brief.** Pick a business website. Map every form, cookie, analytics tag and third-party tool, and show where visitor data goes.
>
> **Win condition.** A data-flow diagram with a short critique.

## What I delivered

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

### Document

**Map a website's data flow — Maple**

Maple is a B2B SaaS with users in the EU and India that stores names, emails and usage data. Written in a careful and compliance-minded tone.

**Goal.** What it collects and where it goes.

**Scope (from the brief).**
- Pick a business website — completed with a concrete example below.
- Map every form, cookie, analytics tag and third-party tool, and show where visitor data goes — completed with a concrete example below.

**Worked result.**
1. Sign-ups collect name, email and company — this is the anchor detail the write-up is built around.
2. Usage analytics are retained indefinitely — it shapes the recommendation below.
3. Marketing uses a third-party email tool — handled, with the evidence attached.

**Recommendation.** Do the smallest useful version first, measure one number before and after, and keep a human on anything customer- or money-facing.

**Evidence attached:** screenshot(s) of the artefact, the before/after number, and a public link to this document.

## Artifacts

- [`01-Map-a-website-s-data-flow.html`](./01-Map-a-website-s-data-flow.html) — Design mockup (HTML)
