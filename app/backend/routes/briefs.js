const express = require('express');
const router = express.Router();
const { generateDailyBrief } = require('../services/brief');

// GET /api/briefs/latest
router.get('/latest', async (req, res) => {
  try {
    const brief = await generateDailyBrief();
    res.json({ brief });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
