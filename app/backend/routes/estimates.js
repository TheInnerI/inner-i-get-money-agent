const express = require('express');
const router = express.Router();
const airtable = require('../services/airtable');

// GET /api/estimates
router.get('/', async (req, res) => {
  try {
    const estimates = await airtable.getEstimates();
    res.json({ estimates });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/estimates
router.post('/', async (req, res) => {
  try {
    const estimate = await airtable.createEstimate(req.body);
    res.json({ estimate });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH /api/estimates/:id
router.patch('/:id', async (req, res) => {
  try {
    const estimate = await airtable.updateEstimate(req.params.id, req.body);
    res.json({ estimate });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
