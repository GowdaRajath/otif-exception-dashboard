# Product Roadmap
## OTIF Exception-Handling Dashboard

**Owner:** Rajath Gowda (Product Owner)
**Horizon:** 3 Phases / ~2 Quarters
**Last Updated:** July 2026

---

## Roadmap Themes

| Phase | Theme | Core Question It Answers |
|---|---|---|
| Phase 1 | **Visibility** | "What OTIF exceptions happened, and why?" |
| Phase 2 | **Prevention** | "Which orders are *at risk* of missing OTIF before they fail?" |
| Phase 3 | **Integration & Scale** | "How do we close the loop with vendors and existing tools?" |

---

## Phase 1 — Visibility (Quarter 1)
**Goal:** Get exceptions detected, classified, and routed within 24 hours — replacing the current manual/month-end process.

**Key deliverables:**
- Exception detection engine (rule-based: late dispatch, short shipment, wrong SKU, damaged, carrier delay, vendor stockout)
- Analyst queue view — daily exception list with filters (category, severity, age)
- Manager rollup view — weekly trend by category, by vendor, by team
- Coordinator "my queue" view — filtered by assigned team
- Manual status tracking: New → In Review → Assigned → Resolved → Closed

**Success criteria (tied to PRD goals):**
- Time-to-detect reduced from ~5 days to <24 hours
- 100% of missed-OTIF orders auto-classified into a root-cause category

**Out of scope for this phase:** predictive alerts, vendor integrations, automated resolution.

---

## Phase 2 — Prevention (Quarter 2, first half)
**Goal:** Shift from reactive detection to proactive risk-flagging — catch orders likely to miss OTIF *before* they do.

**Key deliverables:**
- At-risk order flagging (e.g., order approaching promised ship date with no dispatch scan yet)
- Root-cause pattern surfacing — e.g., "Vendor X has caused 40% of Vendor Stockout exceptions this month"
- Configurable routing rules (replacing static v1 rules) so ops leads can reassign ownership by category without engineering support

**Success criteria:**
- Time-to-resolve reduced by 30% vs. Phase 1 baseline
- ≥3 recurring root-cause patterns surfaced per quarter, feeding into vendor/process reviews

---

## Phase 3 — Integration & Scale (Quarter 2, second half)
**Goal:** Close the loop by connecting the dashboard to existing systems teams already use, and prepare for scale across more warehouses/regions.

**Key deliverables:**
- Integration with ticketing tool (e.g., JIRA/ServiceNow) so exceptions can be actioned in teams' existing workflow instead of a standalone tool
- Vendor-facing notification (auto-alert vendor contact when a Vendor Stockout exception is logged against them)
- Multi-warehouse/region support (config-driven, not hardcoded)

**Success criteria:**
- Overall OTIF % improves by +5 percentage points vs. pre-launch baseline
- Dashboard adopted as system-of-record for exception handling (not a parallel/shadow tool)

---

## Roadmap at a Glance

```
Q1                          Q2 (H1)                    Q2 (H2)
─────────────────────────────────────────────────────────────────
Phase 1: Visibility    →    Phase 2: Prevention    →   Phase 3: Integration & Scale
- Detection engine           - At-risk flagging          - JIRA/ServiceNow integration
- Exception queue            - Pattern surfacing          - Vendor notifications
- Rollup + routing           - Configurable routing       - Multi-warehouse support
```

---

## Why This Sequencing

- **Visibility before prevention:** you can't predict what you can't first reliably detect and classify. Phase 1 builds the data foundation (clean exception classification) that Phase 2's risk-flagging depends on.
- **Prevention before integration:** proving the root-cause patterns are accurate and useful earns the trust needed to push vendor-facing changes and deeper system integrations in Phase 3.
- **Integration last, not first:** tempting to integrate with JIRA/ServiceNow on day one, but doing so before the exception taxonomy and routing logic are validated risks baking a bad process into another team's tool.
