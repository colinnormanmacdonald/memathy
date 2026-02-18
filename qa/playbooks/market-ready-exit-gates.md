# Market-Ready Exit Gates

All gates must pass for two consecutive release cycles.

## Product quality gates
- P0 bugs: 0 open
- P1 bugs: 0 open
- Curriculum-integrity gate: pass
- Visual-regression gate: pass
- Accessibility gate: 0 critical/serious violations
- Performance gate: within LCP, CLS, INP budgets

## Usability gates
- Student task success >= 90%
- Parent task success >= 95%
- Teacher task success >= 95%
- Time to first question <= 45 seconds median
- Guided-instruction completion after wrong answer >= 90%

## Reliability gates
- API health checks stable
- Billing webhook failures < 1%
- Backup restore rehearsal passed in current month

## Compliance and operations gates
- Terms, Privacy, Cookies pages current and published
- Support SLA published and monitored
- Incident response process tested
- Data retention and deletion workflow documented

## Go/No-Go decision
- Go only if all critical gates pass.
- No-Go if any curriculum, accessibility, legal, billing, or data integrity gate fails.
