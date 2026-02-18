# Numera Quality Lab

This folder defines the repeatable process for moving Numera from beta to market-ready with measurable quality gates.

## Cadence
- Weekly: run learner/parent/teacher beta cycle and publish findings.
- Biweekly: run direct competitor benchmark (IXL, Khan Academy, Prodigy, DreamBox).
- Monthly: run pre/post learning pilot and evidence summary.

## Required outputs
- Weekly findings log (`qa/templates/weekly-findings-log.csv`)
- Win/loss benchmark sheet (`qa/benchmark/competitor-scorecard-template.csv`)
- Pilot evidence summary (`qa/evidence/monthly-pre-post-pilot-template.md`)
- Release gate decision (`qa/playbooks/market-ready-exit-gates.md`)

## Automated gates
Use Playwright-based quality gates before each release candidate:
- smoke learning flow
- curriculum integrity
- accessibility (WCAG 2.2 AA baseline)
- core web vitals budget
- visual regression

## Benchmark scoring helper
- Score completed benchmark CSV: `npm run qa:benchmark:score`

Commands are documented in `package.json` under `qa:*` scripts.
