import { useCallback, useEffect, useState } from 'react';

import {
  getHostedEvents,
  getHostStats,
  getPendingApprovals,
  unlockEventAddress,
  type HostStats,
} from '@/services/hostService';
import { getHostSubscription } from '@/services/subscriptionService';
import { useAuthStore } from '@/store/authStore';
import type { MockEvent, MockGuestRsvp, MockSubscription } from '@/types/models';

export function useHostDashboard() {
  const hostId = useAuthStore((state) => state.user?.id ?? 'user-current');
  const [hostedEvents, setHostedEvents] = useState<MockEvent[]>([]);
  const [pendingApprovals, setPendingApprovals] = useState<MockGuestRsvp[]>([]);
  const [stats, setStats] = useState<HostStats | null>(null);
  const [subscription, setSubscription] = useState<MockSubscription | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadDashboard = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    await new Promise((resolve) => setTimeout(resolve, 280));

    const [eventsResult, pendingResult, statsResult, subscriptionResult] = await Promise.all([
      getHostedEvents(hostId),
      getPendingApprovals(hostId),
      getHostStats(hostId),
      getHostSubscription(hostId),
    ]);

    if (eventsResult.error) {
      setError(eventsResult.error.message);
    } else {
      setHostedEvents(eventsResult.data ?? []);
    }

    setPendingApprovals(pendingResult.data ?? []);
    setStats(statsResult.data ?? null);
    setSubscription(subscriptionResult.data ?? null);
    setIsLoading(false);
  }, [hostId]);

  useEffect(() => {
    void loadDashboard();
  }, [loadDashboard]);

  const unlockAddress = useCallback(
    async (eventId: string) => {
      const result = await unlockEventAddress(eventId);

      if (result.error) {
        return { success: false as const, error: result.error.message };
      }

      await loadDashboard();
      return { success: true as const, event: result.data };
    },
    [loadDashboard],
  );

  return {
    hostedEvents,
    pendingApprovals,
    stats,
    subscription,
    isLoading,
    error,
    refresh: loadDashboard,
    unlockAddress,
  };
}
