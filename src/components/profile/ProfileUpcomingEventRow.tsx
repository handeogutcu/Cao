import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { premiumColors, premiumLayout, premiumTypography } from '@/constants/premiumTheme';
import type { MockEvent } from '@/types/models';
import { formatDateTime } from '@/utils/formatEvent';

type ProfileUpcomingEventRowProps = {
  event: MockEvent;
  onPress: () => void;
};

export function ProfileUpcomingEventRow({ event, onPress }: ProfileUpcomingEventRowProps) {
  const schedule = formatDateTime(event.date, event.startTime, event.endTime);
  const location = event.locationName ?? event.city;

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <Image source={{ uri: event.coverImage }} style={styles.image} />
      <View style={styles.content}>
        <Text numberOfLines={1} style={styles.title}>
          {event.title}
        </Text>
        <Text numberOfLines={1} style={styles.meta}>
          {schedule}
        </Text>
        <Text numberOfLines={1} style={styles.meta}>
          {location}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    height: premiumLayout.ticketCardHeight,
    flexDirection: 'row',
    borderRadius: premiumLayout.ticketCardRadius,
    overflow: 'hidden',
    backgroundColor: premiumColors.ticketCardBg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: premiumColors.border,
  },
  pressed: {
    opacity: 0.88,
  },
  image: {
    width: premiumLayout.ticketCardImageWidth,
    height: '100%',
  },
  content: {
    flex: 1,
    paddingHorizontal: premiumLayout.ticketCardPadding,
    paddingVertical: 8,
    justifyContent: 'center',
    gap: 0,
  },
  title: {
    ...premiumTypography.ticketCardTitle,
  },
  meta: {
    ...premiumTypography.ticketCardSubtitle,
  },
});
