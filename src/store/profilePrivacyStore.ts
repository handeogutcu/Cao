import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';

const PRIVACY_KEY = 'profilePrivacySettings';

export type ProfilePrivacySettings = {
  showHostedEvents: boolean;
  showJoinedEvents: boolean;
  showSavedEvents: boolean;
  showFollowing: boolean;
};

type ProfilePrivacyState = ProfilePrivacySettings & {
  isHydrated: boolean;
  hydrate: () => Promise<void>;
  setSetting: <K extends keyof ProfilePrivacySettings>(
    key: K,
    value: ProfilePrivacySettings[K],
  ) => Promise<void>;
};

const defaultSettings: ProfilePrivacySettings = {
  showHostedEvents: true,
  showJoinedEvents: true,
  showSavedEvents: true,
  showFollowing: true,
};

async function persistSettings(settings: ProfilePrivacySettings): Promise<void> {
  await AsyncStorage.setItem(PRIVACY_KEY, JSON.stringify(settings));
}

export const useProfilePrivacyStore = create<ProfilePrivacyState>((set, get) => ({
  ...defaultSettings,
  isHydrated: false,
  hydrate: async () => {
    try {
      const raw = await AsyncStorage.getItem(PRIVACY_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ProfilePrivacySettings>;
        set({
          showHostedEvents: parsed.showHostedEvents ?? defaultSettings.showHostedEvents,
          showJoinedEvents: parsed.showJoinedEvents ?? defaultSettings.showJoinedEvents,
          showSavedEvents: parsed.showSavedEvents ?? defaultSettings.showSavedEvents,
          showFollowing: parsed.showFollowing ?? defaultSettings.showFollowing,
          isHydrated: true,
        });
        return;
      }
    } catch {
      // fall through to defaults
    }

    set({ ...defaultSettings, isHydrated: true });
  },
  setSetting: async (key, value) => {
    const next = { ...get(), [key]: value };
    set({ [key]: value });
    await persistSettings({
      showHostedEvents: next.showHostedEvents,
      showJoinedEvents: next.showJoinedEvents,
      showSavedEvents: next.showSavedEvents,
      showFollowing: next.showFollowing,
    });
  },
}));
