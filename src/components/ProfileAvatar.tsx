import { Ionicons } from '@expo/vector-icons';
import { Image, Pressable, StyleSheet, View, ViewStyle } from 'react-native';

import { premiumColors, premiumLayout } from '@/constants/premiumTheme';

type ProfileAvatarProps = {
  uri: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'profile';
  verified?: boolean;
  online?: boolean;
  showRing?: boolean;
  onEditPress?: () => void;
  style?: ViewStyle;
};

const SIZES = {
  sm: 40,
  md: 56,
  lg: 88,
  xl: premiumLayout.avatarLg,
  profile: premiumLayout.avatarProfile,
} as const;

export function ProfileAvatar({
  uri,
  size = 'md',
  online = false,
  showRing = true,
  onEditPress,
  style,
}: ProfileAvatarProps) {
  const dimension = SIZES[size];

  return (
    <View style={[styles.wrap, { width: dimension, height: dimension }, style]}>
      <Image
        source={{ uri }}
        style={[
          styles.avatar,
          showRing && styles.avatarRing,
          {
            width: dimension,
            height: dimension,
            borderRadius: dimension / 2,
          },
        ]}
      />
      {online ? <View style={styles.onlineDot} /> : null}
      {onEditPress ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Edit profile"
          onPress={onEditPress}
          style={({ pressed }) => [styles.editButton, pressed && styles.pressed]}
        >
          <Ionicons color={premiumColors.textPrimary} name="pencil" size={14} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'relative',
  },
  avatar: {
    backgroundColor: premiumColors.surfaceElevated,
  },
  avatarRing: {
    borderWidth: 3,
    borderColor: premiumColors.accent,
  },
  onlineDot: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: premiumColors.online,
    borderWidth: 3,
    borderColor: premiumColors.background,
  },
  editButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: premiumColors.accent,
    borderWidth: 3,
    borderColor: premiumColors.background,
  },
  pressed: {
    opacity: 0.88,
  },
});
