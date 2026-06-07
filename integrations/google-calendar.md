# Google Calendar Integration

## Purpose
Check availability before scheduling, mark jobs as completed (triggers review request), block time for estimates.

## Setup
1. Enable Google Calendar API in Google Cloud Console
2. OAuth 2.0 with `calendar.readonly` and `calendar.events` scopes
3. Store refresh token for background access

## API Endpoints
- `GET /api/calendar/availability` — free/busy for date range
- `POST /api/calendar/event` — create appointment/estimate block
- `POST /api/calendar/webhook` — event change notifications

## Triggers
- Job marked completed → wait 24h → trigger review request workflow
- Estimate scheduled → block calendar → notify customer
- Emergency lead → find next available slot → suggest to customer

## Environment Variables
```
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
GOOGLE_REFRESH_TOKEN=...
```

## Cost
- Google Calendar API: Free

## Notes
- Use `timeMin` and `timeMax` for efficient free/busy queries
- Handle timezone correctly (store business timezone in settings)
- Watch for event deletions/cancellations
