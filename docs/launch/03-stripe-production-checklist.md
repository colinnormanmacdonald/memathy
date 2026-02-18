# Stripe Production Checklist

## 1) Account and products
- [ ] Enable Stripe live mode.
- [ ] Configure business details, statement descriptor, tax settings.
- [ ] Create products/prices in live mode for all `server/plans.js` plan IDs.

## 2) Required env wiring
Set these values in production secret storage:
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `STRIPE_PRICE_STARTER_MONTHLY`
- `STRIPE_PRICE_STARTER_ANNUAL`
- `STRIPE_PRICE_FAMILY_MONTHLY`
- `STRIPE_PRICE_FAMILY_ANNUAL`
- `STRIPE_PRICE_SCHOOL_MONTHLY`
- `STRIPE_PRICE_SCHOOL_ANNUAL`

## 3) Webhooks
- Endpoint: `POST /api/webhooks/stripe`
- Subscribe to:
  - `checkout.session.completed`
  - `customer.subscription.created`
  - `customer.subscription.updated`
  - `customer.subscription.deleted`
  - `invoice.payment_failed`
  - `invoice.paid`

## 4) Checkout and portal UX
- [ ] Verify success/cancel return URLs.
- [ ] Verify billing portal launch from app works for active users.
- [ ] Confirm plan labels/prices in UI match Stripe.

## 5) Billing lifecycle tests
Run in staging with Stripe test clocks:
- [ ] New checkout -> subscription active
- [ ] Cancel at period end
- [ ] Failed payment -> past_due
- [ ] Recovery payment -> active
- [ ] Webhook idempotency check

## 6) Finance operations
- [ ] Configure payout schedule.
- [ ] Configure tax reporting exports.
- [ ] Reconcile Stripe events with internal subscription records weekly.
