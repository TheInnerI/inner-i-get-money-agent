# Jobber Integration (Future / Business Tier)

## Purpose
Sync jobs, invoices, customers from Jobber CRM.

## Status
SPEC-ONLY. Not implemented in MVP.

## API
- Jobber API v2 (GraphQL)
- Requires OAuth 2.0 authentication

## Planned Sync
- Pull customers from Jobber → Airtable
- Push completed jobs from Jobber → trigger review request
- Pull estimates from Jobber → follow-up workflow
- Sync calendar appointments

## Cost
- Jobber API access: requires Jobber Connect plan ($149/month+)

## Notes
- Build when a customer requests it
- Use webhook-based sync for real-time updates
