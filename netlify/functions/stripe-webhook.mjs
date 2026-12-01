import Stripe from 'stripe';
import { connectLambda, getStore } from '@netlify/blobs';
import { BLOB_KEY, BLOB_STORE, fetchStripeTotal } from '../../src/features/donations/donationTotal.mjs';

const RECOUNT_EVENTS = new Set(['checkout.session.completed', 'charge.refunded']);

const addToMailchimp = async ({ email, firstName, lastName }) => {
  const apiKey = process.env.MAILCHIMP_API_KEY;
  const listId = process.env.MAILCHIMP_LIST_ID;
  if (!apiKey || !listId) return;

  const serverPrefix = apiKey.split('-').pop();
  const credentials = Buffer.from(`user:${apiKey}`).toString('base64');

  const res = await fetch(
    `https://${serverPrefix}.api.mailchimp.com/3.0/lists/${listId}/members`,
    {
      method: 'POST',
      headers: {
        Authorization: `Basic ${credentials}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email_address: email,
        status: 'subscribed',
        merge_fields: { FNAME: firstName ?? '', LNAME: lastName ?? '' },
      }),
    }
  );

  if (!res.ok) {
    const data = await res.json();
    // 400 with "Member Exists" title is fine — already subscribed
    if (data.title !== 'Member Exists') {
      throw new Error(`Mailchimp: ${data.detail ?? data.title}`);
    }
  }
};

export const handler = async (event) => {
  const sig = event.headers['stripe-signature'];
  // Trim: a pasted key with a trailing newline fails as a connection error.
  const stripe = new Stripe((process.env.STRIPE_SECRET_KEY ?? '').trim());

  let stripeEvent;
  try {
    const rawBody = event.isBase64Encoded
      ? Buffer.from(event.body, 'base64').toString('utf-8')
      : event.body;
    stripeEvent = stripe.webhooks.constructEvent(rawBody, sig, (process.env.STRIPE_WEBHOOK_SECRET ?? '').trim());
  } catch (err) {
    return { statusCode: 400, body: `Webhook error: ${err.message}` };
  }

  if (stripeEvent.type === 'checkout.session.completed') {
    const session = stripeEvent.data.object;
    const { firstName, lastName, newsletterOptIn } = session.metadata ?? {};
    const email = session.customer_details?.email;

    if (newsletterOptIn === 'true' && email) {
      try {
        await addToMailchimp({ email, firstName, lastName });
      } catch (err) {
        // Don't fail the webhook — the payment succeeded even if newsletter fails
        console.error('Mailchimp subscription failed:', err.message);
      }
    }
  }

  if (RECOUNT_EVENTS.has(stripeEvent.type)) {
    try {
      connectLambda(event);
      const total = await fetchStripeTotal(stripe);
      await getStore(BLOB_STORE).setJSON(BLOB_KEY, total);
    } catch (err) {
      // A non-2xx makes Stripe retry, so a failed recount heals itself.
      console.error('Donation recount failed:', err.type ?? err.name, err.message);
      return { statusCode: 500, body: 'Recount failed' };
    }
  }

  return { statusCode: 200, body: JSON.stringify({ received: true }) };
};
