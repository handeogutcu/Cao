import { create } from 'zustand';

type InviteLinkSessionState = {
  unlockedEventIds: Record<string, true>;
  unlockEvent: (eventId: string) => void;
  hasUnlocked: (eventId: string) => boolean;
  clearEvent: (eventId: string) => void;
};

export const useInviteLinkSessionStore = create<InviteLinkSessionState>((set, get) => ({
  unlockedEventIds: {},
  unlockEvent: (eventId) => {
    set((state) => ({
      unlockedEventIds: {
        ...state.unlockedEventIds,
        [eventId]: true,
      },
    }));
  },
  hasUnlocked: (eventId) => Boolean(get().unlockedEventIds[eventId]),
  clearEvent: (eventId) => {
    set((state) => {
      const next = { ...state.unlockedEventIds };
      delete next[eventId];
      return { unlockedEventIds: next };
    });
  },
}));
