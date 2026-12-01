/**
 * Site Worker: donation API routes under /api/*. Every other path is served from dist/ as static assets.
 * Assets never reach this script (assets.run_worker_first is /api/* only), so page views cost no Worker requests.
 */
import Stripe from 'stripe';
import campaign from '../src/features/donations/campaign.json';
import { DONATION_SOURCE, TOTAL_KEY, combineTotals, fetchStripeTotal } from '../src/features/donations/donationTotal.mjs';

const RECOUNT_EVENTS = new Set(['checkout.session.completed', 'charge.refunded']);

const json = (status, body, headers = {}) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', ...headers } });

// Trim: a pasted key with a trailing newline fails as a connection error.
const stripeFor = (env) => new Stripe((env.STRIPE_SECRET_KEY ?? '').trim());

async function createCheckout(request, env) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json(400, { error: 'Invalid request body' });
  }

  const { amount, frequency, firstName, lastName, email, newsletterOptIn } = body ?? {};
  if (!amount || !email || !firstName || !lastName) {
    return json(400, { error: 'Missing required fields' });
  }

  const amountInCents = Math.round(Number(amount) * 100);
  if (!Number.isFinite(amountInCents) || amountInCents < 100) {
    return json(400, { error: 'Minimum donation is $1.00' });
  }

  const isMonthly = frequency === 'monthly';
  const origin = new URL(request.url).origin;

  try {
    const session = await stripeFor(env).checkout.sessions.create({
      mode: isMonthly ? 'subscription' : 'payment',
      line_items: [{
        price_data: {
          currency: 'usd',
          product_data: {
            name: isMonthly ? 'Monthly Donation — OTCA' : 'Donation — OTCA',
            description: 'Supporting trail access preservation in Meadow Vista, CA',
          },
          unit_amount: amountInCents,
          ...(isMonthly ? { recurring: { interval: 'month' } } : {}),
        },
        quantity: 1,
      }],
      customer_email: email,
      billing_address_collection: 'required',
      metadata: {
        source: DONATION_SOURCE,
        firstName,
        lastName,
        newsletterOptIn: newsletterOptIn ? 'true' : 'false',
      },
      success_url: `${origin}/donate/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/donate`,
    });
    return json(200, { url: session.url });
  } catch (err) {
    console.error('Stripe checkout failed:', err.type, err.detail?.message ?? err.message);
    return json(502, { error: 'Could not start checkout. Please try again later.' });
  }
}

async function addToMailchimp(env, { email, firstName, lastName }) {
  const apiKey = env.MAILCHIMP_API_KEY;
  const listId = env.MAILCHIMP_LIST_ID;
  if (!apiKey || !listId) return;

  const serverPrefix = apiKey.split('-').pop();
  const res = await fetch(`https://${serverPrefix}.api.mailchimp.com/3.0/lists/${listId}/members`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${btoa(`user:${apiKey}`)}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email_address: email,
      status: 'subscribed',
      merge_fields: { FNAME: firstName ?? '', LNAME: lastName ?? '' },
    }),
  });

  if (!res.ok) {
    const data = await res.json();
    // 400 "Member Exists" means already subscribed.
    if (data.title !== 'Member Exists') throw new Error(`Mailchimp: ${data.detail ?? data.title}`);
  }
}

async function handleWebhook(request, env) {
  const stripe = stripeFor(env);
  let event;
  try {
    event = await stripe.webhooks.constructEventAsync(
      await request.text(),
      request.headers.get('stripe-signature'),
      (env.STRIPE_WEBHOOK_SECRET ?? '').trim(),
    );
  } catch (err) {
    return new Response(`Webhook error: ${err.message}`, { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const { firstName, lastName, newsletterOptIn } = session.metadata ?? {};
    const email = session.customer_details?.email;
    if (newsletterOptIn === 'true' && email) {
      try {
        await addToMailchimp(env, { email, firstName, lastName });
      } catch (err) {
        // The payment already succeeded; a newsletter failure must not fail the webhook.
        console.error('Mailchimp subscription failed:', err.message);
      }
    }
  }

  if (RECOUNT_EVENTS.has(event.type)) {
    try {
      await env.DONATIONS.put(TOTAL_KEY, JSON.stringify(await fetchStripeTotal(stripe)));
    } catch (err) {
      // A non-2xx makes Stripe retry, so a failed recount heals itself.
      console.error('Donation recount failed:', err.type ?? err.name, err.message);
      return new Response('Recount failed', { status: 500 });
    }
  }

  return json(200, { received: true });
}

async function campaignTotal(env) {
  let online = null;
  try {
    online = await env.DONATIONS.get(TOTAL_KEY, { type: 'json', cacheTtl: 60 });
  } catch (err) {
    console.error('Reading donation total failed:', err.message);
  }
  return json(200, combineTotals(campaign, online), { 'Cache-Control': 'public, max-age=60' });
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    const route = `${request.method} ${pathname}`;

    if (route === 'POST /api/checkout') return createCheckout(request, env);
    if (route === 'POST /api/stripe-webhook') return handleWebhook(request, env);
    if (route === 'GET /api/campaign-total') return campaignTotal(env);
    if (pathname.startsWith('/api/')) return json(404, { error: 'Not found' });
    return env.ASSETS.fetch(request);
  },
};
