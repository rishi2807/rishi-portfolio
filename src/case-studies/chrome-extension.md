---
layout: case-study.njk
order: 3
featured: true
title: "Chrome Extension: Live UX Writing Audit Tool"
shortTitle: "Chrome extension"
category: "AI & Systems"
company: "Birdeye"
year: "2026"
role: "Solo builder · Discovery, design, and engineering"
tools: "Chrome Extension API · JavaScript · DOM Inspection · chrome.storage.local"
impact: "Live page scoring · PDF/CSV/JSON exports · Competitor benchmarking"
summary: "A Chrome extension I designed and built from scratch to audit live rendered product pages for readability, passive voice, sentence length, and CTA quality."
description: "Case study on building Birdeye UXW Auditor, a Chrome extension that scores live product copy and exports structured PDF, CSV, and JSON audit reports."
thumb: "/assets/images/previews/chrome-extension.webp"
thumbWidth: 1200
thumbHeight: 675
ogImage: "/assets/og/case-study-chrome-extension.png"
permalink: "/case-studies/chrome-extension/"
---

## Context

Birdeye ships features to staging constantly. Design reviews check visual layout, interaction, and accessibility, but UX writing quality on the live rendered product had no systematic check. Existing tools couldn't solve it: Hemingway required manual copy-paste, TRAY lacked passive-voice and UX framing, Grammarly only worked in editable fields, and Acrolinx targeted enterprise marketing governance rather than product UI copy.

## Problem

> "Error messages are vague. Sentences are too long. Copy sounds like it was written by a system, not a person. By the time someone notices, it's already live."

Content audits meant manual spreadsheets, screenshots, and tab-switching. There were zero tools that could audit live rendered B2B SaaS product copy and produce a structured report for PMs and engineers.

## My role

Solo builder from discovery to shipped extension. I defined the UX Clarity scoring model, designed the extension UI, wrote the DOM inspection and scoring logic in JavaScript, built PDF/CSV/JSON export formats, and implemented Phase 2 competitor benchmarking using `chrome.storage.local`.

## Key decisions

- **Audit the live DOM, not pasted text:** Scans rendered product pages directly for Flesch Reading Ease, Flesch-Kincaid grade level, passive voice rate, average sentence length, and weak CTAs.
- **Export for two audiences:** Generates both a PM-ready CSV/PDF report (with score breakdown and verbatim findings) and a structured JSON report, using a consistent naming convention (`uxw-audit_[page-slug]_[YYYY-MM-DD]`).
- **Enable cross-site competitor comparison via browser storage:** Because you can't view two sites in one tab simultaneously, Phase 2 saves a baseline audit in `chrome.storage.local` and compares it side-by-side when you audit a competitor page.

<figure>
  <img src="/assets/images/chrome-extension/screen-01.webp" width="1100" height="330" alt="Extension showing UX Clarity Score of 58, Needs Review, with findings panel open" loading="lazy" decoding="async" />
  <figcaption>Live audit showing a UX Clarity Score with categorized findings.</figcaption>
</figure>

<figure>
  <img src="/assets/images/chrome-extension/screen-03.webp" width="1100" height="376" alt="Findings expanded showing passive voice" loading="lazy" decoding="async" />
  <figcaption>Expanded findings highlighting passive voice and long sentences directly from the rendered UI.</figcaption>
</figure>

<figure>
  <img src="/assets/images/chrome-extension/screen-05.webp" width="1100" height="644" alt="Exported PDF report showing score 73 Good with full findings" loading="lazy" decoding="async" />
  <figcaption>Exported PDF report with score breakdown, signals, and verbatim findings.</figcaption>
</figure>

<figure>
  <img src="/assets/images/chrome-extension/screen-07.webp" width="1100" height="380" alt="Full benchmark comparison table" loading="lazy" decoding="async" />
  <figcaption>Phase 2 competitor comparison table powered by chrome.storage.local.</figcaption>
</figure>

## Before and after copy

<!-- TODO: Add 2–3 real before/after UI copy examples improved after running the extension on live Birdeye pages. -->

## Outcome

- Eliminated manual spreadsheet-and-screenshot audits for live staging and production pages.
- Enabled repeatable UX Clarity scoring, simultaneous PDF/CSV export, and side-by-side competitor benchmarking directly inside Chrome.
- Previously reported portfolio impact: 35% shorter sentences and 25% less passive voice on audited surfaces.

## What I'd do differently

<!-- TODO: Add 2–3 sentences on lessons learned or planned next iterations for the extension. -->
