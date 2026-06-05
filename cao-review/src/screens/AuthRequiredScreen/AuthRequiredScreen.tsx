import { StyleSheet, Text, View } from 'react-native';

import { AuthForm, BrandWordmark, ScreenContainer, TextButton } from '@/components';
import { copy } from '@/constants/copy';
import { colors, spacing, textStyles } from '@/constants/theme';
import type { AuthIntentAction } from '@/types/authIntent';

type AuthRequiredScreenProps = {
  headline?: string;
  description: string;
  intentAction: AuthIntentAction;
  onContinueBrowsing?: () => void;
};

export function AuthRequiredScreen({
  headline = copy.auth.signInRequired,
  description,
  intentAction,
  onContinueBrowsing,
}: AuthRequiredScreenProps) {
  return (
    <ScreenContainer scrollable>
      <View style={styles.header}>
        <BrandWordmark size="md" />
        <Text style={styles.headline}>{headline}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>

      <AuthForm intentAction={intentAction} layout="gate" showLegal />

      {onContinueBrowsing ? (
        <TextButton label={copy.common.continueBrowsing} onPress={onContinueBrowsing} />
      ) : null}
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
});
