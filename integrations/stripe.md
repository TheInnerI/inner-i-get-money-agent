# Stripe Integration

## Purpose
Collect monthly subscriptions and setup fees.

## Setup
1. Create Stripe account at stripe.com
2. Create products:
   - Starter — $149/month
   - Pro — $333/month
   - Business — $999/month
3. Create one-time price for setup fees:
   - Starter Setup — $500
   - Pro Setup — $1,500
   - Business Setup — $3,000
4. Get API keys (test + live)
5. Install `stripe` npm package

## Checkout Flow
1. Customer clicks "Get Started" on landing page
2. Select tier + submit setup fee payment
3. Stripe Checkout → payment → redirect to onboarding form
4. Webhook `checkout.session.completed` → activate account
5. Create subscription (monthly billing)

## Webhooks to Handle
- `checkout.session.completed` — payment received, activate business
- `invoice.paid` — subscription paid, keep active
- `invoice.payment_failed` — notify owner + admin, grace period 3 days
- `customer.subscription.deleted` — cancel service, export data

## API Endpoints
- `POST /api/stripe/create-checkout` — create checkout session
- `POST /webhooks/stripe` — handle Stripe events
- `GET /api/billing/status` — current subscription status

## Environment Variables
```
STRIPE_SECRET_KEY=sk_test_... or sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PRICE_STARTER=price_...
STRIPE_PRICE_PRO=price_...
STRIPE_PRICE_BUSINESS=price_...
```

## Cost
- Stripe: 2.9% + $0.30 per transaction
- No monthly fee

## Notes
- Use Stripe Customer Portal for self-service billing management
- Test mode for all development
- Handle webhook signature verification
