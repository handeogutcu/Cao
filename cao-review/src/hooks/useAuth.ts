import { useCallback } from 'react';

import { copy } from '@/constants/copy';
import {
  getCurrentUser,
  restoreSession,
  signIn,
  signInWithApple,
  signInWithGoogle,
  signOut,
  signUp,
} from '@/services/authService';
import { useAuthStore } from '@/store/authStore';
import { useAuthIntentStore } from '@/store/authIntentStore';
import { useSavedEventsStore } from '@/store/savedEventsStore';
import type { MockUser } from '@/types/models';

export function useAuth() {
  const user = useAuthStore((state) => state.user);
  const isLoading = useAuthStore((state) => state.isLoading);
  const setUser = useAuthStore((state) => state.setUser);
  const setLoading = useAuthStore((state) => state.setLoading);
  const clearUser = useAuthStore((state) => state.clearUser);

  const bootstrap = useCallback(async () => {
    setLoading(true);
    try {
      const result = await restoreSession();

      if (result.error) {
        clearUser();
        return;
      }

      setUser(result.data);

      if (result.data?.id) {
        await useSavedEventsStore.getState().syncFromBackend(result.data.id);
      }
    } finally {
      setLoading(false);
    }
  }, [clearUser, setLoading, setUser]);

  const handleSignIn = useCallback(
    async (email: string, password: string) => {
      setLoading(true);
      try {
        const result = await signIn(email, password);

        if (result.error || !result.data) {
          return {
            success: false as const,
            error: result.error?.message ?? copy.errors.signInFailed,
          };
        }

        setUser(result.data);
        await useSavedEventsStore.getState().syncFromBackend(result.data.id);
        return { success: true as const, user: result.data };
      } finally {
        setLoading(false);
      }
    },
    [setLoading, setUser],
  );

  const handleSignUp = useCallback(
    async (email: string, password: string, displayName?: string) => {
      setLoading(true);
      try {
        const result = await signUp(email, password, displayName);

        if (result.error || !result.data) {
          return {
            success: false as const,
            error: result.error?.message ?? copy.errors.signUpFailed,
          };
        }

        setUser(result.data);
        await useSavedEventsStore.getState().syncFromBackend(result.data.id);
        return { success: true as const, user: result.data };
      } finally {
        setLoading(false);
      }
    },
    [setLoading, setUser],
  );

  const handleSignOut = useCallback(async () => {
    setLoading(true);
    try {
      await signOut();
      useAuthIntentStore.getState().clearPendingAction();
      clearUser();
    } finally {
      setLoading(false);
    }
  }, [clearUser, setLoading]);

  const handleGoogleSignIn = useCallback(async () => {
    setLoading(true);
    try {
      const result = await signInWithGoogle();

      if (result.error || !result.data) {
        return {
          success: false as const,
          error: result.error?.message ?? copy.errors.googleSignInFailed,
        };
      }

      setUser(result.data);
      await useSavedEventsStore.getState().syncFromBackend(result.data.id);
      return { success: true as const, user: result.data };
    } finally {
      setLoading(false);
    }
  }, [setLoading, setUser]);

  const handleAppleSignIn = useCallback(async () => {
    setLoading(true);
    try {
      const result = await signInWithApple();

      if (result.error || !result.data) {
        return {
          success: false as const,
          error: result.error?.message ?? copy.errors.appleSignInFailed,
        };
      }

      setUser(result.data);
      await useSavedEventsStore.getState().syncFromBackend(result.data.id);
      return { success: true as const, user: result.data };
    } finally {
      setLoading(false);
    }
  }, [setLoading, setUser]);

  return {
    user,
    isLoading,
    isAuthenticated: user != null,
    signIn: handleSignIn,
    signUp: handleSignUp,
    signOut: handleSignOut,
    signInWithGoogle: handleGoogleSignIn,
    signInWithApple: handleAppleSignIn,
    refreshSession: bootstrap,
  };
}

export type UseAuthReturn = ReturnType<typeof useAuth>;
export type AuthUser = MockUser;
