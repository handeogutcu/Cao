import { create } from 'zustand';

import type { AuthIntentAction, AuthModalConfig } from '@/types/authIntent';

interface AuthIntentState {
  pendingAction: AuthIntentAction | null;
  pendingResumeCallback: (() => void) | null;
  modalVisible: boolean;
  modalTitle: string;
  modalDescription: string;
  openAuthModal: (config: AuthModalConfig, onResume?: () => void) => void;
  setPendingAction: (action: AuthIntentAction, onResume?: () => void) => void;
  closeAuthModal: () => void;
  consumeResumeCallback: () => (() => void) | null;
  clearPendingAction: () => void;
}

export const useAuthIntentStore = create<AuthIntentState>((set, get) => ({
  pendingAction: null,
  pendingResumeCallback: null,
  modalVisible: false,
  modalTitle: '',
  modalDescription: '',
  openAuthModal: (config, onResume) => {
    set({
      pendingAction: config.action,
      pendingResumeCallback: onResume ?? null,
      modalVisible: true,
      modalTitle: config.title,
      modalDescription: config.description,
    });
  },
  setPendingAction: (action, onResume) => {
    set({
      pendingAction: action,
      pendingResumeCallback: onResume ?? null,
      modalVisible: false,
    });
  },
  closeAuthModal: () => {
    set({ modalVisible: false });
  },
  consumeResumeCallback: () => {
    const callback = get().pendingResumeCallback;
    set({ pendingResumeCallback: null, modalVisible: false });
    return callback;
  },
  clearPendingAction: () => {
    set({ pendingAction: null, pendingResumeCallback: null, modalVisible: false });
  },
}));
