const airtable = require('./airtable');
const openai = require('./openai');

async function generateDailyBrief() {
  const today = new Date();
  const yesterday = new Date(today); yesterday.setDate(yesterday.getDate() - 1);

  // Aggregate data
  const leads = await airtable.getLeads(`AND(CreatedAt >= '${yesterday.toISOString()}', CreatedAt <= '${today.toISOString()}')`);
  const estimates = await airtable.getEstimates("Status = 'sent'");
  const messages = await airtable.getMessages(`AND(SentAt >= '${yesterday.toISOString()}', SentAt <= '${today.toISOString()}')`);

  const stats = {
    newLeads: leads.filter(l => l.Status === 'new').length,
    recoveredCalls: leads.filter(l => l.Source === 'missed_call').length,
    pendingReplies: leads.filter(l => l.Status === 'awaiting_reply').length,
    estimatesPending: estimates.length,
    revenueAtRisk: estimates.reduce((sum, e) => sum + (e.Amount || 0), 0),
    messagesSent: messages.filter(m => m.Direction === 'out').length
  };

  const brief = {
    date: today.toDateString(),
    stats,
    urgent: [],
    opportunities: [],
    generatedAt: new Date().toISOString()
  };

  // Identify urgents
  const emergencyLeads = leads.filter(l => l.Urgency === 'emergency');
  if (emergencyLeads.length) {
    brief.urgent.push(`🚨 ${emergencyLeads.length} emergency lead(s) need immediate callback`);
  }

  const day5Estimates = estimates.filter(e => {
    const sent = new Date(e.SentAt);
    const days = Math.floor((today - sent) / (1000 * 60 * 60 * 24));
    return days === 5;
  });
  if (day5Estimates.length) {
    brief.urgent.push(`💰 ${day5Estimates.length} estimate(s) need Day 5 follow-up`);
  }

  // Opportunities
  const highScoreLeads = leads.filter(l => l.QualificationScore >= 8);
  if (highScoreLeads.length) {
    brief.opportunities.push(`${highScoreLeads.length} high-score lead(s) ready to book`);
  }

  // Save to Airtable
  await airtable.createDailyBrief({
    Date: today.toISOString().split('T')[0],
    MetricsJson: JSON.stringify(stats),
    SentAt: new Date().toISOString()
  });

  console.log('[BRIEF] Generated:', stats);
  return brief;
}

module.exports = { generateDailyBrief };
