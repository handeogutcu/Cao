import { mockCurrentUser } from '@/data/mockUsers';
import { getEventsByHost } from '@/data/mockEvents';
import { getGuestRsvpsByEvent } from '@/data/mockTickets';
import { GuestRsvpStatus } from '@/types/enums';

/** Static demo snapshot for host dashboard documentation and UI fallbacks. */
export const mockHostDashboardDemo = {
  hostId: mockCurrentUser.id,
  hostName: mockCurrentUser.displayName,
  hostRating: mockCurrentUser.rating,
  hostedEventCount: getEventsByHost(mockCurrentUser.id).length,
  pendingApprovalCount: getEventsByHost(mockCurrentUser.id).reduce((count, event) => {
    return (
      count +
      getGuestRsvpsByEvent(event.id).filter((rsvp) => rsvp.status === GuestRsvpStatus.Pending)
        .length
    );
  }, 0),
  featuredActiveEventIds: ['event-rooftop-party', 'event-poolside-social'],
  revenuePlaceholder: {
    total: 0,
    currency: 'AED',
    note: 'Revenue tracking connects in production.',
  },
} as const;
