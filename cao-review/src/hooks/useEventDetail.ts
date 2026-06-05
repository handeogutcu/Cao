import { useCallback, useEffect, useMemo, useState } from 'react';

import { copy } from '@/constants/copy';
import {
  completeEventPayment,
  getEventById,
  getGuestPaymentCompleted,
  requestAccess as requestAccessService,
} from '@/services/eventService';
import { getRsvpStatusForEvent } from '@/services/notificationService';
import { getMyTickets } from '@/services/ticketService';
import { useAuthStore } from '@/store/authStore';
import { GuestRsvpStatus, TicketStatus } from '@/types/enums';
import type { MockEvent, MockTicket } from '@/types/models';
import { resolveGuestAccessState } from '@/utils/eventAccessFlow';
import { resolveEventCtaState, type EventCtaState } from '@/utils/eventCtaState';

export function useEventDetail(eventId: string) {
  const user = useAuthStore((state) => state.user);
  const userId = user?.id;
  const isAuthenticated = user != null;
  const [event, setEvent] = useState<MockEvent | null>(null);
  const [ticket, setTicket] = useState<MockTicket | null>(null);
  const [rsvpStatus, setRsvpStatus] = useState<GuestRsvpStatus | null>(null);
  const [paymentCompleted, setPaymentCompleted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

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
      setPaymentCompleted(false);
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
      setPaymentCompleted(getGuestPaymentCompleted(eventId, userId));
    } else {
      setTicket(null);
      setRsvpStatus(null);
      setPaymentCompleted(false);
    }

    setIsLoading(false);
  }, [eventId, userId]);

  useEffect(() => {
    void loadEvent();
  }, [loadEvent]);

  const accessState = useMemo(() => {
    if (!event) {
      return null;
    }

    return resolveGuestAccessState({
      event,
      rsvpStatus,
      ticket,
      paymentCompleted,
    });
  }, [event, paymentCompleted, rsvpStatus, ticket]);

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
    if (!event) {
      return null;
    }

    return resolveEventCtaState(event, rsvpStatus, ticket, paymentCompleted);
  }, [event, paymentCompleted, rsvpStatus, ticket]);

  const requestAccess = useCallback(async () => {
    if (!event || !userId) {
      return { success: false as const, error: copy.errors.signInRequired };
    }

    setIsSubmitting(true);
    const result = await requestAccessService(event.id, userId);
    setIsSubmitting(false);

    if (result.error) {
      return { success: false as const, error: result.error.message };
    }

    await loadEvent();
    return { success: true as const, rsvp: result.data };
  }, [event, loadEvent, userId]);

  const completePayment = useCallback(async () => {
    if (!event || !userId) {
      return { success: false as const, error: copy.errors.signInRequired };
    }

    setIsSubmitting(true);
    const result = await completeEventPayment(event.id, userId);
    setIsSubmitting(false);

    if (result.error) {
      return { success: false as const, error: result.error.message };
    }

    await loadEvent();
    return { success: true as const, ticket: result.data };
  }, [event, loadEvent, userId]);

  return {
    event,
    ticket,
    rsvpStatus,
    paymentCompleted,
    accessState,
    ctaState,
    isLoading,
    error,
    isSubmitting,
    isAuthenticated,
    canViewExactAddress,
    refresh: loadEvent,
    requestAccess,
    completePayment,
    requestJoin: requestAccess,
    purchaseTicket: completePayment,
  };
}
