import { useCallback, useEffect, useMemo, useState } from 'react';

import { copy } from '@/constants/copy';
import {
  getEventById,
  getInviteLinkGuestRsvpStatus,
  registerInviteLinkGuest,
  requestAccess as requestAccessService,
  validateInviteCode as validateInviteCodeService,
} from '@/services/eventService';
import { getRsvpStatusForEvent } from '@/services/notificationService';
import { getMyTickets } from '@/services/ticketService';
import { useAuthStore } from '@/store/authStore';
import { useInviteAccessStore } from '@/store/inviteAccessStore';
import { useInviteLinkGuestStore } from '@/store/inviteLinkGuestStore';
import { useInviteLinkSessionStore } from '@/store/inviteLinkSessionStore';
import { GuestRsvpStatus, TicketStatus } from '@/types/enums';
import type { MockEvent, MockTicket } from '@/types/models';
import { resolveGuestAccessState } from '@/utils/eventAccessFlow';
import { resolveEventCtaState, type EventCtaState } from '@/utils/eventCtaState';
import {
  hasInviteCodeAccess,
  isEventHostOrCoHost,
  isInviteOnlyEvent,
  needsInviteCodeToView,
} from '@/utils/eventDiscovery';

type UseEventDetailOptions = {
  inviteCode?: string;
};

export function useEventDetail(eventId: string, options: UseEventDetailOptions = {}) {
  const user = useAuthStore((state) => state.user);
  const userId = user?.id;
  const isAuthenticated = user != null;
  const unlockedEvents = useInviteAccessStore((state) =>
    userId ? state.unlockedByUser[userId] : undefined,
  );
  const inviteLinkSessionUnlocked = useInviteLinkSessionStore((state) =>
    Boolean(state.unlockedEventIds[eventId]),
  );
  const inviteLinkGuest = useInviteLinkGuestStore((state) => state.guestsByEventId[eventId]);
  const hydrateInviteLinkGuests = useInviteLinkGuestStore((state) => state.hydrate);
  const isInviteLinkGuestHydrated = useInviteLinkGuestStore((state) => state.isHydrated);
  const [event, setEvent] = useState<MockEvent | null>(null);
  const [ticket, setTicket] = useState<MockTicket | null>(null);
  const [rsvpStatus, setRsvpStatus] = useState<GuestRsvpStatus | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [inviteError, setInviteError] = useState<string | null>(null);
  const [autoInviteAttempted, setAutoInviteAttempted] = useState(false);

  useEffect(() => {
    if (!isInviteLinkGuestHydrated) {
      void hydrateInviteLinkGuests();
    }
  }, [hydrateInviteLinkGuests, isInviteLinkGuestHydrated]);

  const loadEvent = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    await new Promise((resolve) => setTimeout(resolve, 300));

    const result = await getEventById(eventId);

    if (result.error || !result.data) {
      setError(result.error?.message ?? copy.errors.eventNotFound);
      setEvent(null);
      setTicket(null);
      setRsvpStatus(null);
      setIsLoading(false);
      return;
    }

    setEvent(result.data);

    if (userId) {
      const [ticketsResult, rsvpResult] = await Promise.all([
        getMyTickets(userId),
        getRsvpStatusForEvent(eventId, userId),
      ]);

      setTicket(
        ticketsResult.data?.find(
          (entry) => entry.eventId === eventId && entry.guestId === userId,
        ) ?? null,
      );
      setRsvpStatus(rsvpResult.data ?? null);
    } else {
      const guestRsvpStatus = getInviteLinkGuestRsvpStatus(eventId);
      setRsvpStatus(guestRsvpStatus);
      setTicket(null);
    }

    setIsLoading(false);
  }, [eventId, userId]);

  useEffect(() => {
    void loadEvent();
  }, [loadEvent]);

  const hasInviteAccess = useMemo(() => {
    if (!event) {
      return true;
    }

    return hasInviteCodeAccess(event, userId);
  }, [event, inviteLinkSessionUnlocked, unlockedEvents, userId]);

  const isInviteLinkGuestJoin = useMemo(() => {
    if (!event || isAuthenticated) {
      return false;
    }

    return isInviteOnlyEvent(event) && hasInviteAccess;
  }, [event, hasInviteAccess, isAuthenticated]);

  const isDetailLocked = useMemo(() => {
    if (!event) {
      return false;
    }

    return needsInviteCodeToView(event, userId);
  }, [event, hasInviteAccess, userId]);

  const isHost = useMemo(() => {
    if (!event) {
      return false;
    }

    return isEventHostOrCoHost(event, userId);
  }, [event, userId]);

  const accessState = useMemo(() => {
    if (!event) {
      return null;
    }

    return resolveGuestAccessState({
      event,
      rsvpStatus,
      ticket,
    });
  }, [event, rsvpStatus, ticket]);

  const canViewExactAddress = useMemo(() => {
    if (!event) {
      return false;
    }

    if (!event.addressHidden) {
      return true;
    }

    if (!isAuthenticated) {
      return false;
    }

    return (
      rsvpStatus === GuestRsvpStatus.Approved ||
      rsvpStatus === GuestRsvpStatus.CheckedIn ||
      ticket?.status === TicketStatus.Approved ||
      ticket?.status === TicketStatus.CheckedIn
    );
  }, [event, isAuthenticated, rsvpStatus, ticket?.status]);

  const ctaState: EventCtaState | null = useMemo(() => {
    if (!event || isDetailLocked) {
      return null;
    }

    return resolveEventCtaState(event, rsvpStatus, ticket, hasInviteAccess);
  }, [event, hasInviteAccess, isDetailLocked, rsvpStatus, ticket]);

  const submitInviteCode = useCallback(
    async (code: string) => {
      if (!event) {
        return { success: false as const, error: copy.errors.eventNotFound };
      }

      setIsSubmitting(true);
      setInviteError(null);

      const result = await validateInviteCodeService(event.id, code, userId ?? undefined);
      setIsSubmitting(false);

      if (result.error) {
        setInviteError(result.error.message);
        return { success: false as const, error: result.error.message };
      }

      if (!result.data) {
        setInviteError(copy.eventDetail.inviteCode.invalid);
        return { success: false as const, error: copy.eventDetail.inviteCode.invalid };
      }

      await loadEvent();
      return { success: true as const };
    },
    [event, loadEvent, userId],
  );

  useEffect(() => {
    const inviteCode = options.inviteCode?.trim();
    if (!inviteCode || autoInviteAttempted || isLoading || !event) {
      return;
    }

    setAutoInviteAttempted(true);
    void submitInviteCode(inviteCode);
  }, [autoInviteAttempted, event, isLoading, options.inviteCode, submitInviteCode]);

  const requestAccess = useCallback(async () => {
    if (!event || !userId) {
      return { success: false as const, error: copy.errors.signInRequired };
    }

    if (!hasInviteAccess) {
      return { success: false as const, error: copy.eventDetail.inviteCode.invalid };
    }

    setIsSubmitting(true);
    const result = await requestAccessService(event.id, userId);
    setIsSubmitting(false);

    if (result.error) {
      return { success: false as const, error: result.error.message };
    }

    await loadEvent();
    return {
      success: true as const,
      rsvp: result.data,
      confirmationMode: event.approvalRequired ? ('pending' as const) : ('confirmed' as const),
    };
  }, [event, hasInviteAccess, loadEvent, userId]);

  const submitInviteLinkGuestJoin = useCallback(
    async (displayName: string) => {
      if (!event) {
        return { success: false as const, error: copy.errors.eventNotFound };
      }

      setIsSubmitting(true);
      const result = await registerInviteLinkGuest(event.id, displayName);
      setIsSubmitting(false);

      if (result.error) {
        return { success: false as const, error: result.error.message };
      }

      await loadEvent();
      return {
        success: true as const,
        confirmationMode: result.data?.confirmationMode ?? ('pending' as const),
      };
    },
    [event, loadEvent],
  );

  return {
    event,
    ticket,
    rsvpStatus,
    accessState,
    ctaState,
    isLoading,
    error,
    isSubmitting,
    isAuthenticated,
    canViewExactAddress,
    hasInviteAccess,
    isDetailLocked,
    isHost,
    isInviteLinkGuestJoin,
    inviteError,
    inviteLinkGuest,
    refresh: loadEvent,
    requestAccess,
    requestJoin: requestAccess,
    submitInviteCode,
    submitInviteLinkGuestJoin,
  };
}
