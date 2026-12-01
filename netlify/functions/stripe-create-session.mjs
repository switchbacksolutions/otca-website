import Stripe from 'stripe';

export const handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ error: 'Method not allowed' }) };
  }

  let body;
  try {
    body = JSON.parse(event.body ?? '{}');
  } catch {
    return { statusCode: 400, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ error: 'Invalid request body' }) };
  }

  const { amount, frequency, firstName, lastName, email, newsletterOptIn } = body;

  if (!amount || !email || !firstName || !lastName) {
    return { statusCode: 400, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ error: 'Missing required fields' }) };
  }

  const amountInCents = Math.round(Number(amount) * 100);
  if (!Number.isFinite(amountInCents) || amountInCents < 100) {
    return { statusCode: 400, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ error: 'Minimum donation is $1.00' }) };
  }

  // Trim: a pasted key with a trailing newline fails as a connection error.
  const key = (process.env.STRIPE_SECRET_KEY ?? '').trim();
  const stripe = new Stripe(key);
  const isMonthly = frequency === 'monthly';
  const siteUrl = process.env.URL ?? 'http://localhost:8888';

  let session;
  try {
    session = await stripe.checkout.sessions.create({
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
      firstName,
      lastName,
      newsletterOptIn: newsletterOptIn ? 'true' : 'false',
    },
    success_url: `${siteUrl}/donate/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${siteUrl}/donate`,
    });
  } catch (err) {
    // TEMP diagnostic: key shape only, never the value.
    console.error('Stripe checkout failed:', err.type, err.detail?.message ?? err.message, {
      keyLength: key.length,
      keyShape: /^[rs]k_live_[A-Za-z0-9]+$/.test(key),
      keyPrefix: key.slice(0, 8),
    });
    return {
      statusCode: 502,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Could not start checkout. Please try again later.' }),
    };
  }

  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url: session.url }),
  };
};
