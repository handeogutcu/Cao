import { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { theme } from '@/constants/theme';
type ProfileSectionProps = {
  title: string;
  children: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
  compact?: boolean;
  style?: ViewStyle;
};

const actionHitSlop = {
  top: theme.layout.buttonHitSlop,
  bottom: theme.layout.buttonHitSlop,
  left: theme.layout.buttonHitSlop,
  right: theme.layout.buttonHitSlop,
};

export function ProfileSection({
  title,
  children,
  actionLabel,
  onAction,
  compact = false,
  style,
}: ProfileSectionProps) {
  return (
    <View style={[styles.section, compact && styles.sectionCompact, style]}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        {actionLabel && onAction ? (
          <Pressable
            accessibilityRole="button"
            hitSlop={actionHitSlop}
            onPress={onAction}
            style={({ pressed }) => [styles.actionButton, pressed && styles.pressed]}
          >
            <Text style={styles.action}>{actionLabel}</Text>
          </Pressable>
        ) : null}
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: theme.layout.sectionHeaderGap,
    paddingVertical: theme.spacing.lg,
    marginBottom: theme.layout.sectionGap,
  },
  sectionCompact: {
    gap: theme.layout.sectionHeaderToContentGap,
    paddingVertical: 0,
    marginBottom: 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    ...theme.textStyles.sectionHeader,
    flex: 1,
  },
  actionButton: {
    minHeight: theme.layout.minTouchTarget,
    justifyContent: 'center',
    paddingLeft: theme.spacing.md,
  },
  action: {
    ...theme.textStyles.bodyStrong,
    color: theme.colors.accent,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
});
