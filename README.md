# LaunchDesk

A working scoped-down version of "idea → live business": a landing page, real
email/password auth, an AI brand-kit generator (Claude), and a real Stripe
subscription checkout. Zero framework libraries for auth/payments/AI — just
Next.js, native `fetch`, and `node:crypto`.

## What's real vs. what's out of scope

**Real and working:**
- Sign up / sign in / sign out (sessions are signed cookies, passwords hashed with scrypt)
- AI brand-kit generation from a URL or idea, calling the Claude API directly
- Stripe Checkout for a real subscription, with a webhook that upgrades the account

**Deliberately out of scope** (needs business-level platform approval, not just code):
- Launching live ads on Meta/TikTok/LinkedIn/X/Google
- Generating video/UGC content
- Auto-posting to social accounts

## Setup

```bash
npm install
cp .env.local.example .env.local
```

Fill in `.env.local`:

| Variable | Where to get it |
|---|---|
| `KV_REST_API_URL` / `KV_REST_API_TOKEN` | Vercel dashboard → Storage → Create Database → **KV** → Connect to this project (auto-fills on deploy; copy the same values locally) |
| `ANTHROPIC_API_KEY` | console.anthropic.com → API Keys |
| `STRIPE_SECRET_KEY` | dashboard.stripe.com → Developers → API keys (use a test key) |
| `STRIPE_PRICE_ID` | Create a recurring Price in the Stripe dashboard, copy its ID |
| `STRIPE_WEBHOOK_SECRET` | `stripe listen --forward-to localhost:3000/api/stripe/webhook` prints this locally, or copy it from your webhook endpoint in the Stripe dashboard once deployed |
| `SESSION_SECRET` | any random 32+ character string |

```bash
npm run dev
```

## Data storage

Users live in Vercel KV (Redis), accessed with plain `fetch` — no SDK, no
schema. This replaced an earlier local-JSON-file version: a serverless
function's filesystem is read-only in production, so a flat file only ever
worked in local dev. If you deploy anywhere other than Vercel, swap the `kv()`
helper in `lib/users.ts` for that host's key-value or Postgres offering —
it's the one file that would need to change.

**If you see `KV_REST_API_URL / KV_REST_API_TOKEN are not set`:** you haven't
connected a KV store to the project yet — see the setup table above.

## Deploying

Works on Vercel as-is. Set the same env vars in the Vercel project settings,
and point your Stripe webhook endpoint at
`https://yourdomain.com/api/stripe/webhook` once deployed.
