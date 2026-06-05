import { useEffect, useRef } from 'react';

import { ROUTES } from '@/constants/routes';
import { navigationRef } from '@/navigation/navigationRef';
import { useAuthStore } from '@/store/authStore';
import { useAuthIntentStore } from '@/store/authIntentStore';

export function AuthIntentProvider({ children }: { children: React.ReactNode }) {
  const user = useAuthStore((state) => state.user);
  const consumeResumeCallback = useAuthIntentStore((state) => state.consumeResumeCallback);
  const clearPendingAction = useAuthIntentStore((state) => state.clearPendingAction);
  const pendingAction = useAuthIntentStore((state) => state.pendingAction);
  const previousUserId = useRef<string | null>(null);

  useEffect(() => {
    const currentUserId = user?.id ?? null;

    if (!currentUserId || currentUserId === previousUserId.current) {
      previousUserId.current = currentUserId;
      return;
    }

    previousUserId.current = currentUserId;

    const resumeCallback = consumeResumeCallback();

    if (resumeCallback) {
      resumeCallback();
      clearPendingAction();
      return;
    }

    if (!pendingAction || !navigationRef.isReady()) {
      clearPendingAction();
      return;
    }

    switch (pendingAction.type) {
      case 'view_ticket':
      case 'view_qr':
        navigationRef.navigate(ROUTES.Main, {
          screen: ROUTES.TicketsTab,
          params: {
            screen: ROUTES.TicketDetail,
            params: { ticketId: pendingAction.ticketId },
          },
        });
        break;
      case 'navigate_create':
        navigationRef.navigate(ROUTES.Main, {
          screen: ROUTES.CreateTab,
          params: { screen: ROUTES.CreateEvent },
        });
        break;
      case 'navigate_tickets':
        navigationRef.navigate(ROUTES.Main, {
          screen: ROUTES.TicketsTab,
          params: { screen: ROUTES.Tickets },
        });
        break;
      case 'navigate_profile':
        navigationRef.navigate(ROUTES.Main, {
          screen: ROUTES.ProfileTab,
          params: { screen: ROUTES.Profile },
        });
        break;
      case 'join_event':
      case 'buy_ticket':
      case 'rsvp':
      case 'unlock_address':
      case 'chat_host':
      case 'save_favorite':
        navigationRef.navigate(ROUTES.Main, {
          screen: ROUTES.HomeTab,
          params: {
            screen: ROUTES.EventDetail,
            params: { eventId: pendingAction.eventId },
          },
        });
        break;
      default:
        break;
    }

    clearPendingAction();
  }, [clearPendingAction, consumeResumeCallback, pendingAction, user?.id]);

  return children;
}
