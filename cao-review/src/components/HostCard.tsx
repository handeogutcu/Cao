import { Image, Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { theme } from '@/constants/theme';
import type { MockUser } from '@/types/models';

import { HostBadge } from './HostBadge';

type HostCardProps = {
  host: MockUser;
  onPress?: () => void;
  style?: ViewStyle;
};

export function HostCard({ host, onPress, style }: HostCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && onPress && styles.pressed, style]}
    >
      <Image source={{ uri: host.avatarUrl }} style={styles.avatar} />
      <View style={styles.body}>
        <Text style={styles.name}>{host.displayName}</Text>
        <Text numberOfLines={2} style={styles.bio}>
          {host.bio}
        </Text>
        <HostBadge rating={host.rating} verified={host.verified} />
      </View>
      {onPress ? <Text style={styles.chevron}>›</Text> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.lg,
    padding: theme.layout.cardPadding,
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.layout.infoCardRadius,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
  avatar: {
    width: theme.spacing['3xl'],
    height: theme.spacing['3xl'],
    borderRadius: theme.borderRadius.full,
  },
  body: {
    flex: 1,
    gap: theme.spacing.sm,
  },
  name: {
    ...theme.textStyles.bodyStrong,
  },
  bio: {
    ...theme.textStyles.caption,
    color: theme.colors.textSecondary,
  },
  chevron: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
    fontSize: theme.typography.sizes.xl,
  },
});
