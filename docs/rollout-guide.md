# FleetSync rollout, training and hypercare guide
Audience: non-technical customer service, fleet operations and support staff. Hypothetical rollout plan for independent demo.
## Staff quick-start
1. Find booking by ID, customer alias or unit; verify station.
2. Synchronize then verify identity. Do not enter sensitive real identity data.
3. Select inspection outcome (clear, minor, unresolved).
4. Review readiness checkpoints; do not bypass warnings. Ask supervisor to document unresolved damage. Refresh stale telemetry or record recharge where appropriate.
5. Mark Ready only after all checks; complete handover and later Return.
6. In Data validation, review findings and use Investigate. Capture errors in Issue triage, including booking, expected/actual, severity and owner.
7. Record UAT evidence and export required CSVs.
## Change communications
| Audience | Channel | When | Message |
|---|---|---|---|
| Operations leads | Readiness review | T-7 | Scope, ownership, risks, acceptance criteria |
| Staff | 20-minute live walkthrough + quick reference | T-3 | Standard and exception paths |
| QA/data | Triage stand-up | UAT daily | Evidence gaps, validation and blockers |
| Support | Launch briefing | T-1 | Escalation and manual fallback |
| All stakeholders | Status summary | T+1 and T+7 | Adoption feedback, open defects and next actions |
## Go-live and fallback
Pilot at one station; evaluate readiness gate, validate baseline and confirm staff coverage. On blocking defects, stop digital handover, notify supervisor, return to approved manual process and reconcile records when restored. Do not force readiness. Monitor simulated exception counts, training completion, UAT failures and support themes; escalate critical immediately and log owners for remaining issues.
## Training agenda
5 minutes workflow orientation; 7 minutes standard pickup; 5 minutes scenario challenge (low charge/stale/damage); 3 minutes evidence and support handoff. Learners demonstrate a valid pickup and a blocked pickup with documented resolution; manager confirms completion.
