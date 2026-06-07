require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const cron = require('node-cron');

const app = express();
const PORT = process.env.PORT || 3000;

// Security
app.use(helmet());
app.use(cors());
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 200 }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static frontend
app.use(express.static('../frontend'));

// Routes
app.use('/webhooks/twilio', require('./routes/twilio'));
app.use('/webhooks/stripe', require('./routes/stripe'));
app.use('/api/leads', require('./routes/leads'));
app.use('/api/messages', require('./routes/messages'));
app.use('/api/estimates', require('./routes/estimates'));
app.use('/api/briefs', require('./routes/briefs'));
app.use('/api/billing', require('./routes/billing'));

// Health
app.get('/health', (req, res) => res.json({ status: 'ok', agent: 'Inner I Get Money Agent', version: '1.0.0' }));

// Daily brief cron (7 AM)
cron.schedule('0 7 * * *', async () => {
  console.log('[CRON] Running daily brief...');
  const { generateDailyBrief } = require('./services/brief');
  await generateDailyBrief();
});

// Estimate follow-up cron (every 6 hours)
cron.schedule('0 */6 * * *', async () => {
  console.log('[CRON] Running estimate follow-up check...');
  const { processEstimateFollowUps } = require('./services/estimates');
  await processEstimateFollowUps();
});

app.listen(PORT, () => {
  console.log(`🚀 Inner I Get Money Agent running on port ${PORT}`);
});
