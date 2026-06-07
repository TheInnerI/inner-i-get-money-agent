# Airtable Integration

## Purpose
Primary database for leads, customers, estimates, messages, reviews.

## Setup
1. Create Airtable base named "Inner I Get Money Agent"
2. Create tables (see below)
3. Generate personal access token at airtable.com/create/tokens
4. Grant scopes: `data.records:read`, `data.records:write`, `schema.bases:read`

## Base Schema

### Table: `businesses`
- Name, Industry, Phone, Email, Owner Name, Twilio Number, Stripe Customer ID, Status

### Table: `customers`
- Name, Phone, Email, Address, Source, First Contact Date, Last Contact Date, Status

### Table: `leads`
- Customer (link), Source, Status, Urgency, Qualification Score, Service Type, Notes, Created At

### Table: `messages`
- Customer (link), Direction (in/out), Channel (sms/email), Body, Status (draft/sent/delivered/failed), Timestamp

### Table: `estimates`
- Customer (link), Amount, Status (draft/sent/accepted/rejected/expired), Sent At, Accepted At

### Table: `reviews`
- Customer (link), Platform, Rating, Review Text, Requested At, Received At, Thank You Sent

### Table: `daily_briefs`
- Date, Metrics JSON, Sent At, Opened At

## API Endpoints (wrapper)
- `GET /api/leads` — list leads
- `POST /api/leads` — create lead
- `PATCH /api/leads/:id` — update lead
- `GET /api/customers` — list customers
- `POST /api/messages` — log message

## Environment Variables
```
AIRTABLE_API_KEY=pat...
AIRTABLE_BASE_ID=app...
```

## Cost
- Free tier: 1,000 records/base, 1,200 API requests/month
- Plus: $12/user/month — 5,000 records, 5,000 API requests/month
- Pro: $24/user/month — 50,000 records, 100,000 API requests/month

## Notes
- Use formula fields for computed values (qualification score display)
- Use views for dashboard filtering ("Today's Follow-Ups", "Pending Approval")
- Webhooks available on Pro plan for real-time sync
