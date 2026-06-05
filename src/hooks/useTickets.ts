import { useCallback, useEffect, useMemo, useState } from 'react';

import { getMyTickets } from '@/services/ticketService';
import { useAuthStore } from '@/store/authStore';
import type { MockTicket } from '@/types/models';
import { groupTicketsBySection, hasAnyTickets } from '@/utils/ticketDisplay';

export function useTickets() {
  const userId = useAuthStore((state) => state.user?.id ?? null);
  const [tickets, setTickets] = useState<MockTicket[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadTickets = useCallback(async () => {
    if (!userId) {
      setTickets([]);
      setError(null);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    await new Promise((resolve) => setTimeout(resolve, 280));

    const result = await getMyTickets(userId);

    if (result.error) {
      setError(result.error.message);
      setTickets([]);
    } else {
      setTickets(result.data ?? []);
    }

    setIsLoading(false);
  }, [userId]);

  useEffect(() => {
    void loadTickets();
  }, [loadTickets]);

  const sections = useMemo(() => groupTicketsBySection(tickets), [tickets]);

  return {
    tickets,
    sections,
    hasTickets: hasAnyTickets(sections),
    isLoading,
    error,
    refresh: loadTickets,
  };
}
