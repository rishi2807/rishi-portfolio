---
layout: case-study.njk
order: 14
featured: false
title: "Building This Portfolio: A Meta Case Study"
shortTitle: "This portfolio"
category: "Meta · Systems"
company: "writerishi.com"
year: "2026–2027"
role: "Solo designer, writer, and builder"
tools: "Eleventy · HTML/CSS/JS · GitHub Pages · Supabase · Resend · GA4"
impact: "Self-designed & coded · Static Eleventy architecture · Open, fast case studies"
summary: "How I built and then upgraded writerishi.com from a single-file static template into an Eleventy-powered portfolio and weekly writing platform."
description: "Meta case study on designing, coding, auditing, and upgrading writerishi.com for speed, clarity, privacy, and weekly writing."
thumb: "/assets/images/previews/building-this-portfolio.webp"
thumbWidth: 1200
thumbHeight: 675
ogImage: "/assets/og/case-study-building-this-portfolio.png"
permalink: "/case-studies/building-this-portfolio/"
---

## Context

Most portfolios only describe work. Building writerishi.com from scratch—without a paid website builder—applied the same skills I use professionally: audience positioning, information architecture, copywriting, technical implementation, and measurement.

## Problem

The first version proved I could ship a custom site fast, but an honest audit surfaced real friction: 12 of 13 case studies sat behind a password/email gate, GA4 only loaded on the homepage, screenshots embedded as base64 pushed case study pages to 1.9–3.6 MB, and the blog was hand-coded HTML with one post.

## My role

Solo designer, content designer, and front-end builder.

## Key decisions

- **Open the case studies:** Removed the access gate so hiring managers and peers can read the work immediately instead of requesting a code.
- **Move to Eleventy + Markdown:** Kept the static GitHub Pages speed and zero hosting cost while adding Markdown posts, tag pages, an Atom/RSS feed, automatic per-post Open Graph images, and a dynamic sitemap.
- **Optimize performance and privacy:** Extracted base64 screenshots into lazy-loaded WebP files, removed silent session fingerprinting, and added a lightweight consent banner holding GA4 until consent.
- **Keep the contact pipeline lightweight:** Retained Supabase + Resend edge notifications for contact messages without loading heavy client SDKs on initial page load.

## Before and after copy

<div class="ba-grid">
  <div class="ba-box before">
    <div class="ba-label">Before · Work list CTA</div>
    <p>"Unlock →" (12 gated rows)</p>
  </div>
  <div class="ba-box after">
    <div class="ba-label">After · Featured cards &amp; list</div>
    <p>"Read case study →" (open, fast, trackable pages)</p>
  </div>
</div>

## Outcome

- Consolidated duplicate pages, removed broken sitemap URLs, standardized on US English, and cut case study image payloads by over 80%.
- Added a clean weekly writing workflow backed by GitHub Actions deployment.

## What I'd do differently

Instrument measurement and performance budgets from day one, and start with a lightweight static generator as soon as a site grows past a single page.
