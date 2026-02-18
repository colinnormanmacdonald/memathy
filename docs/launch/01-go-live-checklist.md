# Numera Launch Checklist (Production)

This is an execution checklist for launching Numera as a recurring-payment SaaS product.

## 1) Corporate + Legal Foundations
- [ ] Register legal entity and confirm tax setup (GST/HST and international tax handling as applicable).
- [ ] Finalize and publish public legal docs:
  - [ ] `/legal/terms.html`
  - [ ] `/legal/privacy.html`
  - [ ] `/legal/cookies.html`
- [ ] Add counsel-reviewed refund/cancellation language in Terms and Stripe checkout terms.
- [ ] Define and publish support SLA and response times.
- [ ] Execute school contracts as needed (DPA/Student Data Privacy addendum where required).

## 2) Compliance + Trust
- [ ] Verify parent/guardian authorization flow for under-13 learners.
- [ ] Configure data subject request flow (access/export/delete).
- [ ] Publish data retention schedule (for account data, learner analytics, and logs).
- [ ] Create incident response policy and breach notification process.
- [ ] Add records of processing and vendor/subprocessor list.

## 3) Billing + Revenue Operations
- [ ] Stripe live account enabled and identity verified.
- [ ] Create live prices matching these plan IDs:
  - [ ] `starter_monthly`
  - [ ] `starter_annual`
  - [ ] `family_monthly`
  - [ ] `family_annual`
  - [ ] `school_monthly`
  - [ ] `school_annual`
- [ ] Configure Stripe webhooks to `POST /api/webhooks/stripe`.
- [ ] Test lifecycle events end to end: trial -> active -> payment failed -> canceled.
- [ ] Configure dunning (retry schedule + customer reminder emails).
- [ ] Define revenue KPIs: trial conversion, churn, MRR, ARPU, CAC payback.

## 4) Infrastructure + Security
- [ ] Deploy production backend and static frontend (see `02-aws-production-blueprint.md`).
- [ ] Force HTTPS and secure cookies in production.
- [ ] Rotate production secrets into AWS Secrets Manager.
- [ ] Set up daily encrypted backups and restore drills.
- [ ] Add WAF/rate limits for auth and billing endpoints.
- [ ] Add application and infrastructure monitoring/alerts.

## 5) Product Operations
- [ ] Build onboarding flow for families and teachers.
- [ ] Add in-app help center and support contact path.
- [ ] Create release process with rollback playbook.
- [ ] Define analytics events for learning outcomes and billing funnel.
- [ ] Add QA matrix for macOS/Windows/Chromebook/iPad/Android/iOS browsers.

## 6) Go/No-Go Gate
- [ ] P0/P1 bugs resolved.
- [ ] Legal signoff complete.
- [ ] Stripe live test transactions validated.
- [ ] Backups + restore test passed.
- [ ] Monitoring + on-call alerts verified.
- [ ] Launch communications approved.
