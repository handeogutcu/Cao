import { StyleSheet, Text, View } from 'react-native';

import { AuthForm, BrandWordmark, ScreenContainer, TextButton } from '@/components';
import { copy } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import { colors, spacing, textStyles } from '@/constants/theme';
import type { ProfileScreenProps } from '@/types/navigation';

export function ProfileAuthScreen({ navigation }: ProfileScreenProps) {
  return (
    <ScreenContainer scrollable>
      <View style={styles.header}>
        <BrandWordmark size="md" />
        <Text style={styles.headline}>{copy.auth.joinHeadline}</Text>
        <Text style={styles.description}>{copy.auth.joinDescription}</Text>
      </View>

      <AuthForm intentAction={{ type: 'navigate_profile' }} layout="gate" showLegal />

      <TextButton
        label={copy.common.continueBrowsing}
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
