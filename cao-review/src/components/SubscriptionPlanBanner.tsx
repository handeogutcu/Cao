import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';

type SubscriptionPlanBannerProps = {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
  style?: ViewStyle;
};

export function SubscriptionPlanBanner({
  title,
  subtitle,
  actionLabel = copy.common.upgrade,
  onAction,
  style,
}: SubscriptionPlanBannerProps) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={!onAction}
      onPress={onAction}
      style={({ pressed }) => [styles.banner, pressed && onAction && styles.pressed, style]}
    >
      <View style={styles.textWrap}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      {onAction ? <Text style={styles.action}>{actionLabel} ›</Text> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing.lg,
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.accentMuted,
    borderRadius: theme.borderRadius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.borderAccent,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
  textWrap: {
    flex: 1,
    gap: theme.spacing.xs,
  },
  title: {
    ...theme.textStyles.bodyStrong,
    color: theme.colors.accentSoft,
  },
  subtitle: {
    ...theme.textStyles.caption,
    color: theme.colors.textSecondary,
  },
  action: {
    ...theme.textStyles.bodyStrong,
    color: theme.colors.accent,
  },
});
