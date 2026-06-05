import { Modal, Pressable, StyleSheet, Text } from 'react-native';

import { premiumColors, premiumLayout, premiumShadow } from '@/constants/premiumTheme';

export type GuestActionMenuOption = {
  label: string;
  onPress: () => void;
  destructive?: boolean;
};

type GuestActionMenuSheetProps = {
  visible: boolean;
  guestName: string;
  options: GuestActionMenuOption[];
  onClose: () => void;
};

export function GuestActionMenuSheet({
  visible,
  guestName,
  options,
  onClose,
}: GuestActionMenuSheetProps) {
  const handleOptionPress = (option: GuestActionMenuOption) => {
    onClose();
    option.onPress();
  };

  return (
    <Modal animationType="fade" transparent visible={visible} onRequestClose={onClose}>
      <Pressable accessibilityRole="button" onPress={onClose} style={styles.backdrop}>
        <Pressable style={styles.sheet} onPress={(event) => event.stopPropagation()}>
          <Text numberOfLines={1} style={styles.title}>
            {guestName}
          </Text>

          {options.map((option) => (
            <Pressable
              key={option.label}
              accessibilityRole="button"
              onPress={() => handleOptionPress(option)}
              style={({ pressed }) => [styles.option, pressed && styles.pressed]}
            >
              <Text style={option.destructive ? styles.destructiveLabel : styles.optionLabel}>
                {option.label}
              </Text>
            </Pressable>
          ))}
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
