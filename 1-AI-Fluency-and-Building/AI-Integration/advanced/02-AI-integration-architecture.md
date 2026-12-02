# AI Integration · Advanced · Task 2: AI integration architecture

**Output:** Document, Design · **XP:** 300

**Worked example subject:** *Bean & Brew* — a 3-person specialty coffee shop doing ~120 covers a week, selling on Instagram and taking orders on WhatsApp. Swap it for your own and everything else stands.

> **Brief.** Write an integration plan for connecting AI to 5 tools a business uses (email, Google Drive, CRM, WhatsApp Business, website CMS), covering sign-in, least access, activity logs, and data that must never leave.
>
> **Win condition.** An architecture doc with a diagram covering access, logs and data rules.

## What I delivered

### Document

**AI integration architecture — Bean & Brew**

Bean & Brew is a 3-person specialty coffee shop doing ~120 covers a week, selling on Instagram and taking orders on WhatsApp. Written in a warm and plain-spoken tone.

**Goal.** Connect AI to 5 business tools safely.

**Scope (from the brief).**
- Write an integration plan for connecting AI to 5 tools a business uses (email, Google Drive, CRM, WhatsApp Business, website CMS), covering sign-in, least access, activity logs, and data that must never leave — completed with a concrete example below.

**Worked result.**
1. Orders arrive by WhatsApp and get copied into a paper diary — this is the anchor detail the write-up is built around.
2. Captions are written at 11pm after close — it shapes the recommendation below.
3. Supplier invoices are re-typed into a spreadsheet — handled, with the evidence attached.

**Recommendation.** Do the smallest useful version first, measure one number before and after, and keep a human on anything customer- or money-facing.

**Evidence attached:** screenshot(s) of the artefact, the before/after number, and a public link to this document.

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

**Annotations.** One primary action per screen; real copy for Bean & Brew; text contrast ≥ 4.5:1; tap targets ≥ 44px.

**Why each change helps.** The single CTA removes choice paralysis; the proof row answers "can I trust this?"; the mobile frame carries the same hierarchy.

**Export:** PNG/PDF per frame + share link; post the before/after and tag @nexlevr.

## Artifacts

- [`02-AI-integration-architecture.html`](./02-AI-integration-architecture.html) — Design mockup (HTML)
