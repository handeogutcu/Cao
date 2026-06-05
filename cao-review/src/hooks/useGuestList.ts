import { useCallback, useEffect, useMemo, useState } from 'react';

import {
  approveGuest,
  checkInGuest,
  getGuestList as fetchGuestList,
  rejectGuest,
  restoreGuest,
} from '@/services/eventService';
import { blacklistUser, reportUser } from '@/services/reportService';
import { useAuthStore } from '@/store/authStore';
import { GuestRsvpStatus } from '@/types/enums';
import type { MockGuestRsvp } from '@/types/models';
import type { ServiceResult } from '@/types/service';

export function useGuestList(eventId: string) {
  const hostId = useAuthStore((state) => state.user?.id ?? 'user-current');
  const [guests, setGuests] = useState<MockGuestRsvp[]>([]);
  const [activeTab, setActiveTab] = useState<GuestRsvpStatus>(GuestRsvpStatus.Pending);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isActionLoading, setIsActionLoading] = useState(false);

  const loadGuests = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    const result = await fetchGuestList(eventId);

    if (result.error) {
      setError(result.error.message);
      setGuests([]);
    } else {
      setGuests(result.data ?? []);
    }

    setIsLoading(false);
  }, [eventId]);

  useEffect(() => {
    void loadGuests();
  }, [loadGuests]);

  const tabCounts = useMemo(
    () => ({
      [GuestRsvpStatus.Pending]: guests.filter((guest) => guest.status === GuestRsvpStatus.Pending)
        .length,
      [GuestRsvpStatus.Approved]: guests.filter((guest) => guest.status === GuestRsvpStatus.Approved)
        .length,
      [GuestRsvpStatus.Rejected]: guests.filter((guest) => guest.status === GuestRsvpStatus.Rejected)
        .length,
      [GuestRsvpStatus.CheckedIn]: guests.filter(
        (guest) => guest.status === GuestRsvpStatus.CheckedIn,
      ).length,
    }),
    [guests],
  );

  const filteredGuests = useMemo(
    () => guests.filter((guest) => guest.status === activeTab),
    [activeTab, guests],
  );

  const runAction = useCallback(
    async <T,>(action: () => Promise<ServiceResult<T>>) => {
      setIsActionLoading(true);
      const result = await action();
      setIsActionLoading(false);

      if (result.error) {
        return { success: false as const, error: result.error.message };
      }

      await loadGuests();
      return { success: true as const, data: result.data };
    },
    [loadGuests],
  );

  const approve = useCallback(
    (guestRsvpId: string) => runAction(() => approveGuest(guestRsvpId)),
    [runAction],
  );

  const reject = useCallback(
    (guestRsvpId: string) => runAction(() => rejectGuest(guestRsvpId)),
    [runAction],
  );

  const checkIn = useCallback(
    (guestRsvpId: string) => runAction(() => checkInGuest(guestRsvpId)),
    [runAction],
  );

  const restore = useCallback(
    (guestRsvpId: string) => runAction(() => restoreGuest(guestRsvpId)),
    [runAction],
  );

  const report = useCallback(
    async (reportedUserId: string, reason: string) => {
      const result = await reportUser(hostId, reportedUserId, eventId, reason);
      if (result.error) {
        return { success: false as const, error: result.error.message };
      }

      return { success: true as const };
    },
    [eventId, hostId],
  );

  const blacklist = useCallback(
    async (userId: string, reason: string) => {
      const result = await blacklistUser(hostId, userId, reason);
      if (result.error) {
        return { success: false as const, error: result.error.message };
      }

      return { success: true as const };
    },
    [hostId],
  );

  return {
    guests: filteredGuests,
    allGuests: guests,
    activeTab,
    setActiveTab,
    tabCounts,
    isLoading,
    error,
    isActionLoading,
    refresh: loadGuests,
    approve,
    reject,
    checkIn,
    restore,
    report,
    blacklist,
  };
}
