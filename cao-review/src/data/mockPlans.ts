import type { MockPlan } from '@/types/models';
import { BillingCycle, HostPlanId } from '@/types/enums';
import { MOCK_PLAN_PRICES, YEARLY_DISCOUNT_LABEL } from '@/constants/plans';

const MONTHLY_FEATURES = [
  'Unlimited events',
  'Guest approvals',
  'QR tickets',
  'Wallet support',
  'Analytics placeholder',
] as const;

const YEARLY_FEATURES = [
  'Unlimited events',
  'All Monthly features',
  'Discounted yearly pricing',
] as const;

export const monthlyUnlimited: MockPlan = {
  id: HostPlanId.MonthlyUnlimited,
  name: 'Monthly Unlimited',
  billingInterval: BillingCycle.Monthly,
  price: MOCK_PLAN_PRICES.monthlyUnlimited.amount,
  currency: MOCK_PLAN_PRICES.monthlyUnlimited.currency,
  features: [...MONTHLY_FEATURES],
};

export const yearlyUnlimited: MockPlan = {
  id: HostPlanId.YearlyUnlimited,
  name: 'Yearly Unlimited',
  billingInterval: BillingCycle.Yearly,
  price: MOCK_PLAN_PRICES.yearlyUnlimited.amount,
  currency: MOCK_PLAN_PRICES.yearlyUnlimited.currency,
  discountLabel: YEARLY_DISCOUNT_LABEL,
  features: [...YEARLY_FEATURES],
  recommended: true,
};

export const mockPlans: MockPlan[] = [monthlyUnlimited, yearlyUnlimited];
