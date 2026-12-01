# Deployment Guide

opentrailsca.org runs on **Cloudflare Workers**. Astro builds the pages to `dist/`,
which Cloudflare serves as static assets. A small Worker (`worker/index.mjs`) handles
only the donation API under `/api/*`. Configuration is in `wrangler.jsonc`.

---

## Continuous deployment

Workers Builds is connected to the GitHub repository. Every push to `main`,
including CloudCannon saves, runs:

- **Build command**: `npm run build`
- **Deploy command**: `npx wrangler deploy`

Builds are measured in build minutes, not per deploy, so frequent CMS edits are fine.

## Manual deploy

```bash
npx wrangler login     # once per machine
npm run deploy         # builds, then wrangler deploy
```

## Secrets

The Worker reads these secrets. Set each one with `npx wrangler secret put <NAME>`,
which prompts for the value. Never put a value on the command line or in a file in
the repository.

| Secret | Required | Description |
|--------|----------|-------------|
| `STRIPE_SECRET_KEY` | yes | Restricted live key: Checkout Sessions write, PaymentIntents read, Charges read |
| `STRIPE_WEBHOOK_SECRET` | yes | Signing secret of the Stripe webhook destination |
| `MAILCHIMP_API_KEY` | no | Turns on the newsletter opt-in when set with the list ID |
| `MAILCHIMP_LIST_ID` | no | Mailchimp audience ID |

For local testing with `npm run preview:worker`, put **fake** values in `.dev.vars`
(gitignored).

## Stripe webhook

The Stripe webhook destination points at `https://opentrailsca.org/api/stripe-webhook`
and listens for `checkout.session.completed` and `charge.refunded`. Each event recounts
the online donation total from Stripe and stores it in the `DONATIONS` KV namespace,
which `/api/campaign-total` reads for the meter on `/donate`.

## Custom domain

`opentrailsca.org` DNS is on Cloudflare. The Worker serves the apex domain as a Workers
custom domain; `www` redirects to the apex.

## Security headers

`public/_headers` sets security headers on every page:

- `X-Frame-Options: DENY` — prevents clickjacking
- `X-Content-Type-Options: nosniff` — prevents MIME sniffing
- `X-XSS-Protection: 1; mode=block`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy` — restricts camera, microphone, geolocation
- `Content-Security-Policy` — restricts resource origins

Adjust the CSP in `public/_headers` if you add third-party scripts or fonts.

## Redirects

Add a line to `public/_redirects`:

```
/old-path /new-path 301
```

---

## Pre-deployment checklist

- [ ] Run `npm run build` locally and check for errors
- [ ] Run `npm run check` — no new TypeScript errors
- [ ] Run `npm test` — all unit tests pass
- [ ] Run `npm run preview:worker` and load `/`, `/donate/`, and `/api/campaign-total`
- [ ] Confirm `sitemap-index.xml` and `rss.xml` are generated in `dist/`
