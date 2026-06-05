import { useEffect, useRef } from 'react';

import { ROUTES } from '@/constants/routes';
import { navigationRef } from '@/navigation/navigationRef';
import { resetNavigationToMain, resetNavigationToMainHome } from '@/navigation/resetToMainHome';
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

    if (!pendingAction) {
      if (navigationRef.isReady()) {
        const rootState = navigationRef.getRootState();
        const hasMainInStack = rootState?.routes.some((entry) => entry.name === ROUTES.Main);

        if (!hasMainInStack && navigationRef.getCurrentRoute()?.name === ROUTES.Auth) {
          resetNavigationToMainHome();
        }
      }
      return;
    }

    switch (pendingAction.type) {
      case 'view_ticket':
      case 'view_qr':
        resetNavigationToMain({
          tab: ROUTES.ProfileTab,
          profileStack: {
            screen: ROUTES.TicketDetail,
            params: { ticketId: pendingAction.ticketId },
          },
        });
        break;
      case 'navigate_create':
        resetNavigationToMain({
          tab: ROUTES.CreateTab,
          createStack: { screen: ROUTES.CreateHub },
        });
        break;
      case 'navigate_tickets':
      case 'navigate_profile':
        resetNavigationToMain({
          tab: ROUTES.ProfileTab,
          profileStack: { screen: ROUTES.Profile },
        });
        break;
      case 'join_event':
      case 'rsvp':
      case 'unlock_address':
      case 'chat_host':
      case 'save_favorite':
        resetNavigationToMain({
          tab: ROUTES.HomeTab,
          homeStack: {
            screen: ROUTES.EventDetail,
            params: { eventId: pendingAction.eventId },
          },
        });
        break;
      default:
        resetNavigationToMain();
        break;
    }

    clearPendingAction();
  }, [clearPendingAction, consumeResumeCallback, pendingAction, user?.id]);

  return children;
}
