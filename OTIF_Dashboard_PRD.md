# Product Requirements Document (PRD)
## OTIF Exception-Handling Dashboard

**Author:** Rajath Gowda (Product Owner)
**Status:** Draft v1.0
**Last Updated:** July 2026

---

## 1. Overview

Supply chain and logistics teams track **OTIF (On-Time-In-Full)** as a core KPI — the percentage of orders delivered both on time and with the complete quantity/items ordered. Missing OTIF targets directly impacts customer satisfaction, retention, and downstream costs (expedited shipping, penalties, lost trust).

Today, most teams discover OTIF failures *after the fact* — through monthly reports or customer complaints — with no systematic way to see *why* an order failed or *who* should fix it. This PRD defines a dashboard that surfaces OTIF exceptions in near real-time, classifies their root cause, and routes them for resolution.

---

## 2. Problem Statement

Ops and supply chain teams lack a centralized, real-time view of OTIF exceptions. As a result:

- Exceptions are detected late — often only during month-end reporting.
- There is no standard taxonomy for *why* an order missed OTIF (late dispatch, partial shipment, wrong SKU, damaged goods, carrier delay).
- Accountability is unclear — exceptions don't get routed to the team/person who can actually resolve or prevent them.
- Leadership sees the lagging OTIF % number but not the leading indicators or root causes driving it.

---

## 3. Goals & Success Metrics

| Goal | Metric | Target |
|---|---|---|
| Reduce time-to-detect OTIF exceptions | Avg. time from exception occurrence to flagging | From ~5 days (manual/monthly) to <24 hours |
| Reduce time-to-resolve | Avg. time from flagging to resolution/closure | Baseline TBD → 30% reduction in Phase 2 |
| Improve overall OTIF % | Monthly OTIF % | +5 percentage points within 2 quarters of full rollout |
| Surface root-cause patterns | # of recurring exception patterns identified per quarter (e.g. vendor-specific delays) | ≥3 actionable patterns per quarter |

---

## 4. Users & Personas

**Primary User — Supply Chain Analyst ("Priya")**
Monitors daily order flow, needs to quickly spot which orders are at risk or have already failed OTIF, and why.

**Secondary User — Ops Manager ("Arjun")**
Needs a weekly rollup view: exception volume by category, by team, by vendor — to make resourcing and vendor-management decisions.

**Tertiary User — Warehouse/Logistics Coordinator ("Deepak")**
Gets exceptions routed to him when the root cause is warehouse-side (short-pick, mislabeling, damage) and needs a simple queue to action and close them.

---

## 5. Scope

### In Scope (v1)
- Ingest order + fulfillment data (order date, promised date, actual delivery date, ordered qty vs. shipped qty, SKU match).
- Auto-flag any order that misses OTIF (late OR incomplete OR both).
- Classify exception type using a defined taxonomy (see below).
- Dashboard views: exception queue (analyst), trend/rollup view (manager), my-queue view (coordinator).
- Basic routing: assign exception to a team/owner based on root-cause category.
- Status tracking: New → In Review → Assigned → Resolved → Closed.

### Out of Scope (v1)
- Predictive/preventive alerts (flagging orders *at risk* before they fail) — candidate for Phase 2.
- Direct integration with vendor systems for auto-notification.
- Automated resolution workflows (e.g., auto-reordering).

---

## 6. Exception Taxonomy (Root Cause Categories)

| Category | Description | Typical Owner |
|---|---|---|
| Late Dispatch | Order left warehouse after promised ship date | Warehouse Ops |
| Carrier Delay | Shipped on time but carrier delivered late | Logistics/3PL Team |
| Short Shipment | Fewer units shipped than ordered | Warehouse Ops |
| Wrong SKU | Incorrect item shipped | Warehouse Ops |
| Damaged in Transit | Item arrived damaged | Logistics/3PL Team |
| Vendor Stockout | Upstream supplier couldn't fulfill in time | Procurement |

---

## 7. User Stories (High-Level)

- As a **Supply Chain Analyst**, I want to see all OTIF exceptions from the last 24 hours in one queue, so I can triage them before they escalate.
- As a **Supply Chain Analyst**, I want each exception auto-tagged with a likely root cause, so I don't have to manually investigate every order.
- As an **Ops Manager**, I want a weekly trend view of exceptions by category and by vendor, so I can identify systemic issues.
- As a **Warehouse Coordinator**, I want a filtered queue showing only exceptions assigned to my team, so I can action them without noise from other categories.
- As any user, I want to mark an exception as Resolved with a short note, so there's a record of what was done and why.

*(Full backlog with acceptance criteria comes in Step 4.)*

---

## 8. Assumptions & Dependencies

- Order and fulfillment data is available from an existing OMS/WMS system (for the portfolio project, this will be simulated/mocked data).
- "OTIF" is calculated at the order-line level, then rolled up to order level.
- Routing rules (which team owns which exception type) are static in v1, configurable in a future phase.

---

## 9. Risks

| Risk | Mitigation |
|---|---|
| Root-cause auto-classification may be inaccurate without clean data | Start with rule-based classification (clear logic per category); revisit ML-based classification later |
| Teams may not adopt a new tool without clear ownership | Define routing rules with stakeholder sign-off before launch |
| Data latency could undermine "near real-time" goal | Define acceptable refresh cadence (e.g., hourly batch) as a v1 constraint, not true real-time |

---

## 10. Open Questions

- What's the current baseline OTIF % and exception volume (for realistic target-setting)?
- Should Vendor Stockout exceptions be visible to Procurement directly, or routed through the Ops Manager first?
- Is there an existing ticketing tool (JIRA, ServiceNow) this should integrate with for resolution tracking, or does it stand alone in v1?
