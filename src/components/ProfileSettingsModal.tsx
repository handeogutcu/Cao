import { Ionicons } from '@expo/vector-icons';
import { Modal, Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { premiumColors, premiumLayout, premiumShadow } from '@/constants/premiumTheme';

type ProfileSettingsItem = {
  id: string;
  label: string;
  onPress: () => void;
};

type ProfileSettingsModalProps = {
  visible: boolean;
  items: ProfileSettingsItem[];
  onClose: () => void;
  onLogout: () => void;
  isLoggingOut?: boolean;
  style?: ViewStyle;
};

export function ProfileSettingsModal({
  visible,
  items,
  onClose,
  onLogout,
  isLoggingOut = false,
}: ProfileSettingsModalProps) {
  return (
    <Modal animationType="fade" transparent visible={visible} onRequestClose={onClose}>
      <Pressable accessibilityRole="button" onPress={onClose} style={styles.backdrop}>
        <Pressable style={styles.sheet} onPress={(event) => event.stopPropagation()}>
          <View style={styles.header}>
            <Text style={styles.title}>{copy.profile.settings.title}</Text>
            <Pressable
              accessibilityLabel={copy.common.cancel}
              accessibilityRole="button"
              hitSlop={8}
              onPress={onClose}
              style={({ pressed }) => [styles.closeButton, pressed && styles.pressed]}
            >
              <Ionicons color={premiumColors.textMuted} name="close" size={22} />
            </Pressable>
          </View>

          <View style={styles.list}>
            {items.map((item) => (
              <Pressable
                key={item.id}
                accessibilityRole="button"
                onPress={() => {
                  item.onPress();
                  onClose();
                }}
                style={({ pressed }) => [styles.row, pressed && styles.pressed]}
              >
                <Text style={styles.rowLabel}>{item.label}</Text>
                <Ionicons color={premiumColors.textMuted} name="chevron-forward" size={18} />
              </Pressable>
            ))}
          </View>

          <Pressable
            accessibilityRole="button"
            disabled={isLoggingOut}
            onPress={onLogout}
            style={({ pressed }) => [styles.logoutButton, pressed && styles.pressed]}
          >
            <Text style={styles.logoutLabel}>{copy.profile.logout}</Text>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: premiumColors.textPrimary,
  },
  closeButton: {
    width: premiumLayout.iconButton,
    height: premiumLayout.iconButton,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    gap: premiumLayout.rowGap,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: premiumLayout.pillHeight,
    paddingHorizontal: premiumLayout.screenPadding,
    borderRadius: premiumLayout.cardRadius,
    backgroundColor: premiumColors.surfaceGlass,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: premiumColors.borderGlass,
  },
  rowLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: premiumColors.textPrimary,
  },
  logoutButton: {
    minHeight: premiumLayout.pillHeight,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: premiumLayout.cardRadius,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: premiumColors.borderGlass,
    backgroundColor: premiumColors.surfaceGraphite,
  },
  logoutLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: premiumColors.error,
  },
  pressed: {
    opacity: 0.88,
  },
});
