import { StyleSheet, Text, View } from 'react-native';

import { AuthForm, BrandWordmark, ScreenContainer, TextButton } from '@/components';
import { copy } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import { colors, spacing, textStyles } from '@/constants/theme';
import { useAuthIntentStore } from '@/store/authIntentStore';
import type { AuthScreenProps } from '@/types/navigation';

export function AuthScreen({ navigation, route }: AuthScreenProps) {
  const pendingAction = useAuthIntentStore((state) => state.pendingAction);
  const clearPendingAction = useAuthIntentStore((state) => state.clearPendingAction);
  const initialMode = route.params?.mode ?? 'login';

  const finishAuth = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    if (!pendingAction) {
      navigation.replace(ROUTES.Main, {
        screen: ROUTES.HomeTab,
        params: { screen: ROUTES.HomeFeed },
      });
    }
  };

  const continueBrowsing = () => {
    clearPendingAction();

    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    navigation.replace(ROUTES.Main, {
      screen: ROUTES.HomeTab,
      params: { screen: ROUTES.HomeFeed },
    });
  };

  return (
    <ScreenContainer scrollable>
      <View style={styles.header}>
        <BrandWordmark size="md" />
        <Text style={styles.subtitle}>
          {initialMode === 'signup' ? copy.auth.createAccountTitle : copy.auth.welcomeBack}
        </Text>
        <Text style={styles.hint}>{copy.auth.signInHint}</Text>
      </View>

      <AuthForm
        intentAction={pendingAction ?? undefined}
        layout="full"
        onSuccess={finishAuth}
        showLegal={false}
      />

      <TextButton label={copy.common.continueBrowsing} onPress={continueBrowsing} />

      <Text style={styles.legal}>{copy.auth.termsPrivacy}</Text>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  subtitle: {
    ...textStyles.titleL,
    textAlign: 'center',
  },
  hint: {
    ...textStyles.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  legal: {
    ...textStyles.caption,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.lg,
  },
});
