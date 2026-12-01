import { describe, it, expect } from 'vitest';
import { DONATION_SOURCE, sumSessions, combineTotals } from '../../src/features/donations/donationTotal.mjs';

const session = (amount: number, refunded = 0, overrides: Record<string, unknown> = {}) => ({
  amount_total: amount,
  payment_status: 'paid',
  metadata: { source: DONATION_SOURCE },
  payment_intent: { latest_charge: { amount_refunded: refunded } },
  ...overrides,
});

describe('sumSessions', () => {
  it('adds paid site donations in cents', () => {
    expect(sumSessions([session(2500), session(10000)])).toEqual({ raisedCents: 12500, count: 2 });
  });

  it('ignores sessions not created by the donate form', () => {
    expect(sumSessions([session(2500, 0, { metadata: {} })])).toEqual({ raisedCents: 0, count: 0 });
  });

  it('ignores unpaid sessions', () => {
    expect(sumSessions([session(2500, 0, { payment_status: 'unpaid' })])).toEqual({ raisedCents: 0, count: 0 });
  });

  it('subtracts partial refunds and drops full refunds from the count', () => {
    expect(sumSessions([session(5000, 2000), session(2500, 2500)])).toEqual({ raisedCents: 3000, count: 1 });
  });

  it('treats a payment intent that was not expanded as unrefunded', () => {
    expect(sumSessions([session(2500, 0, { payment_intent: 'pi_123' })])).toEqual({ raisedCents: 2500, count: 1 });
  });
});

describe('combineTotals', () => {
  it('adds online dollars and count to the offline figures', () => {
    const campaign = { goal: 52000, offlineRaised: 17030, offlineDonations: 155 };
    expect(combineTotals(campaign, { raisedCents: 12550, count: 2 })).toEqual({
      goal: 52000,
      raised: 17155.5,
      donationCount: 157,
    });
  });

  it('falls back to offline figures when there is no online total', () => {
    const campaign = { goal: 52000, offlineRaised: 17030, offlineDonations: 155 };
    expect(combineTotals(campaign, null)).toEqual({ goal: 52000, raised: 17030, donationCount: 155 });
  });
});
