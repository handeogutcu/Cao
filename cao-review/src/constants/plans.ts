export const HOST_PLAN_FEATURES = [
  'Unlimited events',
  'Host dashboard',
  'Guest approval workflow',
  'QR ticket check-in',
  'Wallet pass support',
  'Event analytics',
] as const;

export type HostPlanFeature = (typeof HOST_PLAN_FEATURES)[number];

export const YEARLY_DISCOUNT_LABEL = 'Save 28%';

export const MOCK_PLAN_PRICES = {
  monthlyUnlimited: { amount: 29, currency: 'USD', interval: 'month' as const },
  yearlyUnlimited: { amount: 249, currency: 'USD', interval: 'year' as const },
} as const;
