import { useCallback, useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AuthForm, BrandWordmark, ScreenContainer, TextButton } from '@/components';
import { copy } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import { colors, spacing, textStyles } from '@/constants/theme';
import { navigationRef } from '@/navigation/navigationRef';
import { resetNavigationToMainHome } from '@/navigation/resetToMainHome';
import { useAuthIntentStore } from '@/store/authIntentStore';
import { useOnboardingStore } from '@/store/onboardingStore';
import type { AuthScreenProps } from '@/types/navigation';

export function AuthScreen({ navigation, route }: AuthScreenProps) {
  const pendingAction = useAuthIntentStore((state) => state.pendingAction);
  const completeOnboarding = useOnboardingStore((state) => state.completeOnboarding);

  useEffect(() => {
    if (route.params?.mode === 'signup') {
      navigation.replace(ROUTES.JoinCao);
    }
  }, [navigation, route.params?.mode]);

  const finishAuth = useCallback(async () => {
    await completeOnboarding();

    if (pendingAction) {
      return;
    }

    const rootState = navigation.getState();
    const hasMainInStack = rootState.routes.some((entry) => entry.name === ROUTES.Main);

    if (hasMainInStack && navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    if (navigationRef.isReady()) {
      resetNavigationToMainHome();
      return;
    }

    navigation.reset({
      index: 0,
      routes: [{ name: ROUTES.Main }],
    });
  }, [completeOnboarding, navigation, pendingAction]);

  return (
    <ScreenContainer scrollable style={styles.screen}>
      <View style={styles.header}>
        <BrandWordmark size="md" />
        <Text style={styles.subtitle}>{copy.auth.loginOrSignUp}</Text>
      </View>

      <View style={styles.switchAccount}>
        <Text style={styles.switchAccountText}>{copy.auth.noAccountPrompt} </Text>
        <TextButton label={copy.auth.signUpLink} onPress={() => navigation.navigate(ROUTES.JoinCao)} />
      </View>

      <AuthForm
        intentAction={pendingAction ?? undefined}
        layout="gate"
        mode="login"
        onSuccess={finishAuth}
        showLegal={false}
      />

      <TextButton label={copy.common.continueAsGuest} onPress={resetNavigationToMainHome} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.background,
  },
  header: {
    alignItems: 'center',
    gap: spacing.lg,
    marginBottom: spacing.xl,
    paddingTop: spacing.lg,
  },
  subtitle: {
    ...textStyles.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  switchAccount: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
    gap: spacing.xs,
  },
  switchAccountText: {
    ...textStyles.body,
    color: colors.textMuted,
  },
});
