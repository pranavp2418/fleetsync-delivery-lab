# FleetSync
**End-to-End Car-Share Digital Onboarding & UAT Delivery Suite**

A self-contained independent business-analysis and digital delivery case study for a fictional regional mobility operator. The web prototype uses 12 synthetic bookings at three stations, a seven-stage lifecycle, exception and readiness rules, 18 functional requirements, 32 traceable manual UAT cases, and an operational release checklist.

## Run locally
Requires Python 3 and Node.js 20+. No third-party packages.
```sh
npm test
npm start
```
Open http://localhost:8080. Start at Overview, launch Pickup workflow, and select FS-1041. Try FS-1048 (low charge), FS-1049 (stale telemetry), and FS-1050 (unresolved damage). Test results, defects and release checklist are browser-local. Reset restores original fixtures.

## Evidence and deliverables
- `docs/delivery-pack.md`: requirements, process flows, interface/data specification, RAID register, coordination and handoff.
- `docs/process-map.html`: current vs future-state visual and exception lanes.
- `data/requirements.csv`: 18 user stories with acceptance criteria, Jira-compatible import structure.
- `data/uat-cases.csv`, `docs/uat-plan.md`: 32 manual UAT scenarios, traceability and triage criteria.
- `data/fixtures.sql`, `data/validation.sql`, `data/sql-results.csv`: reproducible SQLite data integrity check.
- `docs/rollout-guide.md`: change communication, staff training, go-live and hypercare.
- `tests/model.test.js`: automated model and release gate regression checks.

## Boundaries
No real customer data, live fleet, external API, or production deployment for a car-share operator is represented. UAT is deliberately not pre-passed; actual user-entered results are separate from automated regression tests. Process diagrams use HTML and Markdown, not licensed Visio/Lucidchart. CSVs open in Excel and can be adapted to Jira; no paid platform is required or integrated. The simulated charge threshold and damage workflow are illustrative, not an operational safety standard.

Live demo: https://fleetsync-delivery-lab.vercel.app/
