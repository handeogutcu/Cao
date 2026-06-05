import { useCallback, useEffect, useRef, useState } from 'react';

import {
  getHostedEvents,
  getHostGuestRsvps,
  getHostStats,
  unlockEventAddress,
  type HostStats,
} from '@/services/hostService';
import { useAuthStore } from '@/store/authStore';
import { GuestRsvpStatus } from '@/types/enums';
import type { MockEvent, MockGuestRsvp } from '@/types/models';

const GUEST_STATUSES = [
  GuestRsvpStatus.Pending,
  GuestRsvpStatus.Approved,
  GuestRsvpStatus.Rejected,
  GuestRsvpStatus.CheckedIn,
] as const;

export type GuestRsvpsByStatus = Record<GuestRsvpStatus, MockGuestRsvp[]>;

function emptyGuestRsvpsByStatus(): GuestRsvpsByStatus {
  return {
    [GuestRsvpStatus.Pending]: [],
    [GuestRsvpStatus.Approved]: [],
    [GuestRsvpStatus.Rejected]: [],
    [GuestRsvpStatus.CheckedIn]: [],
  };
}

export function useHostDashboard() {
  const hostId = useAuthStore((state) => state.user?.id ?? 'user-current');
  const [hostedEvents, setHostedEvents] = useState<MockEvent[]>([]);
  const [guestRsvpsByStatus, setGuestRsvpsByStatus] = useState<GuestRsvpsByStatus>(
    emptyGuestRsvpsByStatus,
  );
  const [stats, setStats] = useState<HostStats | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const hasLoadedRef = useRef(false);

  const loadDashboard = useCallback(async () => {
    if (!hasLoadedRef.current) {
      setIsLoading(true);
    }
    setError(null);

    await new Promise((resolve) => setTimeout(resolve, 280));

    const [
      eventsResult,
      pendingResult,
      approvedResult,
      rejectedResult,
      checkedInResult,
      statsResult,
    ] = await Promise.all([
      getHostedEvents(hostId),
      getHostGuestRsvps(hostId, GuestRsvpStatus.Pending),
      getHostGuestRsvps(hostId, GuestRsvpStatus.Approved),
      getHostGuestRsvps(hostId, GuestRsvpStatus.Rejected),
      getHostGuestRsvps(hostId, GuestRsvpStatus.CheckedIn),
      getHostStats(hostId),
    ]);

    if (eventsResult.error) {
      setError(eventsResult.error.message);
    } else {
      setHostedEvents(eventsResult.data ?? []);
    }

    setGuestRsvpsByStatus({
      [GuestRsvpStatus.Pending]: pendingResult.data ?? [],
      [GuestRsvpStatus.Approved]: approvedResult.data ?? [],
      [GuestRsvpStatus.Rejected]: rejectedResult.data ?? [],
      [GuestRsvpStatus.CheckedIn]: checkedInResult.data ?? [],
    });
    setStats(statsResult.data ?? null);
    hasLoadedRef.current = true;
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
    guestRsvpsByStatus,
    pendingApprovals: guestRsvpsByStatus[GuestRsvpStatus.Pending],
    stats,
    isLoading,
    error,
    refresh: loadDashboard,
    unlockAddress,
  };
}
