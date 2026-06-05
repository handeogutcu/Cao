import { create } from 'zustand';

import type { MockUser } from '@/types/models';

interface AuthState {
  user: MockUser | null;
  isLoading: boolean;
  setUser: (user: MockUser | null) => void;
  setLoading: (isLoading: boolean) => void;
  clearUser: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true,
  setUser: (user) => set({ user, isLoading: false }),
  setLoading: (isLoading) => set({ isLoading }),
  clearUser: () => set({ user: null, isLoading: false }),
}));
