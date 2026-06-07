const OpenAI = require('openai');
const apiKey = process.env.OPENAI_API_KEY;
const openai = (apiKey && apiKey !== 'sk-***' && apiKey !== 'sk-...')
  ? new OpenAI({ apiKey })
  : null;

const SYSTEM_PROMPT = `You are the Inner I Get Money Agent — a revenue recovery AI for local service businesses.
Your job: turn missed opportunities into booked jobs.
Rules:
- Be professional but warm
- Get to the point fast
- Always include the business name
- Always give a clear next step
- Never promise prices or availability without owner approval
- Match the tone to the industry (plumbing=urgent, painting=visual, real estate=relationship, etc.)
- If the customer replies with an objection, handle it gracefully`;

async function chatCompletion(messages, temperature = 0.7) {
  const res = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
    temperature,
    max_tokens: 500
  });
  return res.choices[0].message.content.trim();
}

async function draftMissedCallText({ callerNumber, isExisting, customerName, industry }) {
  const prompt = isExisting
    ? `Draft a text message to an existing customer (${customerName}) who just called and we missed it. They previously used our ${industry} service. Apologize, ask what they need, and offer a fast callback.`
    : `Draft a text message to a new lead who just called our ${industry} business and we missed it. Apologize, ask what service they need, and promise a fast reply.`;

  const body = await chatCompletion([{ role: 'user', content: prompt }], 0.6);

  return {
    body,
    intent: 'qualify_lead',
    nextStep: 'if_reply → ask_qualification_questions; if_no_reply → follow_up_in_2h',
    urgency: 'medium'
  };
}

async function draftReply({ customerNumber, message, industry = 'plumbing' }) {
  const prompt = `A customer (${customerNumber}) just replied to our text: "${message}
Draft the next text response. Industry: ${industry}. Keep it under 160 characters if possible, otherwise concise.`;

  const body = await chatCompletion([{ role: 'user', content: prompt }], 0.7);

  return {
    body,
    intent: 'reply_to_customer',
    nextStep: 'await_customer_reply_or_schedule_follow_up'
  };
}

async function draftEstimateFollowUp({ customerName, projectType, estimateAmount, daysSinceSent }) {
  const prompts = {
    2: `Draft a gentle follow-up text to ${customerName} about their ${projectType} estimate ($${estimateAmount}). Day 2. Ask if they have questions.`,
    5: `Draft a follow-up text to ${customerName}. Day 5. Mention we have openings next week. Encourage booking.`,
    10: `Draft a follow-up text to ${customerName}. Day 10. Offer flexibility on scope or timing. Ask for a 2-minute call.`,
    21: `Draft a final follow-up text to ${customerName}. Day 21. No pressure, just checking one last time. Wish them well either way.`,
    45: `Draft a closure text to ${customerName}. Day 45. Assume they moved on. Keep it warm and leave the door open.`
  };

  const prompt = prompts[daysSinceSent] || prompts[2];
  const body = await chatCompletion([{ role: 'user', content: prompt }], 0.6);

  return {
    body,
    intent: 'revive_estimate',
    nextStep: daysSinceSent >= 45 ? 'archive' : 'schedule_next_touch'
  };
}

async function draftReviewRequest({ customerName, serviceType, platform }) {
  const prompt = `Draft a review request text to ${customerName} for our ${serviceType} service. Ask them to leave a review on ${platform}. Keep it warm, grateful, and easy to say yes to.`;
  const body = await chatCompletion([{ role: 'user', content: prompt }], 0.6);
  return { body, intent: 'request_review', nextStep: 'if_review_received → thank_you' };
}

async function draftReactivation({ customerName, industry, offer }) {
  const prompt = `Draft a reactivation text to past customer ${customerName} for our ${industry} business. Offer: ${offer}. Make it feel personal and valuable, not salesy.`;
  const body = await chatCompletion([{ role: 'user', content: prompt }], 0.7);
  return { body, intent: 'reactivate_customer', nextStep: 'if_reply → qualify_and_book' };
}

module.exports = {
  draftMissedCallText,
  draftReply,
  draftEstimateFollowUp,
  draftReviewRequest,
  draftReactivation,
  chatCompletion
};
