import { mockPlans } from '@/data/mockPlans';
import {
  mockBillingHistory,
  mockCurrentSubscription,
} from '@/data/mockSubscriptions';
import { isSupabaseConfigured } from '@/services/mockMode';
import {
  getMockSubscriptionState,
  setMockSubscriptionState,
} from '@/services/mockState';
import { getSupabaseClient } from '@/services/supabase';
import { SubscriptionStatus, type HostPlanId } from '@/types/enums';
import type { MockBillingRecord, MockPlan, MockSubscription } from '@/types/models';
import { fail, ok, type ServiceResult } from '@/types/service';
import { ServiceErrorCode } from '@/types/service';

export async function getPlans(): Promise<ServiceResult<MockPlan[]>> {
  if (!isSupabaseConfigured()) {
    return ok(mockPlans);
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client.from('host_plans').select('*').eq('active', true);

    if (error) {
      return fail(ServiceErrorCode.Network, error.message);
    }

    return ok((data ?? []) as unknown as MockPlan[]);
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function getHostSubscription(
  hostId: string,
): Promise<ServiceResult<MockSubscription>> {
  if (!hostId) {
    return fail(ServiceErrorCode.Validation, 'Host id is required.');
  }

  if (!isSupabaseConfigured()) {
    const subscription = getMockSubscriptionState();
    if (subscription.hostId !== hostId) {
      return ok({ ...mockCurrentSubscription, hostId });
    }
    return ok(subscription);
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from('host_subscriptions')
      .select('*, host_plans(*)')
      .eq('host_id', hostId)
      .eq('status', SubscriptionStatus.Active)
      .maybeSingle();

    if (error) {
      return fail(ServiceErrorCode.Network, error.message);
    }

    if (!data) {
      return ok({
        hostId,
        planId: null,
        status: SubscriptionStatus.None,
        currentPeriodEnd: null,
        startedAt: null,
      });
    }

    return ok(data as unknown as MockSubscription);
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function upgradeHostPlan(
  hostId: string,
  planId: HostPlanId,
): Promise<ServiceResult<MockSubscription>> {
  if (!hostId || !planId) {
    return fail(ServiceErrorCode.Validation, 'Host id and plan id are required.');
  }

  const plan = mockPlans.find((item) => item.id === planId);
  if (!plan) {
    return fail(ServiceErrorCode.NotFound, 'Plan not found.');
  }

  if (!isSupabaseConfigured()) {
    const now = new Date();
    const periodEnd = new Date(now);
    if (plan.billingInterval === 'monthly') {
      periodEnd.setMonth(periodEnd.getMonth() + 1);
    } else {
      periodEnd.setFullYear(periodEnd.getFullYear() + 1);
    }

    const subscription: MockSubscription = {
      hostId,
      planId,
      status: SubscriptionStatus.Active,
      currentPeriodEnd: periodEnd.toISOString(),
      startedAt: now.toISOString(),
    };

    setMockSubscriptionState(subscription);
    return ok(subscription);
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from('host_subscriptions')
      .upsert({
        host_id: hostId,
        plan_id: planId,
        status: SubscriptionStatus.Active,
        auto_renew: true,
      })
      .select('*')
      .single();

    if (error) {
      return fail(ServiceErrorCode.Network, error.message);
    }

    return ok(data as unknown as MockSubscription);
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function getBillingHistory(
  hostId: string,
): Promise<ServiceResult<MockBillingRecord[]>> {
  if (!hostId) {
    return fail(ServiceErrorCode.Validation, 'Host id is required.');
  }

  if (!isSupabaseConfigured()) {
    return ok(mockBillingHistory);
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from('transactions')
      .select('*')
      .eq('host_id', hostId)
      .order('created_at', { ascending: false });

    if (error) {
      return fail(ServiceErrorCode.Network, error.message);
    }

    return ok((data ?? []) as unknown as MockBillingRecord[]);
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}
