const express = require('express');
const router = express.Router();
const airtable = require('../services/airtable');

// GET /api/leads — list all leads
router.get('/', async (req, res) => {
  try {
    const leads = await airtable.getLeads();
    res.json({ leads });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/leads/pending — leads awaiting approval
router.get('/pending', async (req, res) => {
  try {
    const leads = await airtable.getPendingLeads();
    res.json({ leads });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/leads — manual lead creation
router.post('/', async (req, res) => {
  try {
    const lead = await airtable.createLead(req.body);
    res.json({ lead });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH /api/leads/:id — update lead
router.patch('/:id', async (req, res) => {
  try {
    const lead = await airtable.updateLead(req.params.id, req.body);
    res.json({ lead });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
