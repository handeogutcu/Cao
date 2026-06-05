import { create } from 'zustand';

import { mockCurrentUser } from '@/data/mockUsers';

type SelectedCityState = {
  selectedCity: string;
  setSelectedCity: (city: string) => void;
};

export const useSelectedCityStore = create<SelectedCityState>((set) => ({
  selectedCity: mockCurrentUser.city,
  setSelectedCity: (selectedCity) => set({ selectedCity }),
}));
