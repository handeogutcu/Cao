import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';
import { TicketStatus } from '@/types/enums';

type TicketStatusBadgeProps = {
  status: TicketStatus;
  style?: ViewStyle;
};

const LABELS: Record<TicketStatus, string> = {
  [TicketStatus.Pending]: copy.tickets.status.pending,
  [TicketStatus.Approved]: copy.tickets.status.approved,
  [TicketStatus.Rejected]: copy.tickets.status.rejected,
  [TicketStatus.CheckedIn]: copy.tickets.status.checkedIn,
  [TicketStatus.Expired]: copy.tickets.status.expired,
  [TicketStatus.Cancelled]: copy.tickets.status.cancelled,
};

const COLORS: Record<TicketStatus, string> = {
  [TicketStatus.Pending]: theme.colors.pending,
  [TicketStatus.Approved]: theme.colors.success,
  [TicketStatus.Rejected]: theme.colors.error,
  [TicketStatus.CheckedIn]: theme.colors.success,
  [TicketStatus.Expired]: theme.colors.textMuted,
  [TicketStatus.Cancelled]: theme.colors.error,
};

export function TicketStatusBadge({ status, style }: TicketStatusBadgeProps) {
  return (
    <View style={[styles.badge, style]}>
      <View style={[styles.dot, { backgroundColor: COLORS[status] }]} />
      <Text style={[styles.label, { color: COLORS[status] }]}>{LABELS[status]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.surfaceElevated,
  },
  dot: {
    width: theme.spacing.sm,
    height: theme.spacing.sm,
    borderRadius: theme.borderRadius.full,
  },
  label: {
    ...theme.textStyles.caption,
    fontWeight: theme.typography.weights.semibold,
  },
});
