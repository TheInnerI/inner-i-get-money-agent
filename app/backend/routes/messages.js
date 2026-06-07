const express = require('express');
const router = express.Router();
const airtable = require('../services/airtable');
const twilio = require('twilio');

const TWILIO_SID = process.env.TWILIO_ACCOUNT_SID;
const TWILIO_TOKEN = process.env.TWILIO_AUTH_TOKEN;
const TWILIO_NUMBER = process.env.TWILIO_PHONE_NUMBER;
const client = twilio(TWILIO_SID, TWILIO_TOKEN);

// GET /api/messages — list messages
router.get('/', async (req, res) => {
  try {
    const messages = await airtable.getMessages();
    res.json({ messages });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/messages/:id/approve — owner approves draft
router.post('/:id/approve', async (req, res) => {
  try {
    const message = await airtable.getMessage(req.params.id);
    if (!message) return res.status(404).json({ error: 'Message not found' });

    // Get customer phone from linked lead/customer
    const phone = message.Phone || message['Customer Phone'];
    if (!phone) return res.status(400).json({ error: 'No phone number' });

    await client.messages.create({
      body: message.Body,
      from: TWILIO_NUMBER,
      to: phone
    });

    await airtable.updateMessage(req.params.id, { Status: 'sent', SentAt: new Date().toISOString() });
    res.json({ sent: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/messages/:id/reject — owner rejects draft
router.post('/:id/reject', async (req, res) => {
  try {
    await airtable.updateMessage(req.params.id, { Status: 'rejected' });
    res.json({ rejected: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
