import { format, parseISO } from 'date-fns';
import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { theme } from '@/constants/theme';
import type { MockEvent } from '@/types/models';

import { CapacityProgressBar } from './CapacityProgressBar';
import { StatusBadge } from './StatusBadge';

type HostEventStatusCardProps = {
  event: MockEvent;
  onPress?: () => void;
  style?: ViewStyle;
};

export function HostEventStatusCard({ event, onPress, style }: HostEventStatusCardProps) {
  const formattedDate = format(parseISO(event.date), 'MMM d, yyyy');

  const content = (
    <>
      <View style={styles.header}>
        <Text numberOfLines={1} style={styles.title}>
          {event.title}
        </Text>
        <StatusBadge status={event.status} />
      </View>
      <Text style={styles.meta}>
        {formattedDate} · {event.city}
      </Text>
      <CapacityProgressBar capacity={event.capacity} goingCount={event.goingCount} />
      {onPress ? <Text style={styles.chevron}>›</Text> : null}
    </>
  );

  if (!onPress) {
    return <View style={[styles.card, style]}>{content}</View>;
  }

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed, style]}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: theme.spacing.lg,
    padding: theme.layout.cardPadding,
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.borderRadius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing.md,
  },
  title: {
    ...theme.textStyles.bodyStrong,
    flex: 1,
  },
  meta: {
    ...theme.textStyles.caption,
    color: theme.colors.textSecondary,
  },
  chevron: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
    fontSize: theme.typography.sizes.xl,
    alignSelf: 'center',
  },
});
