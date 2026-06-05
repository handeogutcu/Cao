import { StyleSheet, Text, View } from 'react-native';

import { AuthForm, BrandWordmark, ScreenContainer, TextButton } from '@/components';
import { copy } from '@/constants/copy';
import { colors, spacing, textStyles } from '@/constants/theme';
import type { AuthIntentAction } from '@/types/authIntent';

type JoinCaoContentProps = {
  intentAction?: AuthIntentAction;
  onContinueBrowsing: () => void;
  onSignIn: () => void;
  onSuccess: () => void | Promise<void>;
};

export function JoinCaoContent({
  intentAction,
  onContinueBrowsing,
  onSignIn,
  onSuccess,
}: JoinCaoContentProps) {
  return (
    <ScreenContainer scrollable>
      <View style={styles.header}>
        <BrandWordmark size="md" />
        <Text style={styles.headline}>{copy.auth.joinHeadline}</Text>
        <Text style={styles.description}>{copy.auth.joinDescription}</Text>
      </View>

      <View style={styles.switchAccount}>
        <Text style={styles.switchAccountText}>{copy.auth.hasAccountPrompt} </Text>
        <TextButton label={copy.auth.signInLink} onPress={onSignIn} />
      </View>

      <AuthForm
        intentAction={intentAction ?? { type: 'navigate_profile' }}
        layout="gate"
        mode="signup"
        showLegal
        onSuccess={onSuccess}
      />

      <TextButton label={copy.common.continueAsGuest} onPress={onContinueBrowsing} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  headline: {
    ...textStyles.titleL,
    textAlign: 'center',
  },
  description: {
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
