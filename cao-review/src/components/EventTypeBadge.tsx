import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';
import { EventType } from '@/types/enums';

type EventTypeBadgeProps = {
  eventType: EventType;
  style?: ViewStyle;
};

const LABELS: Record<EventType, string> = {
  [EventType.Free]: copy.eventType.free,
  [EventType.Paid]: copy.eventType.paid,
  [EventType.InviteOnly]: copy.eventType.inviteOnly,
};

const VARIANTS: Record<EventType, { bg: string; text: string }> = {
  [EventType.Free]: {
    bg: theme.colors.accentMuted,
    text: theme.colors.accentSoft,
  },
  [EventType.Paid]: {
    bg: theme.colors.surfaceElevated,
    text: theme.colors.warning,
  },
  [EventType.InviteOnly]: {
    bg: theme.colors.surfaceElevated,
    text: theme.colors.pending,
  },
};

export function EventTypeBadge({ eventType, style }: EventTypeBadgeProps) {
  const variant = VARIANTS[eventType];

  return (
    <View style={[styles.badge, { backgroundColor: variant.bg }, style]}>
      <Text style={[styles.label, { color: variant.text }]}>{LABELS[eventType]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.full,
  },
  label: {
    ...theme.textStyles.label,
    textTransform: 'capitalize',
  },
});
