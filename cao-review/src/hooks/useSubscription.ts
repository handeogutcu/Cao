import { useCallback, useEffect, useState } from 'react';

import {
  getBillingHistory,
  getHostSubscription,
  getPlans,
  upgradeHostPlan,
} from '@/services/subscriptionService';
import { useAuthStore } from '@/store/authStore';
import type { HostPlanId } from '@/types/enums';
import type { MockBillingRecord, MockPlan, MockSubscription } from '@/types/models';

export function useSubscription() {
  const hostId = useAuthStore((state) => state.user?.id ?? 'user-current');
  const [subscription, setSubscription] = useState<MockSubscription | null>(null);
  const [plans, setPlans] = useState<MockPlan[]>([]);
  const [billingHistory, setBillingHistory] = useState<MockBillingRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isUpgrading, setIsUpgrading] = useState(false);

  const loadSubscription = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    const [subscriptionResult, plansResult, billingResult] = await Promise.all([
      getHostSubscription(hostId),
      getPlans(),
      getBillingHistory(hostId),
    ]);

    if (subscriptionResult.error) {
      setError(subscriptionResult.error.message);
    } else {
      setSubscription(subscriptionResult.data ?? null);
    }

    setPlans(plansResult.data ?? []);
    setBillingHistory(billingResult.data ?? []);
    setIsLoading(false);
  }, [hostId]);

  useEffect(() => {
    void loadSubscription();
  }, [loadSubscription]);

  const upgrade = useCallback(
    async (planId: HostPlanId) => {
      setIsUpgrading(true);
      const result = await upgradeHostPlan(hostId, planId);
      setIsUpgrading(false);

      if (result.error) {
        return { success: false as const, error: result.error.message };
      }

      await loadSubscription();
      return { success: true as const, subscription: result.data };
    },
    [hostId, loadSubscription],
  );

  return {
    subscription,
    plans,
    billingHistory,
    isLoading,
    error,
    isUpgrading,
    refresh: loadSubscription,
    upgrade,
  };
}
