# Gmail Integration

## Purpose
Parse incoming email leads, send follow-up emails, deliver daily brief.

## Setup
1. Enable Gmail API in Google Cloud Console
2. OAuth 2.0 consent screen (internal or external)
3. Create OAuth credentials (Web application)
4. Add scopes: `gmail.readonly`, `gmail.send`, `gmail.modify`
5. Install `googleapis` npm package

## API Endpoints
- `GET /auth/google` — start OAuth flow
- `GET /auth/google/callback` — complete OAuth
- `POST /api/email/parse` — parse new emails for leads
- `POST /api/email/send` — send email follow-up

## Lead Parsing Rules
- Monitor `INBOX` for new unread emails
- Filter: subject contains "estimate", "quote", "service", "contact", "inquiry"
- Extract: name, email, phone, message body
- Create lead record if not duplicate

## Environment Variables
```
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
GOOGLE_REDIRECT_URI=https://yourdomain.com/auth/google/callback
```

## Cost
- Gmail API: Free tier = 1 billion quota units/day (more than enough)

## Notes
- Use Pub/Sub for real-time email notifications instead of polling
- Handle bounces and delivery failures
- Respect CAN-SPAM: include business address + opt-out
