# Twilio Integration

## Purpose
Handle incoming calls, missed call detection, and outbound SMS/Text messages.

## Setup
1. Buy a Twilio phone number ($1.15/month)
2. Configure webhook URL: `https://yourdomain.com/webhooks/twilio/call`
3. Set voice URL to POST to webhook
4. Set status callback URL for call status events

## Webhook Events
- `call-initiated` — call started
- `call-completed` — call ended (check `CallStatus`)
- `call-no-answer` — trigger missed call recovery
- `sms-received` — incoming text reply from customer

## API Endpoints (in app/backend/routes/twilio.js)
- `POST /webhooks/twilio/call` — handle call status
- `POST /webhooks/twilio/sms` — handle incoming SMS
- `POST /api/send-sms` — send outbound SMS (owner approved)

## Environment Variables
```
TWILIO_ACCOUNT_SID=AC...
TWILIO_AUTH_TOKEN=...
TWILIO_PHONE_NUMBER=+1...
```

## Cost
- Phone number: ~$1.15/month
- Inbound SMS: ~$0.0075/msg
- Outbound SMS: ~$0.0075/msg
- Inbound call: ~$0.0085/min
- Outbound call: ~$0.013/min

## Notes
- Use Messaging Service for A2P 10DLC compliance (business texting)
- Register brand + campaign for high-volume sending
- Include opt-out language in first message: "Reply STOP to opt out"
