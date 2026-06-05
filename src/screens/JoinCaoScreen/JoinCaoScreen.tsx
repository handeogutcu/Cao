import { useCallback } from 'react';

import { ROUTES } from '@/constants/routes';
import { resetNavigationToMainHome } from '@/navigation/resetToMainHome';
import { useAuthIntentStore } from '@/store/authIntentStore';
import { useOnboardingStore } from '@/store/onboardingStore';
import type { JoinCaoScreenProps as ProfileJoinCaoProps, RootStackScreenProps } from '@/types/navigation';

import { JoinCaoContent } from './JoinCaoContent';

export function RootJoinCaoScreen({ navigation }: RootStackScreenProps<typeof ROUTES.JoinCao>) {
  const pendingAction = useAuthIntentStore((state) => state.pendingAction);
  const completeOnboarding = useOnboardingStore((state) => state.completeOnboarding);

  const finishAuth = useCallback(async () => {
    await completeOnboarding();

    if (pendingAction) {
      return;
    }

    resetNavigationToMainHome();
  }, [completeOnboarding, pendingAction]);

  return (
    <JoinCaoContent
      intentAction={pendingAction ?? undefined}
      onContinueBrowsing={resetNavigationToMainHome}
      onSignIn={() => navigation.replace(ROUTES.Auth)}
      onSuccess={finishAuth}
    />
  );
}

export function ProfileJoinCaoScreen({ navigation }: ProfileJoinCaoProps) {
  const completeOnboarding = useOnboardingStore((state) => state.completeOnboarding);

  const finishAuth = useCallback(async () => {
    await completeOnboarding();
    navigation.navigate(ROUTES.Profile);
  }, [completeOnboarding, navigation]);

  return (
    <JoinCaoContent
      onContinueBrowsing={() => {
        navigation.getParent()?.navigate(ROUTES.HomeTab, { screen: ROUTES.HomeFeed });
      }}
      onSignIn={() => {
        if (navigation.canGoBack()) {
          navigation.goBack();
          return;
        }

        navigation.navigate(ROUTES.Profile);
      }}
      onSuccess={finishAuth}
    />
  );
}
