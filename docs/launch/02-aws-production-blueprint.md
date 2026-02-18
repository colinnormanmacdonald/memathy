# AWS Production Blueprint

## Target architecture
- Frontend static app: Amazon S3 + CloudFront
- API: ECS Fargate (or App Runner) running `server/index.js`
- Database: Amazon RDS PostgreSQL (recommended for production scale)
- Secrets: AWS Secrets Manager
- DNS + TLS: Route 53 + ACM certificates
- Observability: CloudWatch logs/metrics + alarms
- Security edge: AWS WAF + Shield Standard

## Why move from SQLite in production
- SQLite is fine for local/prototype use, but limited for multi-instance production writes.
- For reliability at scale, migrate to managed Postgres and use migration tooling.

## Environment variables (production)
- `NODE_ENV=production`
- `PORT=8787`
- `APP_URL=https://app.numera.example`
- `JWT_SECRET=<from Secrets Manager>`
- `TERMS_VERSION=2026-02-16`
- `PRIVACY_VERSION=2026-02-16`
- Stripe keys and all price IDs

## Deployment checklist
- [ ] Build/deploy API container image.
- [ ] Attach private networking/security groups for DB.
- [ ] Configure autoscaling policy (CPU + request count).
- [ ] Set health checks on `/api/health`.
- [ ] Set CloudFront behaviors:
  - `/*` -> static frontend
  - `/api/*` -> API origin
- [ ] Enforce HTTPS and redirect HTTP to HTTPS.
- [ ] Enable CloudFront logging.

## Security controls
- [ ] WAF rules for bot control and auth abuse.
- [ ] Account lockout/rate limit strategy for auth endpoints.
- [ ] Secrets rotation cadence.
- [ ] Principle of least privilege IAM roles.

## Backup and DR
- [ ] Automated DB snapshots daily.
- [ ] PITR enabled for Postgres.
- [ ] Monthly restore simulation in staging.
- [ ] Define RPO/RTO targets.
