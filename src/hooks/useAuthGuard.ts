import { useCallback } from 'react';

import { useAuthStore } from '@/store/authStore';
import { useAuthIntentStore } from '@/store/authIntentStore';
import type { AuthModalConfig } from '@/types/authIntent';

/**
 * Guards protected actions behind authentication.
 * Guests see AuthRequiredModal; after login the pending callback or intent resumes.
 */
export function useAuthGuard() {
  const isAuthenticated = useAuthStore((state) => state.user != null);
  const openAuthModal = useAuthIntentStore((state) => state.openAuthModal);
  const setPendingAction = useAuthIntentStore((state) => state.setPendingAction);

  const requireAuth = useCallback(
    (config: AuthModalConfig, onAuthorized?: () => void) => {
      if (isAuthenticated) {
        onAuthorized?.();
        return true;
      }

      openAuthModal(config, onAuthorized);
      return false;
    },
    [isAuthenticated, openAuthModal],
  );

  const rememberAction = useCallback(
    (config: AuthModalConfig, onAuthorized?: () => void) => {
      setPendingAction(config.action, onAuthorized);
    },
    [setPendingAction],
  );

  return {
    isAuthenticated,
    requireAuth,
    rememberAction,
  };
}
