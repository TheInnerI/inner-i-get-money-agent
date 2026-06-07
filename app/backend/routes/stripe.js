const express = require('express');
const router = express.Router();
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

// POST /webhooks/stripe
router.post('/', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  switch (event.type) {
    case 'checkout.session.completed':
      console.log('[STRIPE] Checkout completed — activate business');
      break;
    case 'invoice.paid':
      console.log('[STRIPE] Subscription paid');
      break;
    case 'invoice.payment_failed':
      console.log('[STRIPE] Payment failed — notify owner');
      break;
    case 'customer.subscription.deleted':
      console.log('[STRIPE] Subscription cancelled');
      break;
  }

  res.sendStatus(200);
});

module.exports = router;
