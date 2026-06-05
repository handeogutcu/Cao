import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';

const INVITE_LINK_GUESTS_KEY = 'inviteLinkGuests';

export type InviteLinkGuestRecord = {
  guestId: string;
  eventId: string;
  displayName: string;
  rsvpId: string;
  status: 'pending' | 'approved' | 'rejected';
};

type InviteLinkGuestState = {
  guestsByEventId: Record<string, InviteLinkGuestRecord>;
  isHydrated: boolean;
  hydrate: () => Promise<void>;
  saveGuest: (record: InviteLinkGuestRecord) => Promise<void>;
  getGuestForEvent: (eventId: string) => InviteLinkGuestRecord | null;
  clearGuestForEvent: (eventId: string) => Promise<void>;
};

export const useInviteLinkGuestStore = create<InviteLinkGuestState>((set, get) => ({
  guestsByEventId: {},
  isHydrated: false,
  hydrate: async () => {
    try {
      const raw = await AsyncStorage.getItem(INVITE_LINK_GUESTS_KEY);
      const parsed = raw ? (JSON.parse(raw) as Record<string, InviteLinkGuestRecord>) : {};
      set({ guestsByEventId: parsed, isHydrated: true });
    } catch {
      set({ isHydrated: true });
    }
  },
  saveGuest: async (record) => {
    const next = {
      ...get().guestsByEventId,
      [record.eventId]: record,
    };
    set({ guestsByEventId: next });
    await AsyncStorage.setItem(INVITE_LINK_GUESTS_KEY, JSON.stringify(next));
  },
  getGuestForEvent: (eventId) => get().guestsByEventId[eventId] ?? null,
  clearGuestForEvent: async (eventId) => {
    const next = { ...get().guestsByEventId };
    delete next[eventId];
    set({ guestsByEventId: next });
    await AsyncStorage.setItem(INVITE_LINK_GUESTS_KEY, JSON.stringify(next));
  },
}));
