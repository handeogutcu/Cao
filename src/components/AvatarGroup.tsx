import { Image, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { theme } from '@/constants/theme';

type AvatarSize = 'sm' | 'md' | 'lg';

type AvatarGroupProps = {
  avatars: string[];
  maxVisible?: number;
  size?: AvatarSize;
  style?: ViewStyle;
};

const SIZES: Record<AvatarSize, number> = {
  sm: theme.spacing.xl,
  md: theme.spacing['2xl'],
  lg: theme.spacing['3xl'],
};

export function AvatarGroup({
  avatars,
  maxVisible = 4,
  size = 'md',
  style,
}: AvatarGroupProps) {
  const avatarSize = SIZES[size];
  const visible = avatars.slice(0, maxVisible);
  const overflow = avatars.length - maxVisible;

  return (
    <View style={[styles.group, style]}>
      {visible.map((uri, index) => (
        <Image
          key={`${uri}-${index}`}
          source={{ uri }}
          style={[
            styles.avatar,
            {
              width: avatarSize,
              height: avatarSize,
              marginLeft: index === 0 ? 0 : -avatarSize / 3,
              zIndex: visible.length - index,
            },
          ]}
        />
      ))}
      {overflow > 0 ? (
        <View
          style={[
            styles.overflow,
            {
              width: avatarSize,
              height: avatarSize,
              marginLeft: -avatarSize / 3,
            },
          ]}
        >
          <Text style={styles.overflowText}>+{overflow}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  group: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    borderRadius: theme.borderRadius.full,
    borderWidth: 2,
    borderColor: theme.colors.surface,
  },
  overflow: {
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.surfaceElevated,
    borderWidth: 2,
    borderColor: theme.colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  overflowText: {
    ...theme.textStyles.caption,
    color: theme.colors.textSecondary,
    fontWeight: theme.typography.weights.semibold,
  },
});
