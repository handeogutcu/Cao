import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';
import { EventType } from '@/types/enums';

type EventTypeBadgeProps = {
  eventType: EventType;
  style?: ViewStyle;
};

export function EventTypeBadge({ eventType, style }: EventTypeBadgeProps) {
  if (eventType !== EventType.InviteOnly) {
    return null;
  }

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: theme.colors.surfaceElevated },
        style,
      ]}
    >
      <Text style={[styles.label, { color: theme.colors.pending }]}>
        {copy.eventType.inviteOnly}
      </Text>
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
