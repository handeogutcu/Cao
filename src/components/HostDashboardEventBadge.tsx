import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';
import { EventStatus } from '@/types/enums';
import type { MockEvent } from '@/types/models';

export type HostDashboardSection = 'active' | 'draft' | 'completed';

type HostDashboardEventBadgeProps = {
  event: MockEvent;
  section: HostDashboardSection;
  style?: ViewStyle;
};

function getBadgePresentation(
  event: MockEvent,
  section: HostDashboardSection,
): { label: string; color: string } {
  if (section === 'draft') {
    return {
      label: copy.dashboard.dashboardEventStatus.unpublished,
      color: theme.colors.textMuted,
    };
  }

  if (section === 'active') {
    return {
      label: copy.dashboard.dashboardEventStatus.live,
      color: theme.colors.success,
    };
  }

  if (event.status === EventStatus.Cancelled) {
    return {
      label: copy.dashboard.dashboardEventStatus.cancelled,
      color: theme.colors.error,
    };
  }

  return {
    label: copy.dashboard.dashboardEventStatus.ended,
    color: theme.colors.textMuted,
  };
}

export function HostDashboardEventBadge({ event, section, style }: HostDashboardEventBadgeProps) {
  const { label, color } = getBadgePresentation(event, section);

  return (
    <View style={[styles.badge, style]}>
      <Text style={[styles.label, { color }]}>{label}</Text>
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
  },
});
