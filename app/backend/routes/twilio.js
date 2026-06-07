const express = require('express');
const router = express.Router();
const twilio = require('twilio');
const openai = require('../services/openai');
const airtable = require('../services/airtable');

const TWILIO_SID = process.env.TWILIO_ACCOUNT_SID;
const TWILIO_TOKEN = process.env.TWILIO_AUTH_TOKEN;
const TWILIO_NUMBER = process.env.TWILIO_PHONE_NUMBER;
const client = twilio(TWILIO_SID, TWILIO_TOKEN);

// POST /webhooks/twilio/call — missed call handler
router.post('/call', async (req, res) => {
  try {
    const { From: callerNumber, CallStatus, CallDuration, Timestamp } = req.body;

    if (CallStatus !== 'no-answer' && CallStatus !== 'busy') {
      return res.sendStatus(200);
    }

    console.log(`[TWILIO] Missed call from ${callerNumber}`);

    // Look up existing customer
    const existing = await airtable.findCustomerByPhone(callerNumber);
    const isExisting = !!existing;

    // Draft text via OpenAI
    const draft = await openai.draftMissedCallText({
      callerNumber,
      isExisting,
      customerName: existing?.Name || null,
      industry: 'plumbing' // TODO: dynamic per business
    });

    // Save lead
    const lead = await airtable.createLead({
      Phone: callerNumber,
      Source: 'missed_call',
      Status: 'new',
      Urgency: 'medium',
      DraftReply: draft.body,
      Intent: draft.intent,
      NextStep: draft.nextStep,
      CreatedAt: new Date().toISOString()
    });

    // Send SMS immediately (auto-send for missed call recovery)
    await client.messages.create({
      body: draft.body,
      from: TWILIO_NUMBER,
      to: callerNumber
    });

    // Log message
    await airtable.createMessage({
      Lead: [lead.id],
      Direction: 'out',
      Channel: 'sms',
      Body: draft.body,
      Status: 'sent',
      SentAt: new Date().toISOString()
    });

    res.sendStatus(200);
  } catch (err) {
    console.error('[TWILIO] Call webhook error:', err.message);
    res.sendStatus(500);
  }
});

// POST /webhooks/twilio/sms — incoming SMS reply
router.post('/sms', async (req, res) => {
  try {
    const { From: fromNumber, Body: body } = req.body;
    console.log(`[TWILIO] SMS from ${fromNumber}: ${body}`);

    // Check for opt-out
    const optOutWords = ['stop', 'unsubscribe', 'cancel', 'dont text me'];
    if (optOutWords.some(w => body.toLowerCase().includes(w))) {
      await airtable.updateCustomerByPhone(fromNumber, { Status: 'opted_out' });
      console.log(`[TWILIO] ${fromNumber} opted out`);
      return res.sendStatus(200);
    }

    // Log incoming message
    const customer = await airtable.findCustomerByPhone(fromNumber);
    await airtable.createMessage({
      Customer: customer ? [customer.id] : [],
      Direction: 'in',
      Channel: 'sms',
      Body: body,
      Status: 'received',
      SentAt: new Date().toISOString()
    });

    // Draft reply (owner approval required for non-missed-call)
    const reply = await openai.draftReply({ customerNumber: fromNumber, message: body });
    await airtable.createMessage({
      Customer: customer ? [customer.id] : [],
      Direction: 'out',
      Channel: 'sms',
      Body: reply.body,
      Status: 'pending_approval',
      SentAt: new Date().toISOString()
    });

    res.sendStatus(200);
  } catch (err) {
    console.error('[TWILIO] SMS webhook error:', err.message);
    res.sendStatus(500);
  }
});

module.exports = router;
