# FleetSync — functional specification and delivery charter

**Release:** independent synthetic case study v1.0 | **Sponsor:** hypothetical regional mobility operator | **Status:** prototype, not production.  
**Goal:** replace manual vehicle pickup verification with a controlled, observable self-service and operations handoff.

## Discovery and scope
Simulated discovery interviews/workshops were represented by personas, not actual stakeholders.
- Customer service: duplicate entry between check-in and reservation tools, unclear readiness.
- Fleet operations: delayed vehicle condition updates, charge and telemetry uncertainty.
- Data engineering: inconsistent reservation and vehicle identifiers, missing readiness context.
- QA and delivery: unclear acceptance criteria, incomplete test evidence and escalation ownership.

In scope: booking lookup, reservation synchronization, identity checkpoint (simulated boolean), pre-trip damage assessment, telemetry/charge readiness, controlled handover and return, exception validation, test register and change readiness. Out of scope: payments, real identity documents, IoT devices, connected vehicle APIs, geolocation, production authentication, real customer data or safety certification.

## Current-state / future-state
| Stage | AS-IS manual | TO-BE controlled handoff | Owner |
|---|---|---|---|
| Booking lookup | Read email, retype identifiers | Filter booking and resolve current vehicle | Customer service |
| Reservation sync | Separate spreadsheet update | Single controlled stage transition | Operations |
| Identity | Manual confirmation with unclear status | Explicit prerequisite before inspection | Customer service |
| Inspection | Paper condition notes | Structured clear/minor/unresolved assessment | Fleet attendant |
| Readiness | Verbal confirmation of charge and condition | Blocking rule checks; charge threshold 25%; stale/unresolved exception routing | Fleet supervisor |
| Handover | Manual signoff and delayed updates | Ready → Active with revalidation | Operations |
| Return | Manual reconciliation | Active → Returned, retained audit events | Operations |

## Process and data flows
Customer/agent → booking lookup → reservation sync → identity checkpoint → fleet inspection → readiness validation → handover → return.  
If low charge → recharge → revalidate. If stale telemetry → refresh → revalidate. If unresolved damage → supervisor note → revalidate. Failure leaves previous lifecycle state unchanged.
Data flow: booking ID, assigned unit and station → reservation domain model → readiness validation → audit history and exception register → UAT and delivery reporting. SQL fixtures separately join reservation, vehicle and station tables; no live data integration.

## Functional rules and acceptance
Canonical functional backlog is data/requirements.csv and the Requirements tab. 18 stories and 32 linked UAT scenarios, including negative paths. Transition functions enforce stage ordering. Readiness is blocked by unsynchronized booking, unverified identity, incomplete inspection, low charge, stale telemetry or unresolved damage. Vehicle ID duplication and invalid stations/charge range flagged in data validation. UI state persists only to browser storage and may be reset.
**Proposed metrics** (not realized business results): check-in cycle time, ready-to-pickup first-pass %, exception aging, duplicate-assignment count, test evidence completeness and support escalations.

## Interface and data contract
Reservation: id, customer alias, station, vehicle class/unit, stage, identity, inspection, charge (0–100%), telemetry freshness, damage state, sync flag, notes, history. Stage action takes reservation and action/detail; returns ok, updated reservation and message. Failure returns unchanged state. SQL schema demonstrates independent relational reconciliation.
Production extension: REST booking integration, idempotent events, server-side SQL transaction and locking, reliable telemetry timestamps, encryption, access control, retention, audit and dashboards. Browser prototype is not production-ready.

## Delivery coordination
| Milestone | Owner | Dependency | Exit artifact |
|---|---|---|---|
| Discovery & baseline | BA + operations | Persona scenarios | Approved scope and process map |
| UX walkthrough | UX + BA | Requirements | Prototype and feedback register |
| Build handoff | Engineering | Functional spec | Working transitions |
| Validation | Data / QA | Fixtures and acceptance rules | SQL findings, automated checks |
| UAT | Business / QA | Versioned prototype | Case evidence, issue register |
| Go/no-go | Product / operations | UAT + critical/high defect clearance | Readiness checklist |
| Training & hypercare | Operations / support | Go decision | Training guide and handoff |

## RAID register (illustrative)
- R01 stale vehicle telemetry: High; fleet supervisor; block release, refresh and retest.
- R02 duplicate unit assignment: Critical; data owner; reconcile source booking assignments; hold release.
- R03 staff readiness: Medium; operations manager; dry-run training and publish quick guide.
- A01 demo data is fictional and operations are browser-local.
- I01 seeded stale telemetry fixture is used for training only.
- D01 acceptance baseline precedes UAT; UAT precedes go/no-go.

## Decisions and communications
Proposed cadence: daily issue review during UAT, weekly milestone/status report, go/no-go owner review. Report RAG status, risks, upcoming decisions, passed/failed/blocked/not-run cases and owners. No production or real stakeholder approval is represented.
