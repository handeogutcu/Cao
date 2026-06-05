import { format, parseISO } from 'date-fns';
import type { ReactNode } from 'react';
import { Image, Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { theme } from '@/constants/theme';
import type { MockGuestRsvp } from '@/types/models';
import { formatUsername } from '@/utils/username';

const AVATAR_SIZE = 40;

type HostGuestRowCardProps = {
  rsvp: MockGuestRsvp;
  eventTitle: string;
  eventDate: string;
  onPress?: () => void;
  children?: ReactNode;
  style?: ViewStyle;
};

export function HostGuestRowCard({
  rsvp,
  eventTitle,
  eventDate,
  onPress,
  children,
  style,
}: HostGuestRowCardProps) {
  const formattedDate = format(parseISO(eventDate), 'MMM d');
  const { guest } = rsvp;

  return (
    <View style={[styles.card, style]}>
      <Pressable
        accessibilityRole="button"
        disabled={!onPress}
        onPress={onPress}
        style={({ pressed }) => [styles.mainRow, pressed && onPress && styles.pressed]}
      >
        <Image source={{ uri: guest.avatarUrl }} style={styles.avatar} />
        <View style={styles.body}>
          <Text numberOfLines={1} style={styles.name}>
            {guest.displayName}
          </Text>
          <Text numberOfLines={2} style={styles.subtitle}>
            {formatUsername(guest)} · {eventTitle} · {formattedDate}
          </Text>
        </View>
      </Pressable>
      {children ? <View style={styles.actions}>{children}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    padding: theme.spacing.md,
    backgroundColor: theme.colors.surfaceGlass,
    borderRadius: theme.borderRadius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
  },
  mainRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
    minWidth: 0,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: theme.borderRadius.full,
  },
  body: {
    flex: 1,
    gap: 2,
    minWidth: 0,
  },
  name: {
    ...theme.textStyles.bodyStrong,
  },
  subtitle: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    flexShrink: 0,
    justifyContent: 'flex-end',
  },
});
