/**
 * Online donation total, recounted from Stripe so it can never drift from the payments record.
 * Shared by the site Worker (webhook and /api/campaign-total) and the /donate build.
 */

// Tags Checkout sessions made by the donate form, so other charges on the account don't count.
export const DONATION_SOURCE = 'otca-donate';

// Key in the DONATIONS KV namespace holding the last recount.
export const TOTAL_KEY = 'stripe-total';

export function sumSessions(sessions) {
  let raisedCents = 0;
  let count = 0;
  for (const s of sessions) {
    if (s.metadata?.source !== DONATION_SOURCE || s.payment_status !== 'paid') continue;
    const refunded = s.payment_intent?.latest_charge?.amount_refunded ?? 0;
    const net = s.amount_total - refunded;
    if (net <= 0) continue;
    raisedCents += net;
    count += 1;
  }
  return { raisedCents, count };
}

export async function fetchStripeTotal(stripe) {
  const sessions = [];
  // Expanding the charge needs PaymentIntents: Read and Charges: Read on the restricted key.
  const list = stripe.checkout.sessions.list({
    status: 'complete',
    limit: 100,
    expand: ['data.payment_intent.latest_charge'],
  });
  for await (const s of list) sessions.push(s);
  return { ...sumSessions(sessions), updatedAt: new Date().toISOString() };
}

export function combineTotals(campaign, online) {
  return {
    goal: campaign.goal,
    raised: campaign.offlineRaised + (online?.raisedCents ?? 0) / 100,
    donationCount: campaign.offlineDonations + (online?.count ?? 0),
  };
}
