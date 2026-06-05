import { create } from 'zustand';

import { getSavedEvents, saveEvent as saveEventRemote, unsaveEvent as unsaveEventRemote } from '@/services/eventService';
import { useAuthStore } from '@/store/authStore';

const SEED_SAVED_EVENT_IDS = [
  'event-sunset-villa',
  'event-yacht-party',
  'event-rooftop-party',
  'event-beach-club',
  'event-networking-night',
  'event-concert-afterparty',
  'event-secret-garden-dinner',
  'event-private-house',
  'event-house-social',
  'event-poolside-social',
];

interface SavedEventsState {
  savedEventIds: string[];
  isSaved: (eventId: string) => boolean;
  toggleSaved: (eventId: string) => void;
  saveEvent: (eventId: string) => void;
  unsaveEvent: (eventId: string) => void;
  hydrateSavedEvents: (eventIds: string[]) => void;
  syncFromBackend: (userId: string) => Promise<void>;
}

export const useSavedEventsStore = create<SavedEventsState>((set, get) => ({
  savedEventIds: [...SEED_SAVED_EVENT_IDS],
  isSaved: (eventId) => get().savedEventIds.includes(eventId),
  toggleSaved: (eventId) => {
    const { savedEventIds } = get();
    const userId = useAuthStore.getState().user?.id;
    const isCurrentlySaved = savedEventIds.includes(eventId);

    if (isCurrentlySaved) {
      set({ savedEventIds: savedEventIds.filter((id) => id !== eventId) });
      if (userId) {
        void unsaveEventRemote(userId, eventId);
      }
    } else {
      set({ savedEventIds: [...savedEventIds, eventId] });
      if (userId) {
        void saveEventRemote(userId, eventId);
      }
    }
  },
  saveEvent: (eventId) => {
    const { savedEventIds } = get();
    if (!savedEventIds.includes(eventId)) {
      set({ savedEventIds: [...savedEventIds, eventId] });
      const userId = useAuthStore.getState().user?.id;
      if (userId) {
        void saveEventRemote(userId, eventId);
      }
    }
  },
  unsaveEvent: (eventId) => {
    set({ savedEventIds: get().savedEventIds.filter((id) => id !== eventId) });
    const userId = useAuthStore.getState().user?.id;
    if (userId) {
      void unsaveEventRemote(userId, eventId);
    }
  },
  hydrateSavedEvents: (eventIds) => set({ savedEventIds: eventIds }),
  syncFromBackend: async (userId) => {
    const result = await getSavedEvents(userId);
    if (result.data) {
      set({ savedEventIds: result.data.map((event) => event.id) });
    }
  },
}));
