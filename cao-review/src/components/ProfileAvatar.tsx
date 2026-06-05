import { Image, StyleSheet, View, ViewStyle } from 'react-native';

import { theme } from '@/constants/theme';

type ProfileAvatarProps = {
  uri: string;
  size?: 'sm' | 'md' | 'lg';
  verified?: boolean;
  style?: ViewStyle;
};

const SIZES = {
  sm: theme.spacing['2xl'],
  md: theme.spacing['3xl'],
  lg: theme.spacing['3xl'] + theme.spacing.lg,
} as const;

export function ProfileAvatar({ uri, size = 'md', verified = false, style }: ProfileAvatarProps) {
  const dimension = SIZES[size];

  return (
    <View style={[styles.wrap, { width: dimension, height: dimension }, style]}>
      <Image
        source={{ uri }}
        style={[styles.avatar, { width: dimension, height: dimension, borderRadius: dimension / 2 }]}
      />
      {verified ? <View style={styles.badge} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'relative',
  },
  avatar: {
    borderWidth: 2,
    borderColor: theme.colors.accent,
  },
  badge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: theme.spacing.lg,
    height: theme.spacing.lg,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.success,
    borderWidth: 2,
    borderColor: theme.colors.background,
  },
});
