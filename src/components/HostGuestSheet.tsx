import { Ionicons } from '@expo/vector-icons';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';
import type { GuestRsvpsByStatus } from '@/hooks/useHostDashboard';
import type { MockEvent } from '@/types/models';

import { HostEventGuestPanel, type HostGuestActionHandlers } from './HostEventGuestPanel';

type HostGuestSheetProps = {
  visible: boolean;
  event: MockEvent | null;
  variant: 'active' | 'completed' | null;
  guestRsvpsByStatus: GuestRsvpsByStatus;
  actionLoadingId: string | null;
  handlers: HostGuestActionHandlers;
  onClose: () => void;
};

export function HostGuestSheet({
  visible,
  event,
  variant,
  guestRsvpsByStatus,
  actionLoadingId,
  handlers,
  onClose,
}: HostGuestSheetProps) {
  if (!event || !variant) {
    return null;
  }

  return (
    <Modal animationType="fade" transparent visible={visible} onRequestClose={onClose}>
      <Pressable accessibilityRole="button" onPress={onClose} style={styles.backdrop}>
        <Pressable style={styles.sheet} onPress={(pressEvent) => pressEvent.stopPropagation()}>
          <View style={styles.header}>
            <Text numberOfLines={1} style={styles.title}>
              {event.title}
            </Text>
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
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
          >
            <HostEventGuestPanel
              key={event.id}
              actionLoadingId={actionLoadingId}
              eventDate={event.date}
              eventId={event.id}
              eventTitle={event.title}
              guestRsvpsByStatus={guestRsvpsByStatus}
              handlers={handlers}
              presentation="sheet"
              variant={variant}
            />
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
    maxHeight: '70%',
    gap: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
    paddingTop: theme.spacing.md,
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
    gap: theme.spacing.sm,
  },
  title: {
    ...theme.textStyles.titleL,
    flex: 1,
    fontSize: theme.typography.sizes.lg,
  },
  closeButton: {
    width: theme.layout.minTouchTarget,
    height: theme.layout.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    gap: theme.spacing.md,
    paddingBottom: theme.spacing.sm,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
});
