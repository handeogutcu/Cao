import { Ionicons } from '@expo/vector-icons';
import { Image, Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { premiumColors, premiumLayout, premiumTypography } from '@/constants/premiumTheme';
import type { MockEvent, MockTicket } from '@/types/models';
import { formatDateTime } from '@/utils/formatEvent';
import { hasQrReadyIndicator } from '@/utils/ticketDisplay';

export type PremiumTicketCardVariant = 'approved' | 'pending' | 'past';

type PremiumTicketCardProps = {
  ticket: MockTicket;
  event: MockEvent | undefined;
  variant: PremiumTicketCardVariant;
  onPress: () => void;
  style?: ViewStyle;
};

export function PremiumTicketCard({
  ticket,
  event,
  variant,
  onPress,
  style,
}: PremiumTicketCardProps) {
  const title = event?.title ?? copy.tickets.fallbackEventTitle;
  const schedule =
    event != null ? formatDateTime(event.date, event.startTime, event.endTime) : '';
  const location = event?.locationName ?? event?.city ?? '';
  const showQrIcon = variant === 'approved' && hasQrReadyIndicator(ticket);
  const isPast = variant === 'past';

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        isPast && styles.cardPast,
        pressed && styles.pressed,
        style,
      ]}
    >
      {event?.coverImage ? (
        <Image source={{ uri: event.coverImage }} style={styles.image} />
      ) : (
        <View style={[styles.image, styles.imageFallback]} />
      )}

      <View style={styles.content}>
        <Text numberOfLines={1} style={styles.title}>
          {title}
        </Text>
        {schedule ? (
          <Text numberOfLines={1} style={styles.meta}>
            {schedule}
          </Text>
        ) : null}
        {location ? (
          <Text numberOfLines={1} style={styles.meta}>
            {location}
          </Text>
        ) : null}
      </View>

      {showQrIcon ? (
        <View style={styles.qrIcon}>
          <Ionicons color={premiumColors.accentSoft} name="qr-code-outline" size={22} />
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    height: premiumLayout.ticketCardHeight,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: premiumLayout.ticketCardRadius,
    overflow: 'hidden',
    backgroundColor: premiumColors.ticketCardBg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: premiumColors.border,
  },
  cardPast: {
    opacity: 0.72,
  },
  pressed: {
    opacity: 0.88,
  },
  image: {
    width: premiumLayout.ticketCardImageWidth,
    height: '100%',
  },
  imageFallback: {
    backgroundColor: premiumColors.surface,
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
  qrIcon: {
    paddingRight: premiumLayout.ticketCardPadding,
    justifyContent: 'center',
  },
});
