import * as SecureStore from 'expo-secure-store';
import { create } from 'zustand';

const ONBOARDING_KEY = 'cao_onboarding_completed';

interface OnboardingState {
  hasCompletedOnboarding: boolean;
  isHydrated: boolean;
  hydrate: () => Promise<void>;
  completeOnboarding: () => Promise<void>;
}

export const useOnboardingStore = create<OnboardingState>((set) => ({
  hasCompletedOnboarding: false,
  isHydrated: false,
  hydrate: async () => {
    try {
      const value = await SecureStore.getItemAsync(ONBOARDING_KEY);
      set({ hasCompletedOnboarding: value === 'true', isHydrated: true });
    } catch {
      set({ isHydrated: true });
    }
  },
  completeOnboarding: async () => {
    await SecureStore.setItemAsync(ONBOARDING_KEY, 'true');
    set({ hasCompletedOnboarding: true });
  },
}));
