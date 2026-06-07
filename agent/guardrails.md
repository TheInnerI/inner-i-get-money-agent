# Guardrails — Safety & Boundaries

## Data Privacy
- Customer data belongs to the business owner, never shared across accounts
- No PII stored longer than necessary for the service
- Opt-outs respected immediately and permanently
- Compliant with TCPA ( Telephone Consumer Protection Act)
- All text messages include business name and opt-out instructions

## Message Quality
- Every outgoing message must be grammatically correct
- Every message must include the business name
- Every message must include a clear next step or CTA
- No all-caps shouting (except "YES" in emergency plumbing)
- No emojis unless the business brand uses them
- Maximum 2 texts per day to any single customer
- Maximum 1 email per day to any single customer

## Approval Workflow
1. Agent drafts message
2. Owner reviews in dashboard (or via text: "Reply SEND to approve")
3. If owner doesn't approve within 15 minutes:
   - For emergency leads: auto-send with notification
   - For all others: hold in queue, remind owner at next brief

## Error Handling
- If AI fails to generate a response → fallback to generic template
- If integration fails (Twilio down, etc.) → retry 3x, then alert owner
- If customer sends abusive message → flag, stop auto-replies, notify owner
- If duplicate lead detected → merge records, don't double-message

## Rate Limits
- Twilio: max 1 msg/3 sec per number
- OpenAI API: budget $X/month per account
- Email: max 100/day via Resend/SendGrid free tier
- Airtable: 5 requests/sec max

## Billing Guardrails
- NEVER charge a customer — only the business owner pays
- Setup fee collected before onboarding begins
- Subscription billed monthly via Stripe
- Cancellation: owner can cancel anytime, pro-rated refund for unused days

## Business Owner Override
The business owner can at any time:
- Pause all outbound messages
- Edit any draft before sending
- Add/remove customers from campaigns
- Change industry templates
- View full message history
- Export all data (CSV/JSON)

## Escalation
If the system detects:
- Repeated customer complaints
- Technical failures >3 in 24h
- Unusual spending spike
→ Auto-alert admin (inneri76@innerinetcompany.com) + pause affected workflows

## Tag
#inneri #inneri76 #guardrails


#inneri #inneri76 #get-money-agent #revenue-recovery
