import { Ionicons } from '@expo/vector-icons';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';

type CitySelectorSheetProps = {
  visible: boolean;
  cities: readonly string[];
  selectedCity: string;
  onSelect: (city: string) => void;
  onClose: () => void;
};

export function CitySelectorSheet({
  visible,
  cities,
  selectedCity,
  onSelect,
  onClose,
}: CitySelectorSheetProps) {
  return (
    <Modal animationType="fade" transparent visible={visible} onRequestClose={onClose}>
      <Pressable accessibilityRole="button" onPress={onClose} style={styles.backdrop}>
        <Pressable style={styles.sheet} onPress={(event) => event.stopPropagation()}>
          <View style={styles.header}>
            <Text style={styles.title}>{copy.homeFeed.citySelector.title}</Text>
            <Pressable
              accessibilityLabel={copy.common.cancel}
              accessibilityRole="button"
              hitSlop={8}
              onPress={onClose}
              style={({ pressed }) => [styles.closeButton, pressed && styles.pressed]}
            >
              <Ionicons color={theme.colors.textMuted} name="close" size={22} />
            </Pressable>
          </View>

          <ScrollView
            bounces={false}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
          >
            {cities.map((city) => {
              const isSelected = city === selectedCity;

              return (
                <Pressable
                  key={city}
                  accessibilityRole="button"
                  accessibilityState={isSelected ? { selected: true } : undefined}
                  onPress={() => {
                    onSelect(city);
                    onClose();
                  }}
                  style={({ pressed }) => [
                    styles.row,
                    isSelected && styles.rowSelected,
                    pressed && styles.pressed,
                  ]}
                >
                  <Text style={[styles.rowLabel, isSelected && styles.rowLabelSelected]}>{city}</Text>
                  {isSelected ? (
                    <Ionicons color={theme.colors.accent} name="checkmark" size={20} />
                  ) : null}
                </Pressable>
              );
            })}
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: theme.colors.overlay,
  },
  sheet: {
    maxHeight: '55%',
    gap: theme.spacing.md,
    paddingHorizontal: theme.spacing.xl,
    paddingTop: theme.spacing.xl,
    paddingBottom: theme.spacing['2xl'],
    borderTopLeftRadius: theme.layout.infoCardRadius,
    borderTopRightRadius: theme.layout.infoCardRadius,
    backgroundColor: theme.colors.surfaceElevated,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
    ...theme.shadows.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    ...theme.textStyles.titleL,
    fontSize: theme.typography.sizes.lg,
  },
  closeButton: {
    width: theme.layout.minTouchTarget,
    height: theme.layout.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    gap: theme.spacing.sm,
    paddingBottom: theme.spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: theme.layout.buttonSecondaryHeight,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    backgroundColor: theme.colors.surfaceGlass,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.borderGlass,
  },
  rowSelected: {
    borderColor: theme.colors.borderAccent,
    backgroundColor: theme.colors.accentMuted,
  },
  rowLabel: {
    ...theme.textStyles.bodyStrong,
  },
  rowLabelSelected: {
    color: theme.colors.textPrimary,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
});
