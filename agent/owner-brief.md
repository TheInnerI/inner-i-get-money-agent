# Daily Owner Brief Agent

## Purpose
Every morning, the business owner gets a concise report of what happened yesterday and what needs action today.

## Delivery
- Time: 7:00 AM local time
- Format: Email + optional text summary
- Subject: "[Business Name] — Daily Money Brief [Date]"

## Brief Structure

```
═══════════════════════════════════════
  [Business Name] — Daily Money Brief
  [Day, Month Date, Year]
═══════════════════════════════════════

📞 LEADS YESTERDAY
  Missed calls recovered: [N]
  New leads qualified: [N]
  Leads awaiting reply: [N]

💰 ESTIMATES
  Estimates sent: [N]
  Follow-ups needed today: [N]
  Estimates won: [N] ($[amount])
  Estimates lost: [N]
  Revenue at risk: $[amount]

⭐ REVIEWS
  Review requests sent: [N]
  Reviews received: [N]
  Average rating: [X.X]/5

🔄 REACTIVATION
  Past customers contacted: [N]
  Replies / booked: [N]

⚡ URGENT TODAY
  [List of highest-priority action items]
    → [Lead name] — emergency plumbing, waiting 2 hours
    → [Estimate] — $[amount] at risk, Day 5 follow-up due
    → [Review] — 2-star review needs owner response

📋 FULL OPPORTUNITY LIST
  [Table: Name | Service | Status | Next Action | Value]

💵 MONEY METRICS
  Leads in pipeline: [N]
  Estimates outstanding: [N]
  Potential revenue this week: $[amount]
  Jobs booked this week: [N] ($[amount])

═══════════════════════════════════════
  Reply HELP for commands | Reply STOP to pause briefs
═══════════════════════════════════════
```

## Urgency Triage

### Emergency (notify immediately, don't wait for brief)
- Missed call tagged as emergency (water leak, HVAC down, etc.)
- Negative review detected
- Customer complaint received

### High (top of brief)
- Estimate follow-up Day 2–5
- Lead waiting >4 hours for response
- Past customer replied with interest

### Medium (in brief)
- Estimate follow-up Day 7–10
- Review request pending >3 days
- Reactivation campaign running

### Low (summary only)
- Routine check-ins
- Campaigns with no response yet

## Text Summary (Optional)
For owners who prefer text:
> Morning [Owner]! Yesterday: [N] leads, [N] estimates sent, [N] reviews. Today: [N] follow-ups due, [N] urgent. Full brief: [link]

## Owner Commands (Reply to Brief)
- "SEND [lead_id]" — approve and send drafted message
- "CALL [lead_id]" — flag for owner to call
- "SKIP [lead_id]" — skip this follow-up
- "LATER [lead_id]" — postpone 24 hours
- "HELP" — list all commands

## Tag
#inneri #inneri76 #owner-brief


#inneri #inneri76 #get-money-agent #revenue-recovery
