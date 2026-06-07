# Missed Call Recovery Agent

## Purpose
When a business misses a call, instantly text the caller. Qualify the lead. Capture the opportunity before it goes cold.

## Trigger
Twilio webhook: `call_status = no-answer | busy | voicemail`

## Workflow
1. Receive missed call event (caller number, timestamp, call duration)
2. Check if number is existing customer → personalize
3. If new lead → send instant text within 60 seconds
4. Collect qualification info via text conversation
5. Save lead to database
6. Notify owner (push / text / dashboard)

## First Text Template

### Generic (works for any service business)
> Hey, this is [Business Name]. Sorry we missed your call. What service do you need help with? We reply fast.

### Plumbing Emergency
> This is [Business Name]. Sorry we missed your call — we know plumbing issues can't wait. Is this an emergency? Reply YES and we'll call you back in under 5 minutes.

### Painting
> Hey, this is [Business Name]. Sorry we missed your call. Are you looking for interior, exterior, or both? A few quick details and we'll get you a quote within the hour.

### Roofing
> This is [Business Name]. Sorry we missed your call. Is this a repair, replacement, or inspection? We can usually get someone out within 24 hours.

### Real Estate
> Hi, this is [Agent Name] with [Business Name]. Sorry I missed your call. Are you looking to buy, sell, or get a market update? I'll call you back within 10 minutes.

## Follow-Up Sequence (if no reply)

| Time | Message | Goal |
|------|---------|------|
| +0 min | First text (above) | Immediate response |
| +2 hours | "Still here if you need us." | Gentle nudge |
| +24 hours | "Wanted to make sure you got help. Let us know if you still need [service]." | Second chance |
| +7 days | "We're opening a few slots this week. Still interested in a quote?" | Reactivation |

## Reply Handler
When the customer replies, the agent:
1. Parses the intent (need info, wants callback, ready to book)
2. Drafts the next message
3. If emergency → flag HIGH PRIORITY, notify owner immediately
4. If ready to book → ask for preferred time window, suggest slots
5. If asking for price → say "I'll have [Owner] call you with exact pricing"
6. If vague → ask one focused follow-up question

## Opt-Out Handling
If customer replies STOP, UNSUBSCRIBE, or "don't text me":
- Immediately mark as DND (Do Not Disturb)
- Log opt-out with timestamp
- Never message again from any campaign
- Notify owner: "[Number] opted out of texts"

## Owner Notification Template
> 🔔 Missed call from [Number] at [Time]. Instant text sent. [Reply status]. Lead score: [X]/10. [Urgency flag if emergency].

## Tag
#inneri #inneri76 #missed-call-recovery


#inneri #inneri76 #get-money-agent #revenue-recovery
