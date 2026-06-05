import { useCallback, useEffect, useMemo, useState } from 'react';

import { getEventById } from '@/services/eventService';
import { getTicketById, refreshQrToken } from '@/services/ticketService';
import {
  createAppleWalletPassPlaceholder,
  createGoogleWalletPassPlaceholder,
  isAddressVisible,
  openInMaps,
} from '@/services/walletService';
import type { MockEvent, MockTicket } from '@/types/models';

export function useTicketDetail(ticketId: string) {
  const [ticket, setTicket] = useState<MockTicket | null>(null);
  const [event, setEvent] = useState<MockEvent | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isRefreshingQr, setIsRefreshingQr] = useState(false);

  const loadTicket = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    const ticketResult = await getTicketById(ticketId);

    if (ticketResult.error || !ticketResult.data) {
      setTicket(null);
      setEvent(null);
      setError(ticketResult.error?.message ?? 'Ticket not found.');
      setIsLoading(false);
      return;
    }

    setTicket(ticketResult.data);

    const eventResult = await getEventById(ticketResult.data.eventId);

    if (eventResult.error || !eventResult.data) {
      setEvent(null);
      setError(eventResult.error?.message ?? 'Event not found.');
    } else {
      setEvent(eventResult.data);
    }

    setIsLoading(false);
  }, [ticketId]);

  useEffect(() => {
    void loadTicket();
  }, [loadTicket]);

  const addressVisible = useMemo(() => {
    if (!event) {
      return false;
    }

    return isAddressVisible(event, ticket);
  }, [event, ticket]);

  const refreshQr = useCallback(async () => {
    setIsRefreshingQr(true);
    const result = await refreshQrToken(ticketId);
    setIsRefreshingQr(false);

    if (result.error) {
      return { success: false as const, error: result.error.message };
    }

    await loadTicket();
    return { success: true as const, payload: result.data };
  }, [loadTicket, ticketId]);

  const addToAppleWallet = useCallback(async () => {
    return createAppleWalletPassPlaceholder(ticketId);
  }, [ticketId]);

  const addToGoogleWallet = useCallback(async () => {
    return createGoogleWalletPassPlaceholder(ticketId);
  }, [ticketId]);

  const openMaps = useCallback(async () => {
    if (!event || !addressVisible) {
      return { success: false as const, error: 'Address is not available yet.' };
    }

    const result = await openInMaps(event.latitude, event.longitude, event.address);
    if (result.error) {
      return { success: false as const, error: result.error.message };
    }

    return { success: true as const };
  }, [addressVisible, event]);

  return {
    ticket,
    event,
    addressVisible,
    isLoading,
    error,
    isRefreshingQr,
    refresh: loadTicket,
    refreshQr,
    addToAppleWallet,
    addToGoogleWallet,
    openMaps,
  };
}
