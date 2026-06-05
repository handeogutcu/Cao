import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { premiumTypography } from '@/constants/premiumTheme';
import { screenHeaderLayout } from '@/constants/screenLayout';
import { theme } from '@/constants/theme';

const BACK_CHEVRON_SIZE = 16;

type ScreenHeaderProps = {
  title?: string;
  onBack: () => void;
  style?: ViewStyle;
};

export function ScreenHeader({ title, onBack, style }: ScreenHeaderProps) {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.row}>
        <Pressable
          accessibilityLabel={copy.common.back}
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
          <Ionicons
            color={theme.colors.textMuted}
            name="chevron-back"
            size={BACK_CHEVRON_SIZE}
          />
        </Pressable>
        {title ? (
          <Text numberOfLines={1} style={styles.title}>
            {title}
          </Text>
        ) : (
          <View style={styles.titleSpacer} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...screenHeaderLayout,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    minHeight: theme.layout.minTouchTarget,
  },
  backButton: {
    width: theme.layout.minTouchTarget,
    height: theme.layout.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  title: {
    ...premiumTypography.screenTitle,
    fontSize: 28,
    flex: 1,
    flexShrink: 1,
  },
  titleSpacer: {
    flex: 1,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
});
