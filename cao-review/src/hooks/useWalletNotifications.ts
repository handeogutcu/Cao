import { useCallback, useEffect, useMemo, useState } from 'react';

import {
  getNotifications,
  markAllRead as markAllReadRemote,
  markRead as markReadRemote,
} from '@/services/notificationService';
import { useAuthStore } from '@/store/authStore';
import type { WalletNotification } from '@/types/models';

export function useWalletNotifications() {
  const userId = useAuthStore((state) => state.user?.id ?? 'user-current');
  const [notifications, setNotifications] = useState<WalletNotification[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadNotifications = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    await new Promise((resolve) => setTimeout(resolve, 280));

    const result = await getNotifications(userId);

    if (result.error) {
      setError(result.error.message);
      setNotifications([]);
    } else {
      setNotifications(result.data ?? []);
    }

    setIsLoading(false);
  }, [userId]);

  useEffect(() => {
    void loadNotifications();
  }, [loadNotifications]);

  const unreadCount = useMemo(
    () => notifications.filter((notification) => !notification.read).length,
    [notifications],
  );

  const markRead = useCallback((notificationId: string) => {
    setNotifications((current) =>
      current.map((notification) =>
        notification.id === notificationId ? { ...notification, read: true } : notification,
      ),
    );
    void markReadRemote(notificationId);
  }, []);

  const markAllRead = useCallback(() => {
    setNotifications((current) => current.map((notification) => ({ ...notification, read: true })));
    void markAllReadRemote(userId);
  }, [userId]);

  return {
    notifications,
    unreadCount,
    isLoading,
    error,
    refresh: loadNotifications,
    markRead,
    markAllRead,
  };
}
