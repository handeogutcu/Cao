import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { copy } from '@/constants/copy';
import { premiumColors, premiumLayout, premiumShadow } from '@/constants/premiumTheme';
import type { MockUser } from '@/types/models';

type FollowingUserMenuSheetProps = {
  visible: boolean;
  user: MockUser | null;
  onClose: () => void;
  onUnfollow?: () => void;
  onBlock: () => void;
  showUnfollow?: boolean;
};

export function FollowingUserMenuSheet({
  visible,
  user,
  onClose,
  onUnfollow,
  onBlock,
  showUnfollow = true,
}: FollowingUserMenuSheetProps) {
  if (!user) {
    return null;
  }

  return (
    <Modal animationType="fade" transparent visible={visible} onRequestClose={onClose}>
      <Pressable accessibilityRole="button" onPress={onClose} style={styles.backdrop}>
        <Pressable style={styles.sheet} onPress={(event) => event.stopPropagation()}>
          <Text numberOfLines={1} style={styles.title}>
            {user.displayName}
          </Text>

          {showUnfollow && onUnfollow ? (
            <Pressable
              accessibilityRole="button"
              onPress={onUnfollow}
              style={({ pressed }) => [styles.option, pressed && styles.pressed]}
            >
              <Text style={styles.optionLabel}>{copy.profile.following.unfollow}</Text>
            </Pressable>
          ) : null}

          <Pressable
            accessibilityRole="button"
            onPress={onBlock}
            style={({ pressed }) => [styles.option, pressed && styles.pressed]}
          >
            <Text style={styles.destructiveLabel}>{copy.profile.following.blockUser}</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.62)',
  },
  sheet: {
    gap: premiumLayout.rowGap,
    paddingHorizontal: premiumLayout.screenPadding,
    paddingTop: premiumLayout.screenPadding,
    paddingBottom: premiumLayout.sectionGap,
    borderTopLeftRadius: premiumLayout.cardRadius,
    borderTopRightRadius: premiumLayout.cardRadius,
    backgroundColor: premiumColors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: premiumColors.borderGlass,
    ...premiumShadow.card,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: premiumColors.textMuted,
    marginBottom: 4,
  },
  option: {
    minHeight: premiumLayout.pillHeight,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: premiumLayout.cardRadius,
    backgroundColor: premiumColors.surfaceGlass,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: premiumColors.borderGlass,
  },
  optionLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: premiumColors.textPrimary,
  },
  destructiveLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: premiumColors.error,
  },
  pressed: {
    opacity: 0.88,
  },
});
