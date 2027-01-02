---
layout: case-study.njk
order: 1
featured: true
title: "Figma Plugin: Real-Time UX Writing Validator"
shortTitle: "Figma plugin"
category: "AI & Tools"
company: "Birdeye"
year: "2026"
role: "Solo builder · Lead AI Content Designer"
tools: "Figma Plugin API · TypeScript · Deno · OpenAI"
impact: "Instant in-Figma reviews · 16 component rule sets · Employee of the Month"
summary: "A Figma plugin that reviews UI copy against Birdeye's internal style guide the moment a designer selects a text layer—no Slack pings, no async wait."
description: "How Rishi Sharma built a real-time UX writing validator plugin inside Figma using TypeScript, Deno, and OpenAI to eliminate async copy review bottlenecks."
thumb: "/assets/images/previews/figma-plugin.webp"
thumbWidth: 1200
thumbHeight: 675
ogImage: "/assets/og/case-study-figma-plugin.png"
permalink: "/case-studies/figma-plugin/"
---

## Context

At Birdeye, product design moves fast across multiple surfaces. Designers finish a flow, need copy validated against content standards, and ping the content team on Slack. Comments land in Figma hours later, after designers have already moved on—so unreviewed copy sometimes ships as-is.

## Problem

The bottleneck wasn't attention or intent; it was friction. Reviews happened outside the design tool, after the design was already done, in a format that forced context-switching for everyone involved. After auditing three months of manual copy reviews, the failure modes were predictable and repeated across components and teams: passive CTAs, vague error messages, instructions stuffed into placeholders, and unclear form hints.

> The best time to review copy is when a designer is looking at it, not six hours later in a comment thread.

## My role

Solo builder and content designer. I audited three months of reviews, codified the heuristic and style-guide rules for 16 component types (CTA, tooltip, error, helper text, empty state, and more), and built the plugin end-to-end in TypeScript, the Figma Plugin API, Deno, and OpenAI—without engineering support.

## Key decisions

- **Keep the interface minimal:** One panel, three steps. A designer selects one or more text layers, picks the component type from a dropdown, and clicks *Validate content*. The cognitive load belongs in the feedback, not the tool.
- **Pass design context, not isolated strings:** The selection layer reads the selected text node along with its layer name, parent frame, sibling nodes, and page name so suggestions fit the UI context.
- **Write annotations directly onto the Figma canvas:** Validation results attach as structured Figma annotations under a *Content* category—visible alongside Dev Mode properties—showing failed checks and ready-to-use rewrites.

<figure>
  <img src="/assets/images/figma-plugin/screen-01.webp" width="1100" height="350" alt="Birdeye UXW Agent in Figma plugin menu" loading="lazy" decoding="async" />
  <figcaption>The plugin listed under Figma's plugin menu, accessible to the whole design team.</figcaption>
</figure>

<figure>
  <img src="/assets/images/figma-plugin/screen-03.webp" width="1100" height="581" alt="Plugin open alongside a real Figma file being reviewed" loading="lazy" decoding="async" />
  <figcaption>Running live validation directly alongside a production Figma flow.</figcaption>
</figure>

<figure>
  <img src="/assets/images/figma-plugin/screen-06.webp" width="1100" height="672" alt="Not aligned annotation with failed checks and rewrites" loading="lazy" decoding="async" />
  <figcaption>Structured feedback attached directly to the canvas with failed checks and concrete rewrites.</figcaption>
</figure>

<figure>
  <img src="/assets/images/figma-plugin/screen-09.webp" width="1100" height="867" alt="Annotation visible alongside dev panel properties" loading="lazy" decoding="async" />
  <figcaption>Content annotations remain visible alongside engineering properties in Dev Mode.</figcaption>
</figure>

## Before and after copy

<div class="ba-grid">
  <div class="ba-box before">
    <div class="ba-label">Before · CTA</div>
    <p>"Please submit your request"</p>
  </div>
  <div class="ba-box after">
    <div class="ba-label">After · CTA</div>
    <p>"Submit request" — verb-first, concise, action-oriented.</p>
  </div>
</div>

<div class="ba-grid">
  <div class="ba-box before">
    <div class="ba-label">Before · Error</div>
    <p>"Invalid input."</p>
  </div>
  <div class="ba-box after">
    <div class="ba-label">After · Error</div>
    <p>"Enter a valid email address" — specific, states the fix, no blame.</p>
  </div>
</div>

<div class="ba-grid">
  <div class="ba-box before">
    <div class="ba-label">Before · Placeholder</div>
    <p>"Please enter your email address here"</p>
  </div>
  <div class="ba-box after">
    <div class="ba-label">After · Placeholder</div>
    <p>"janesmith@example.com" — an example, not an instruction that disappears on focus.</p>
  </div>
</div>

<div class="ba-grid">
  <div class="ba-box before">
    <div class="ba-label">Before · Form hint</div>
    <p>"ServiceNow entity"</p>
  </div>
  <div class="ba-box after">
    <div class="ba-label">After · Form hint</div>
    <p>"Enter the ServiceNow item name you want to reference" — explains the what and why.</p>
  </div>
</div>

## Outcome

- **Zero wait time:** Designers get style-guide feedback inside Figma without pinging the content team.
- **16 component types covered:** Each component carries its own rule set and annotation output.
- **Recognition:** Recognized as Employee of the Month at Birdeye within 6 months of joining, with the plugin cited directly.

## What I'd do differently

<!-- TODO: Add 2–3 sentences on what you would change in v2 (e.g., rule versioning, telemetry on accepted rewrites, or onboarding designers). -->
