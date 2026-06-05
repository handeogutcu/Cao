import { StyleSheet, Text, View } from 'react-native';

import { AuthForm, BrandWordmark, ScreenContainer, TextButton } from '@/components';
import { copy } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import { colors, spacing, textStyles } from '@/constants/theme';
import type { ProfileScreenProps } from '@/types/navigation';

export function ProfileLoginScreen({ navigation }: ProfileScreenProps) {
  return (
    <ScreenContainer scrollable>
      <View style={styles.header}>
        <BrandWordmark size="md" />
        <Text style={styles.subtitle}>{copy.auth.loginOrSignUp}</Text>
      </View>

      <View style={styles.switchAccount}>
        <Text style={styles.switchAccountText}>{copy.auth.noAccountPrompt} </Text>
        <TextButton
          label={copy.auth.signUpLink}
          onPress={() => navigation.navigate(ROUTES.JoinCao)}
        />
      </View>

      <AuthForm intentAction={{ type: 'navigate_profile' }} layout="gate" mode="login" showLegal={false} />

      <TextButton
        label={copy.common.continueAsGuest}
        onPress={() => {
          navigation.getParent()?.navigate(ROUTES.HomeTab, { screen: ROUTES.HomeFeed });
        }}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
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
