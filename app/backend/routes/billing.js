const express = require('express');
const router = express.Router();
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

// POST /api/billing/create-checkout
router.post('/create-checkout', async (req, res) => {
  try {
    const { tier } = req.body; // 'starter', 'pro', 'business'
    const prices = {
      starter: { setup: 'price_starter_setup', monthly: 'price_starter_monthly' },
      pro: { setup: 'price_pro_setup', monthly: 'price_pro_monthly' },
      business: { setup: 'price_business_setup', monthly: 'price_business_monthly' }
    };

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [{ price: prices[tier].setup, quantity: 1 }],
      success_url: `${req.headers.origin}/onboarding?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.headers.origin}/pricing`
    });

    res.json({ url: session.url });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/billing/webhook — Stripe webhook handler
router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === 'checkout.session.completed') {
    console.log('[STRIPE] Payment received, activate business');
    // TODO: activate business, send onboarding email
  }

  res.sendStatus(200);
});

module.exports = router;
