import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';

type ScreenHeaderProps = {
  title?: string;
  onBack: () => void;
  style?: ViewStyle;
};

export function ScreenHeader({ title, onBack, style }: ScreenHeaderProps) {
  return (
    <View style={[styles.container, style]}>
      <Pressable
        accessibilityRole="button"
        hitSlop={{
          top: theme.layout.buttonHitSlop,
          bottom: theme.layout.buttonHitSlop,
          left: theme.layout.buttonHitSlop,
          right: theme.layout.buttonHitSlop,
        }}
        onPress={onBack}
        style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
      >
        <Text style={styles.backLabel}>‹ {copy.common.back}</Text>
      </Pressable>
      {title ? <Text style={styles.title}>{title}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing.md,
    paddingHorizontal: theme.layout.screenPaddingHorizontal,
    paddingTop: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
  },
  backButton: {
    alignSelf: 'flex-start',
    minHeight: theme.layout.minTouchTarget,
    justifyContent: 'center',
    paddingRight: theme.spacing.md,
  },
  backLabel: {
    ...theme.textStyles.bodyStrong,
    color: theme.colors.accentSoft,
  },
  title: {
    ...theme.textStyles.titleL,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
});
