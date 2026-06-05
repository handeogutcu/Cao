import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';
import { EventStatus } from '@/types/enums';

type StatusBadgeProps = {
  status: EventStatus;
  style?: ViewStyle;
};

const LABELS: Record<EventStatus, string> = {
  [EventStatus.Draft]: copy.eventStatus.draft,
  [EventStatus.Published]: copy.eventStatus.published,
  [EventStatus.Live]: copy.eventStatus.live,
  [EventStatus.Ended]: copy.eventStatus.ended,
  [EventStatus.Cancelled]: copy.eventStatus.cancelled,
};

const COLORS: Record<EventStatus, string> = {
  [EventStatus.Draft]: theme.colors.textMuted,
  [EventStatus.Published]: theme.colors.accentSoft,
  [EventStatus.Live]: theme.colors.success,
  [EventStatus.Ended]: theme.colors.textMuted,
  [EventStatus.Cancelled]: theme.colors.error,
};

export function StatusBadge({ status, style }: StatusBadgeProps) {
  return (
    <View style={[styles.badge, style]}>
      <Text style={[styles.label, { color: COLORS[status] }]}>{LABELS[status]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.surfaceElevated,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
  },
  label: {
    ...theme.textStyles.label,
    textTransform: 'capitalize',
  },
});
