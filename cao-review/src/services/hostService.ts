import { getEventsByHost } from '@/data/mockEvents';
import { mockBillingHistory } from '@/data/mockSubscriptions';
import { getEvents, getGuestList } from '@/services/eventService';
import { isSupabaseConfigured } from '@/services/mockMode';
import { getMockEventsState, setMockEventsState } from '@/services/mockState';
import { getSupabaseClient } from '@/services/supabase';
import { GuestRsvpStatus } from '@/types/enums';
import type { MockEvent, MockGuestRsvp } from '@/types/models';
import { fail, ok, type ServiceResult } from '@/types/service';
import { ServiceErrorCode } from '@/types/service';

export interface HostStats {
  totalEvents: number;
  totalGuests: number;
  pendingApprovals: number;
  revenueTotal: number;
  currency: string;
}

export async function getHostedEvents(hostId: string): Promise<ServiceResult<MockEvent[]>> {
  if (!hostId) {
    return fail(ServiceErrorCode.Validation, 'Host id is required.');
  }

  if (!isSupabaseConfigured()) {
    let events =
      getMockEventsState().filter((event) => event.host.id === hostId) ??
      getEventsByHost(hostId);

    if (events.length === 0 && hostId !== 'user-current') {
      events = getMockEventsState().filter((event) => event.host.id === 'user-current');
    }

    return ok(events);
  }

  return getEvents({ hostId });
}

export async function getPendingApprovals(hostId: string): Promise<ServiceResult<MockGuestRsvp[]>> {
  if (!hostId) {
    return fail(ServiceErrorCode.Validation, 'Host id is required.');
  }

  if (!isSupabaseConfigured()) {
    const hostedEvents = await getHostedEvents(hostId);
    if (hostedEvents.error || !hostedEvents.data) {
      return fail(
        hostedEvents.error?.code ?? ServiceErrorCode.Unknown,
        hostedEvents.error?.message ?? 'Unable to load hosted events.',
      );
    }

    const pending: MockGuestRsvp[] = [];

    for (const event of hostedEvents.data) {
      const guestList = await getGuestList(event.id, GuestRsvpStatus.Pending);
      if (guestList.data) {
        pending.push(...guestList.data);
      }
    }

    return ok(pending);
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from('event_guests')
      .select('*, events!inner(host_id)')
      .eq('approval_status', GuestRsvpStatus.Pending)
      .eq('events.host_id', hostId);

    if (error) {
      return fail(ServiceErrorCode.Network, error.message);
    }

    return ok((data ?? []) as unknown as MockGuestRsvp[]);
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function getHostStats(hostId: string): Promise<ServiceResult<HostStats>> {
  if (!hostId) {
    return fail(ServiceErrorCode.Validation, 'Host id is required.');
  }

  if (!isSupabaseConfigured()) {
    const hostedEvents = await getHostedEvents(hostId);
    if (hostedEvents.error || !hostedEvents.data) {
      return fail(
        hostedEvents.error?.code ?? ServiceErrorCode.Unknown,
        hostedEvents.error?.message ?? 'Unable to load hosted events.',
      );
    }

    const pending = await getPendingApprovals(hostId);
    const revenueTotal = mockBillingHistory.reduce((sum, row) => sum + row.amount, 0);
    const totalGuests = hostedEvents.data.reduce((sum, event) => sum + event.goingCount, 0);

    return ok({
      totalEvents: hostedEvents.data.length,
      totalGuests,
      pendingApprovals: pending.data?.length ?? 0,
      revenueTotal,
      currency: mockBillingHistory[0]?.currency ?? 'USD',
    });
  }

  try {
    const client = getSupabaseClient();
    const { count: eventCount, error: eventError } = await client
      .from('events')
      .select('*', { count: 'exact', head: true })
      .eq('host_id', hostId);

    if (eventError) {
      return fail(ServiceErrorCode.Network, eventError.message);
    }

    const { data: transactions, error: transactionError } = await client
      .from('transactions')
      .select('amount, currency')
      .eq('host_id', hostId);

    if (transactionError) {
      return fail(ServiceErrorCode.Network, transactionError.message);
    }

    const revenueTotal = (transactions ?? []).reduce(
      (sum, row) => sum + Number((row as { amount: number }).amount),
      0,
    );

    return ok({
      totalEvents: eventCount ?? 0,
      totalGuests: 0,
      pendingApprovals: 0,
      revenueTotal,
      currency: (transactions?.[0] as { currency?: string } | undefined)?.currency ?? 'USD',
    });
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function unlockEventAddress(eventId: string): Promise<ServiceResult<MockEvent>> {
  if (!eventId) {
    return fail(ServiceErrorCode.Validation, 'Event id is required.');
  }

  if (!isSupabaseConfigured()) {
    const events = getMockEventsState();
    const index = events.findIndex((event) => event.id === eventId);

    if (index === -1) {
      return fail(ServiceErrorCode.NotFound, 'Event not found.');
    }

    const updated: MockEvent = {
      ...events[index],
      addressUnlocked: true,
      addressManuallyUnlocked: true,
    };

    const next = [...events];
    next[index] = updated;
    setMockEventsState(next);
    return ok(updated);
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from('events')
      .update({ address_unlocked: true })
      .eq('id', eventId)
      .select('*')
      .single();

    if (error) {
      return fail(ServiceErrorCode.Network, error.message);
    }

    return ok(data as unknown as MockEvent);
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}
