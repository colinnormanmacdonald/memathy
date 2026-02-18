# Operations Runbook

## Incident severity model
- `SEV-1`: Major outage (login, billing, or core learning path down)
- `SEV-2`: Partial outage/performance issue impacting many users
- `SEV-3`: Minor bug with workaround

## Response flow
1. Detect via alert or support ticket.
2. Assign incident lead.
3. Stabilize (rollback, scale, disable problematic feature).
4. Communicate status every 30 minutes for SEV-1/SEV-2.
5. Resolve and monitor recovery.
6. Publish postmortem within 48 hours.

## Monitoring must-haves
- API latency and error rate
- Auth failure rate
- Stripe webhook failures
- DB CPU/connections/storage
- Client-side crash/error telemetry

## Backup and restore
- Daily automated snapshots
- Restore drill every month
- Validate learner profile data integrity after restore

## Support workflows
- Parent support inbox SLA target: under 24 hours
- School support SLA target: under 8 business hours
- Prebuilt macros for billing, login, and progress-report issues

## Release and rollback
- Deploy during low traffic windows
- Smoke test checklist after every deploy:
  - `/api/health`
  - registration/login
  - checkout session creation
  - learner profile read/write
- Keep previous stable image ready for immediate rollback
