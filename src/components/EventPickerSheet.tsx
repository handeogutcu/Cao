import { Ionicons } from '@expo/vector-icons';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';
import type { MockEvent } from '@/types/models';

type EventPickerSheetProps = {
  visible: boolean;
  events: MockEvent[];
  title: string;
  onSelect: (event: MockEvent) => void;
  onClose: () => void;
};

export function EventPickerSheet({
  visible,
  events,
  title,
  onSelect,
  onClose,
}: EventPickerSheetProps) {
  return (
    <Modal animationType="fade" transparent visible={visible} onRequestClose={onClose}>
      <Pressable accessibilityRole="button" onPress={onClose} style={styles.backdrop}>
        <Pressable style={styles.sheet} onPress={(event) => event.stopPropagation()}>
          <View style={styles.header}>
            <Text style={styles.title}>{title}</Text>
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
            {events.map((event) => (
              <Pressable
                key={event.id}
                accessibilityRole="button"
                onPress={() => {
                  onSelect(event);
                  onClose();
                }}
                style={({ pressed }) => [styles.row, pressed && styles.pressed]}
              >
                <View style={styles.rowCopy}>
                  <Text numberOfLines={1} style={styles.rowLabel}>
                    {event.title}
                  </Text>
                  <Text numberOfLines={1} style={styles.rowMeta}>
                    {event.city} · {event.date}
                  </Text>
                </View>
                <Ionicons color={theme.colors.textMuted} name="chevron-forward" size={18} />
              </Pressable>
            ))}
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
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    backgroundColor: theme.colors.surfaceGlass,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.borderGlass,
    gap: theme.spacing.md,
  },
  rowCopy: {
    flex: 1,
    gap: theme.spacing.xs,
  },
  rowLabel: {
    ...theme.textStyles.bodyStrong,
  },
  rowMeta: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
});
