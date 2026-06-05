import { useCallback } from 'react';

import { copy } from '@/constants/copy';
import {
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

export function useAuth() {
  const user = useAuthStore((state) => state.user);
  const isInitializing = useAuthStore((state) => state.isInitializing);
  const isSubmitting = useAuthStore((state) => state.isSubmitting);
  const setUser = useAuthStore((state) => state.setUser);
  const setInitializing = useAuthStore((state) => state.setInitializing);
  const setSubmitting = useAuthStore((state) => state.setSubmitting);
  const clearUser = useAuthStore((state) => state.clearUser);

  const bootstrap = useCallback(async () => {
    setInitializing(true);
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
      setInitializing(false);
    }
  }, [clearUser, setInitializing, setUser]);

  const handleSignIn = useCallback(
    async (email: string, password: string) => {
      setSubmitting(true);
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
        setSubmitting(false);
      }
    },
    [setSubmitting, setUser],
  );

  const handleSignUp = useCallback(
    async (email: string, password: string, displayName?: string) => {
      setSubmitting(true);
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
        setSubmitting(false);
      }
    },
    [setSubmitting, setUser],
  );

  const handleSignOut = useCallback(async () => {
    setSubmitting(true);
    try {
      await signOut();
      useAuthIntentStore.getState().clearPendingAction();
      clearUser();
    } finally {
      setSubmitting(false);
    }
  }, [clearUser, setSubmitting]);

  const handleGoogleSignIn = useCallback(async () => {
    setSubmitting(true);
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
      setSubmitting(false);
    }
  }, [setSubmitting, setUser]);

  const handleAppleSignIn = useCallback(async () => {
    setSubmitting(true);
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
      setSubmitting(false);
    }
  }, [setSubmitting, setUser]);

  return {
    user,
    isInitializing,
    isSubmitting,
    /** @deprecated Use isInitializing for app boot, isSubmitting for auth forms. */
    isLoading: isInitializing || isSubmitting,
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
