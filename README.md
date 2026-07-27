# OTIF Exception-Handling Dashboard

A product case study for a supply chain operations tool that detects, classifies, and routes On-Time-In-Full (OTIF) delivery exceptions — built end-to-end as a Product Owner portfolio project.

## Problem

Supply chain and ops teams typically discover OTIF failures (late deliveries, short shipments, wrong SKUs, damaged goods) only during month-end reporting — long after the customer impact has already happened, with no systematic way to identify root cause or route the issue to the right team.

## What this project covers

This isn't just a UI mockup — it's the full product lifecycle a Product Owner would run:

| Artifact | What it shows |
|---|---|
| [`PRD.md`](./OTIF_Dashboard_PRD.md) | Problem statement, goals & success metrics, user personas, scope, exception taxonomy, risks |
| [`Roadmap.md`](./OTIF_Dashboard_Roadmap.md) | 3-phase roadmap (Visibility → Prevention → Integration) with rationale for sequencing |
| [`Backlog.md`](./OTIF_Dashboard_Backlog.md) | Phase 1 epics, user stories, and acceptance criteria in Given/When/Then format, sized and prioritized |
| [`Dashboard_Mockup.jsx`](./OTIF_Dashboard_Mockup.jsx) | Interactive React mockup — analyst queue, manager rollup, and coordinator queue views |

## Key product decisions

- **Detection before prevention:** Phase 1 focuses purely on reliable exception detection and classification, because predictive risk-flagging (Phase 2) is only trustworthy once the root-cause taxonomy is validated on real data.
- **Static routing before configurable routing:** v1 uses hardcoded team-assignment rules (e.g., Wrong SKU → Warehouse Ops) to ship faster; configurability is deferred to Phase 2 once the rule set is proven.
- **Integration last, not first:** Connecting to existing tools (JIRA/ServiceNow) is deliberately Phase 3 — integrating a shaky process into another team's system of record too early risks baking in bad workflows.

## Tech (mockup)

Built with React, Tailwind, Recharts, and lucide-react icons to simulate a real internal ops dashboard.

## Why this project

Built to demonstrate end-to-end Product Owner thinking — from problem framing and stakeholder needs through to a sequenced roadmap, a sprint-ready backlog, and a tangible user-facing artifact — grounded in a real supply chain domain (OTIF) rather than a generic app clone.
