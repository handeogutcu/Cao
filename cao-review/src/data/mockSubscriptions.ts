import type { MockBillingRecord, MockSubscription } from '@/types/models';
import {
  BillingRecordStatus,
  HostPlanId,
  SubscriptionStatus,
} from '@/types/enums';
import { mockCurrentUser } from '@/data/mockUsers';

export const mockCurrentSubscription: MockSubscription = {
  hostId: mockCurrentUser.id,
  planId: HostPlanId.MonthlyUnlimited,
  status: SubscriptionStatus.Active,
  currentPeriodEnd: '2026-06-22T00:00:00.000Z',
  startedAt: '2026-05-22T00:00:00.000Z',
};

export const mockBillingHistory: MockBillingRecord[] = [
  {
    id: 'bill-001',
    date: '2026-05-22',
    amount: 29,
    currency: 'USD',
    description: 'Monthly Unlimited — May 2026',
    status: BillingRecordStatus.Paid,
  },
  {
    id: 'bill-002',
    date: '2026-04-22',
    amount: 29,
    currency: 'USD',
    description: 'Monthly Unlimited — April 2026',
    status: BillingRecordStatus.Paid,
  },
  {
    id: 'bill-003',
    date: '2026-03-22',
    amount: 29,
    currency: 'USD',
    description: 'Monthly Unlimited — March 2026',
    status: BillingRecordStatus.Paid,
  },
];
