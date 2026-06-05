import { useEffect, useMemo, useState } from 'react';

import { matchesHomeFeedSearch } from '@/constants/homeFeedFilters';
import { getEvents } from '@/services/eventService';
import { useAuthStore } from '@/store/authStore';
import { useFollowingStore } from '@/store/followingStore';
import type { MockEvent } from '@/types/models';
import { filterDiscoverableEvents, type EventDiscoveryContext } from '@/utils/eventDiscovery';

export function useSearchEvents() {
  const userId = useAuthStore((state) => state.user?.id ?? null);
  const isBlocked = useFollowingStore((state) => state.isBlocked);
  const [query, setQuery] = useState('');
  const [allEvents, setAllEvents] = useState<MockEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const discoveryContext: EventDiscoveryContext = useMemo(() => ({ userId }), [userId]);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setIsLoading(true);
      const result = await getEvents({
        publicDiscoveryOnly: true,
        viewerUserId: userId,
      });

      if (!cancelled) {
        setAllEvents(result.data ?? []);
        setIsLoading(false);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [userId]);

  const results = useMemo(() => {
    return filterDiscoverableEvents(allEvents, discoveryContext)
      .filter((event) => !isBlocked(userId, event.host.id))
      .filter((event) => matchesHomeFeedSearch(event, query));
  }, [allEvents, discoveryContext, isBlocked, query, userId]);

  return {
    query,
    setQuery,
    clearQuery: () => setQuery(''),
    results,
    isLoading,
  };
}
