/**
 * Live campaign meter figures: Jeff's offline numbers plus the online total the webhook stored.
 * Never calls Stripe, so page views cost one blob read at most once per CDN cache window.
 */
import { connectLambda, getStore } from '@netlify/blobs';
import campaign from '../../src/features/donations/campaign.json' with { type: 'json' };
import { BLOB_KEY, BLOB_STORE, combineTotals } from '../../src/features/donations/donationTotal.mjs';

export const handler = async (event) => {
  let online = null;
  try {
    connectLambda(event);
    online = await getStore(BLOB_STORE).get(BLOB_KEY, { type: 'json' });
  } catch (err) {
    console.error('Reading donation total failed:', err.message);
  }

  return {
    statusCode: 200,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, max-age=0, must-revalidate',
      'Netlify-CDN-Cache-Control': 'public, s-maxage=60, stale-while-revalidate=60',
    },
    body: JSON.stringify(combineTotals(campaign, online)),
  };
};
