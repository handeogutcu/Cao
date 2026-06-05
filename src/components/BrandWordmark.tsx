import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { CaoLogo, type CaoLogoSize } from '@/components/CaoLogo';
import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';

type BrandWordmarkProps = {
  size?: CaoLogoSize;
  showTagline?: boolean;
  style?: ViewStyle;
};

export function BrandWordmark({ size = 'md', showTagline = false, style }: BrandWordmarkProps) {
  return (
    <View style={[styles.container, style]}>
      <CaoLogo size={size} />
      {showTagline ? <Text style={styles.tagline}>{copy.brand.tagline}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  tagline: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
    letterSpacing: theme.typography.letterSpacing.wide,
  },
});
