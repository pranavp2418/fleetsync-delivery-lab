# FleetSync UAT plan and defect triage
## Purpose / scope
Confirm the synthetic pickup and return workflow meets functional requirements FR-01–FR-18. UAT is a business acceptance activity, distinct from automated developer tests and SQL integrity assertions. Manual cases start Not run.
## Entry criteria
Requirements baseline reviewed; versioned prototype accessible; fixture refresh; test users understand demo and expected outcomes; test data fictional.
## Execution
Open UAT workspace, choose case, follow its steps and compare actual/expected. Record status (Pass / Fail / Blocked / Not run) and a concise actual evidence note. Save before changing views. Reset clears locally recorded outcomes. For SQL cases, run python3 tests/validate_sql.py and inspect data/sql-results.csv.
Coverage: data lookup, valid/invalid transitions, charge/telemetry/damage exception handling, audit, validation, user-entered evidence, triage, exports and rollout.
## Defect severity
Critical: unauthorized/unsafe release or severe data integrity failure; immediate hold. High: major workflow blocked; hold until closed. Medium: workaround available; triage. Low: usability/cosmetic; plan for future.
Log case ID, steps, expected, actual, severity, owner and status (Open → In review → Retest → Closed). Re-run original case and surrounding regression paths after fixes.
## Exit and signoff
All 32 cases require evidence and Pass, no open Critical/High defects, no outstanding validation findings and all rollout milestones complete. Release gate is a simulation; no external acceptance/signoff is implied.
## Evidence
Automated model suite and independent SQLite assertions are executed by npm test. Manual UAT register is data/uat-cases.csv. Do not present automated unit results as UAT approval.
