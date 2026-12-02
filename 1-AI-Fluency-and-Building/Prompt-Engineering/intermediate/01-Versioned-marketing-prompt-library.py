#!/usr/bin/env python3
"""Versioned marketing prompt library — versioned prompt library.

Prompts for 5 marketing jobs, tracked over time.

A small, dependency-free reference implementation: prompts are stored with a
version and a changelog so improvements are traceable.
"""
from __future__ import annotations

PROMPTS = {
    "content_calendar": {
        "v2": "You are a social lead for Bean & Brew. Produce a 2-week content calendar "
              "as a table (date, channel, topic, goal). Plain-spoken tone, no hype.",
        "changelog": ["v1: initial", "v2: added channel + goal columns"],
    },
    "ad_copy": {
        "v2": "Write 5 ad copy variants for Bean & Brew. One clear benefit each, <= 90 chars, "
              "no superlatives.",
        "changelog": ["v1: initial", "v2: length cap + no superlatives"],
    },
    "newsletter": {
        "v1": "Draft a Bean & Brew newsletter: one story, one offer, one CTA.",
        "changelog": ["v1: initial"],
    },
    "seo_outline": {
        "v1": "Outline a blog post for Bean & Brew targeting the given keyword; H2/H3 only.",
        "changelog": ["v1: initial"],
    },
    "faq": {
        "v1": "Write 8 Bean & Brew customer FAQs with concise answers.",
        "changelog": ["v1: initial"],
    },
}


def latest(key: str) -> str:
    versions = sorted(k for k in PROMPTS[key] if k.startswith("v"))
    return PROMPTS[key][versions[-1]]


def changelog(key: str) -> list[str]:
    return PROMPTS[key]["changelog"]


if __name__ == "__main__":
    for name in PROMPTS:
        print(f"== {name} ({latest(name)[:40]}...)")
        for line in changelog(name):
            print("   -", line)
