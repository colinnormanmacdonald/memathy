# Numera

Numera is a Chromebook-friendly K-9 mathematics platform with personalized feedback, strand/outcome tracking, PAT and Diploma practice generation, and student work analysis.

## What is included
- Alberta outcome tracker by grade, strand, and outcome code.
- Personalized question selection that targets lower-mastery outcomes.
- Persistent learner profile (per learner name + grade) that tracks concept and error patterns across sessions.
- Session-level non-repeat question generation.
- Pictorial + symbolic math models for each question.
- Dynamic strand mascots, outcome icons, and animated feedback visuals.
- Explicit answer-format guidance (whole number, tenths, hundredths, fraction) on every question.
- Step-by-step warm remediation for incorrect responses.
- Personalized scaffold tiers (worked-example, guided prompts, and concrete-representational-symbolic) based on each learner's response history.
- Stylus/finger drawing workspace with strategy feedback.
- Legacy touch/mouse fallback for drawing on devices that do not support Pointer Events.
- Parent snapshot card with strongest outcome and next focus area.
- Learner Studio avatar badges that update with mastery.
- Mobile dashboard toggle for small screens.
- Device compatibility layer for voice (`auto`, `mute`, or personal clips).
- Numera Voice Studio for personal voice clips (upload audio clips named with keywords like `welcome`, `correct`, `retry`, `hint`, `coach`, `test`).
- Cartoon Numera voice avatar that animates while voice feedback is playing.
- Avatar picker in Numera Voice Studio (Mentor Luna, Explorer Nia, Spark Nova, Guide Sol).
- Offline/PWA support via service worker and `manifest.webmanifest`.
- Company brand assets in `/Users/cmacdonald/Documents/meMathy/assets`:
  - `numera-logo-mark.svg`
  - `numera-wordmark.svg`
  - `numera-brand-banner.svg`
- PAT and Diploma Exam Practice Lab for Grade 6 PAT, Grade 9 PAT, and Grade 12 Diploma:
  - Generates new PAT-style and Diploma-style sets each time.
  - Grade 12 stream supports Mathematics 30-1 and Mathematics 30-2 practice sets.
  - Includes multiple-choice and numerical-response items.
  - Uses wording patterns modeled on released PAT and Diploma materials.
  - Includes answer key toggle with worked steps.
- Personalization Research panel in the sidebar with the learning-science references used to shape feedback/scaffolding decisions.
- SaaS recurring-billing foundation:
  - Account registration, sign-in, and sign-out.
  - Terms/Privacy acceptance capture at registration with versioned consent timestamps.
  - Optional access gate requiring subscription `trialing` or `active` status to unlock learning.
  - Optional 7-day free trial support with card-on-file collection via Stripe Checkout.
  - Stripe checkout + billing portal integration points.
  - Stripe webhook processing for subscription lifecycle updates.
  - All practice generators (PAT, Diploma, unit tests, and cumulative finals) are included in the main bundle.

## Launch Readiness Pack
- Go-live checklist: `/Users/cmacdonald/Documents/meMathy/docs/launch/01-go-live-checklist.md`
- AWS production blueprint: `/Users/cmacdonald/Documents/meMathy/docs/launch/02-aws-production-blueprint.md`
- Stripe production checklist: `/Users/cmacdonald/Documents/meMathy/docs/launch/03-stripe-production-checklist.md`
- Operations runbook: `/Users/cmacdonald/Documents/meMathy/docs/launch/04-ops-runbook.md`
- Legal templates:
  - `/Users/cmacdonald/Documents/meMathy/legal/terms.html`
  - `/Users/cmacdonald/Documents/meMathy/legal/privacy.html`
  - `/Users/cmacdonald/Documents/meMathy/legal/cookies.html`

## Quality Lab (Repeatable Beta + Benchmarking)
- Quality lab overview: `/Users/cmacdonald/Documents/meMathy/qa/README.md`
- Weekly beta protocol: `/Users/cmacdonald/Documents/meMathy/qa/playbooks/weekly-beta-cycle.md`
- Biweekly competitor benchmark: `/Users/cmacdonald/Documents/meMathy/qa/benchmark/biweekly-competitive-review.md`
- Monthly evidence template: `/Users/cmacdonald/Documents/meMathy/qa/evidence/monthly-pre-post-pilot-template.md`
- Market-ready release gates: `/Users/cmacdonald/Documents/meMathy/qa/playbooks/market-ready-exit-gates.md`

### Automated quality gates
1. Install dependencies: `npm install`
2. Install Playwright browser runtime: `npx playwright install chromium`
3. Run all gates: `npm run qa:gate`
4. Run individual gates:
   - Curriculum integrity: `npm run qa:gate:curriculum`
   - Accessibility: `npm run qa:gate:a11y`
   - Performance: `npm run qa:gate:perf`
   - Visual regression: `npm run qa:gate:visual`
5. Update approved snapshots after intended visual changes: `npm run qa:gate:update-snapshots`

### QA hooks
- Local QA hooks are available when running on `localhost`/`127.0.0.1` or with `?qa=1`.
- Browser hook entrypoint: `window.__NUMERA_QA__`
  - `runQuestionBankAudit(...)`
  - `sampleQuestionVariants(...)`
  - `getCurrentQuestion()`
  - `getStateSnapshot()`
  - `getOutcomesForGrade(grade)`

## Alberta source links used
### Curriculum
- [Alberta Mathematics Curriculum](https://www.alberta.ca/curriculum-mathematics)
- [Alberta Curriculum by Subject](https://www.alberta.ca/curriculum-by-subject)

### Provincial Achievement Tests (PAT)
- [Provincial Achievement Tests portal](https://www.alberta.ca/provincial-achievement-tests)
- [Grade 6 Subject Bulletin (2025-2026)](https://www.alberta.ca/system/files/edc-grade-6-subject-bulletin.pdf)
- [Grade 9 Subject Bulletin (2025-2026)](https://www.alberta.ca/system/files/edc-grade-9-subject-bulletin.pdf)

### Grade 6 Math released materials
- [2019-2020](https://publications.education.alberta.ca/assessment/actapg/released-materials/2019-2020/grade-6-mathematics/)
- [2015-2016](https://publications.education.alberta.ca/assessment/actapg/released-materials/2015-2016/grade-6-mathematics/)
- [2013-2014](https://publications.education.alberta.ca/assessment/actapg/released-materials/2013-2014/grade-6-mathematics/)

### Grade 9 Math released materials
- [2019-2020](https://publications.education.alberta.ca/assessment/actapg/released-materials/2019-2020/grade-9-mathematics/)
- [2015-2016](https://publications.education.alberta.ca/assessment/actapg/released-materials/2015-2016/grade-9-mathematics/)
- [2013-2014](https://publications.education.alberta.ca/assessment/actapg/released-materials/2013-2014/grade-9-mathematics/)

### Grade 12 Diploma released materials
- [Diploma Exams overview](https://www.alberta.ca/diploma-exams-overview)
- [Diploma Exams schedules and administration](https://www.alberta.ca/diploma-exams)
- [Mathematics 30-1 exemplars and released materials](https://publications.education.alberta.ca/assessment/diploma-exam-mathematics-30-1/)
- [Mathematics 30-2 exemplars and released materials](https://publications.education.alberta.ca/assessment/diploma-exam-mathematics-30-2/)

### Digital practice tools
- [Quest A+](https://questaplus.alberta.ca/)
- [ABED digital practice tests](https://abed.vretta.com/)

## Personalization Research Basis
- [Hattie & Timperley (2007) The Power of Feedback](https://doi.org/10.3102/003465430298487)
- [Sweller (1988) Cognitive Load During Problem Solving](https://doi.org/10.1207/s15516709cog1202_4)
- [Rosenshine (2012) Principles of Instruction](https://www.aft.org/sites/default/files/periodicals/Rosenshine.pdf)
- [National Research Council (2001) Adding It Up: Helping Children Learn Mathematics](https://nap.nationalacademies.org/catalog/9822/adding-it-up-helping-children-learn-mathematics)

## Run (SaaS Mode)
1. Copy `.env.example` to `.env` and set values.
2. Install dependencies: `npm install`
3. Start app + API: `npm start`
4. Open [http://localhost:8787](http://localhost:8787)
5. In **Account and Billing**, create/sign in to an account and choose a plan.

## iPhone App Icon Install (PWA)
1. Generate app icons (already committed in `/Users/cmacdonald/Documents/meMathy/assets`): `npm run build:icons`
2. Start app: `npm start`
3. Open the app URL in Safari on iPhone.
4. Tap Share -> **Add to Home Screen**.
5. Launch from the new **Numera** icon.

## Run (Frontend-Only Prototype)
1. Open `/Users/cmacdonald/Documents/meMathy/index.html` in a browser.
2. Core learning flows still run, but recurring billing features remain offline.

## Billing API Endpoints
- `GET /api/health`
- `GET /api/auth/session`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/billing/plans`
- `GET /api/billing/subscription`
- `POST /api/billing/checkout-session`
- `POST /api/billing/portal-session`
- `POST /api/webhooks/stripe`

## Ops Notes
- Local SQLite DB path: `server/data/numera.db`
- Set secure values in production:
  - `NODE_ENV=production`
  - strong `JWT_SECRET`
  - `TERMS_VERSION` and `PRIVACY_VERSION` (for consent auditing)
  - `ENFORCE_TRIAL_PAYWALL=true` to require trial/subscription before learning access
  - Stripe keys and Stripe price IDs
  - webhook endpoint to `/api/webhooks/stripe`
