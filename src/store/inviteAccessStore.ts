import { create } from 'zustand';

type InviteAccessState = {
  unlockedByUser: Record<string, Record<string, true>>;
  unlockEvent: (userId: string, eventId: string) => void;
  hasUnlocked: (userId: string | null | undefined, eventId: string) => boolean;
  clearUser: (userId: string) => void;
};

export const useInviteAccessStore = create<InviteAccessState>((set, get) => ({
  unlockedByUser: {},
  unlockEvent: (userId, eventId) => {
    set((state) => ({
      unlockedByUser: {
        ...state.unlockedByUser,
        [userId]: {
          ...state.unlockedByUser[userId],
          [eventId]: true,
        },
      },
    }));
  },
  hasUnlocked: (userId, eventId) => {
    if (!userId) {
      return false;
    }

    return Boolean(get().unlockedByUser[userId]?.[eventId]);
  },
  clearUser: (userId) => {
    set((state) => {
      const next = { ...state.unlockedByUser };
      delete next[userId];
      return { unlockedByUser: next };
    });
  },
}));
