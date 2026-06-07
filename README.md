# Inner I Get Money Agent

Revenue Recovery Layer for local service businesses.

Captures missed calls, form leads, texts, emails, estimates, and old prospects — then turns them into booked jobs, follow-ups, reviews, and repeat business.

## Tagline
> Recover the jobs you already paid to attract.

## What It Does
- Replies to missed calls instantly
- Qualifies new leads with smart questions
- Follows up on cold estimates
- Sends review requests after jobs
- Reactivates past customers seasonally
- Creates daily owner money briefings
- Tracks all open opportunities
- Turns old leads into booked jobs

## Quick Start (Local Development)

```bash
cd inner-i-get-money-agent
npm install
```

### Step 1: Create your `.env` from the example

```bash
cp example.env .env
```

Then **edit `.env`** and replace every placeholder with real values.

```bash
# On Linux / Mac
nano .env

# Or use any text editor
# code .env        # VS Code
# vim .env         # Vim
```

### Step 2: Fill in your API keys

| Variable | What it is | Where to get it |
|----------|-----------|-----------------|
| `OPENAI_API_KEY` | OpenAI API for AI message drafting | [platform.openai.com/api-keys](https://platform.openai.com/api-keys) |
| `TWILIO_ACCOUNT_SID` | Twilio account identifier | [console.twilio.com](https://console.twilio.com) |
| `TWILIO_AUTH_TOKEN` | Twilio auth token | Same as above |
| `TWILIO_PHONE_NUMBER` | Twilio phone number for SMS/calls | Buy one in Twilio console |
| `AIRTABLE_API_KEY` | Airtable personal access token | [airtable.com/create/tokens](https://airtable.com/create/tokens) |
| `AIRTABLE_BASE_ID` | Your Airtable base ID | Found in base URL or API docs |
| `STRIPE_SECRET_KEY` | Stripe secret key for billing | [dashboard.stripe.com/apikeys](https://dashboard.stripe.com/apikeys) |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook endpoint secret | Set up in Stripe dashboard → Webhooks |
| `OWNER_PHONE` | Your phone for approvals & briefs | Your real number, e.g. `+155****567` |

### Step 3: Run it

```bash
npm run dev          # Development with auto-reload
# or
npm start            # Production mode
```

The dashboard opens at `http://localhost:3000`

Health check: `curl http://localhost:3000/health`

## Environment File Reference

- **`example.env`** — checked into git. Contains placeholder values. Copy this to `.env`.
- **`.env`** — ignored by git. Contains your real secrets. Never commit this file.

## Running Tests

```bash
npm test             # Run Jest test suite
```

Tests use mock mode when no real API keys are configured, so they pass out of the box.

## Directory Layout
```
agent/          Agent prompts and SOUL files
app/            Customer web app (frontend + backend)
data/           Industry-specific templates
docs/           Offer docs, pricing, onboarding scripts
integrations/   Integration specs (Twilio, Stripe, etc.)
workflows/      JSON workflow definitions
```

## Deploying to Production

See `deploy.sh` for a reference deployment script. Target: DigitalOcean droplet with Caddy + systemd.

## License
MIT — Inner I Network


#inneri #inneri76 #get-money-agent #revenue-recovery
