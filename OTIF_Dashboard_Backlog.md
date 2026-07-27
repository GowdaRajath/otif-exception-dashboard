# Product Backlog — Phase 1 (Visibility)
## OTIF Exception-Handling Dashboard

**Owner:** Rajath Gowda (Product Owner)
**Sprint Format:** 2-week sprints (illustrative)
**Last Updated:** July 2026

---

## Epic 1: Exception Detection Engine
*Detect and classify orders that missed OTIF, using a defined root-cause taxonomy.*

### OTIF-101: As a system, orders that miss OTIF are automatically flagged
**Priority:** P0 | **Story Points:** 8

**Description:** The system compares promised delivery date/qty against actual delivery date/qty for every order-line and flags any mismatch as an OTIF exception.

**Acceptance Criteria:**
- Given an order with actual delivery date later than promised date, when the daily batch runs, then the order is flagged as "Late"
- Given an order with shipped qty less than ordered qty, when the daily batch runs, then the order is flagged as "Short Shipment"
- Given an order that is both late and short-shipped, then it is flagged with both categories (not just one)
- Given an order that met both date and qty targets, then it is NOT flagged

---

### OTIF-102: As a system, flagged exceptions are auto-classified by root cause
**Priority:** P0 | **Story Points:** 13

**Description:** Apply rule-based logic to assign each flagged exception one of six root-cause categories (Late Dispatch, Carrier Delay, Short Shipment, Wrong SKU, Damaged in Transit, Vendor Stockout).

**Acceptance Criteria:**
- Given an order shipped after the promised ship date, then it is classified "Late Dispatch"
- Given an order shipped on time but delivered late, then it is classified "Carrier Delay"
- Given a SKU mismatch between ordered and shipped item, then it is classified "Wrong SKU"
- Given a damage flag from the carrier/warehouse system, then it is classified "Damaged in Transit"
- Given no available classification rule matches, then the exception is tagged "Uncategorized" and surfaced for manual review (not silently dropped)

---

## Epic 2: Analyst Exception Queue
*Give Supply Chain Analysts a working queue to triage exceptions daily.*

### OTIF-103: As a Supply Chain Analyst, I want to see all exceptions from the last 24 hours in one queue
**Priority:** P0 | **Story Points:** 5

**Acceptance Criteria:**
- Given I open the dashboard, then I see a list of all exceptions flagged in the last 24 hours by default
- Given I want a longer window, then I can filter by custom date range
- Each row shows: Order ID, Customer, Root Cause Category, Date Flagged, Status

### OTIF-104: As a Supply Chain Analyst, I want to filter and sort the queue
**Priority:** P1 | **Story Points:** 3

**Acceptance Criteria:**
- Given I'm viewing the queue, then I can filter by root-cause category, status, and assigned team
- Given I click a column header, then results sort ascending/descending by that column

### OTIF-105: As a Supply Chain Analyst, I want to update the status of an exception
**Priority:** P0 | **Story Points:** 5

**Acceptance Criteria:**
- Given I open an exception, then I can change its status among New → In Review → Assigned → Resolved → Closed
- Given I mark an exception Resolved, then I must add a short resolution note (cannot save without one)
- Given a status change is saved, then a timestamp and user name are logged for audit purposes

---

## Epic 3: Manager Rollup View
*Give Ops Managers a trend view across categories, vendors, and teams.*

### OTIF-106: As an Ops Manager, I want a weekly rollup of exceptions by category
**Priority:** P1 | **Story Points:** 8

**Acceptance Criteria:**
- Given I open the rollup view, then I see exception counts grouped by root-cause category for the last 7 days
- Given I want a different time window, then I can toggle between Week / Month / Quarter
- Given a category has zero exceptions, then it still displays (as zero), not omitted

### OTIF-107: As an Ops Manager, I want to see exception trends by vendor
**Priority:** P1 | **Story Points:** 5

**Acceptance Criteria:**
- Given I open the vendor view, then I see exception counts by vendor, sorted highest to lowest
- Given a vendor crosses a defined threshold (e.g., >10 exceptions/month), then that vendor is visually flagged (e.g., highlighted row)

---

## Epic 4: Coordinator Queue & Routing
*Route exceptions to the right team and give coordinators a focused, low-noise queue.*

### OTIF-108: As a system, exceptions are auto-assigned to a team based on root-cause category
**Priority:** P0 | **Story Points:** 5

**Acceptance Criteria:**
- Given an exception is classified "Late Dispatch," "Short Shipment," or "Wrong SKU," then it is auto-assigned to Warehouse Ops
- Given an exception is classified "Carrier Delay" or "Damaged in Transit," then it is auto-assigned to Logistics/3PL Team
- Given an exception is classified "Vendor Stockout," then it is auto-assigned to Procurement

### OTIF-109: As a Warehouse Coordinator, I want a queue filtered to only my team's exceptions
**Priority:** P0 | **Story Points:** 3

**Acceptance Criteria:**
- Given I log in as a Warehouse Ops user, then I only see exceptions assigned to Warehouse Ops by default
- Given I want visibility beyond my team, then I can manually expand the filter (view is not hard-restricted, just defaulted)

---

## Backlog Summary (Phase 1)

| Epic | Stories | Total Points |
|---|---|---|
| Exception Detection Engine | 2 | 21 |
| Analyst Exception Queue | 3 | 13 |
| Manager Rollup View | 2 | 13 |
| Coordinator Queue & Routing | 2 | 8 |
| **Total** | **9** | **55** |

*(At ~20-25 points/sprint for a small team, this is roughly 2-3 sprints — consistent with a Quarter 1 timeline from the roadmap.)*

---

## Definition of Ready (DOR) — applied to all stories above
- Acceptance criteria written and reviewed
- Dependencies identified (e.g., data source availability)
- Story sized by the team (not just the PO)

## Definition of Done (DOD) — applied to all stories above
- Code reviewed and merged
- Acceptance criteria verified in QA/staging
- No P0/P1 bugs open
- Demoed in Sprint Review
