import { create } from 'zustand';

import type { WalletNotification } from '@/types/models';
import { WalletPassType } from '@/types/enums';

interface WalletState {
  notifications: WalletNotification[];
  addedPassTypes: WalletPassType[];
  unreadCount: number;
  setNotifications: (notifications: WalletNotification[]) => void;
  markNotificationRead: (id: string) => void;
  markAllRead: () => void;
  addPass: (passType: WalletPassType) => void;
  hasPass: (passType: WalletPassType) => boolean;
}

export const useWalletStore = create<WalletState>((set, get) => ({
  notifications: [],
  addedPassTypes: [],
  unreadCount: 0,
  setNotifications: (notifications) =>
    set({
      notifications,
      unreadCount: notifications.filter((n) => !n.read).length,
    }),
  markNotificationRead: (id) =>
    set((state) => {
      const notifications = state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n,
      );
      return {
        notifications,
        unreadCount: notifications.filter((n) => !n.read).length,
      };
    }),
  markAllRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
      unreadCount: 0,
    })),
  addPass: (passType) => {
    const { addedPassTypes } = get();
    if (!addedPassTypes.includes(passType)) {
      set({ addedPassTypes: [...addedPassTypes, passType] });
    }
  },
  hasPass: (passType) => get().addedPassTypes.includes(passType),
}));
