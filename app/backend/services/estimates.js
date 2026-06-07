const airtable = require('./airtable');
const openai = require('./openai');
const twilio = require('twilio');

const TWILIO_SID = process.env.TWILIO_ACCOUNT_SID;
const TWILIO_TOKEN = process.env.TWILIO_AUTH_TOKEN;
const TWILIO_NUMBER = process.env.TWILIO_PHONE_NUMBER;
const twilioClient = twilio(TWILIO_SID, TWILIO_TOKEN);

async function processEstimateFollowUps() {
  const today = new Date();
  const estimates = await airtable.getPendingEstimates();

  for (const est of estimates) {
    const sentAt = new Date(est.SentAt);
    const daysSince = Math.floor((today - sentAt) / (1000 * 60 * 60 * 24));

    // Map days to touch points
    const touchDays = [2, 5, 10, 21, 45];
    if (!touchDays.includes(daysSince)) continue;

    console.log(`[ESTIMATE] Follow-up for ${est.Customer} — Day ${daysSince}`);

    const draft = await openai.draftEstimateFollowUp({
      customerName: est['Customer Name'] || 'there',
      projectType: est.ProjectType || 'project',
      estimateAmount: est.Amount || 0,
      daysSinceSent: daysSince
    });

    // Save draft message for owner approval
    await airtable.createMessage({
      Estimate: [est.id],
      Direction: 'out',
      Channel: 'sms',
      Body: draft.body,
      Status: 'pending_approval',
      SentAt: new Date().toISOString()
    });

    // Update estimate last follow-up
    await airtable.updateEstimate(est.id, { LastFollowUp: new Date().toISOString() });
  }
}

module.exports = { processEstimateFollowUps };
