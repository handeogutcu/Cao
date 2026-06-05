import { create } from 'zustand';

import type { MockUser } from '@/types/models';

interface AuthState {
  user: MockUser | null;
  /** App bootstrap only — blocks root navigator until session is restored. */
  isInitializing: boolean;
  /** Login/signup/sign-out in progress — does not unmount navigation. */
  isSubmitting: boolean;
  setUser: (user: MockUser | null) => void;
  setInitializing: (isInitializing: boolean) => void;
  setSubmitting: (isSubmitting: boolean) => void;
  clearUser: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isInitializing: true,
  isSubmitting: false,
  setUser: (user) => set({ user, isInitializing: false, isSubmitting: false }),
  setInitializing: (isInitializing) => set({ isInitializing }),
  setSubmitting: (isSubmitting) => set({ isSubmitting }),
  clearUser: () => set({ user: null, isInitializing: false, isSubmitting: false }),
}));
