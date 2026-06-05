import { Text, View } from 'react-native';

import { ContentColumn, StickyEventCTA } from '@/components';
import { screenLayoutStyles } from '@/constants/screenLayout';
import type { EventCtaState } from '@/utils/eventCtaState';

import { eventDetailStyles } from './eventDetailStyles';

type EventDetailStickyFooterProps = {
  ctaState: EventCtaState | null;
  isSubmitting: boolean;
  eventId: string;
  eventTitle: string;
  onPrimaryAction: () => void;
};

export function EventDetailStickyFooter({
  ctaState,
  isSubmitting,
  eventId,
  eventTitle,
  onPrimaryAction,
}: EventDetailStickyFooterProps) {
  if (!ctaState) {
    return null;
  }

  const statusBannerVariants: EventCtaState['variant'][] = [
    'pending_approval',
    'request_rejected',
    'expired',
  ];

  if (!statusBannerVariants.includes(ctaState.variant)) {
    return (
      <View style={eventDetailStyles.footerShell}>
        <ContentColumn style={screenLayoutStyles.contentColumn}>
          <StickyEventCTA
            disabled={ctaState.disabled}
            eventId={eventId}
            eventTitle={eventTitle}
            label={ctaState.label}
            loading={isSubmitting}
            onPress={onPrimaryAction}
          />
        </ContentColumn>
      </View>
    );
  }

  return (
    <View style={[eventDetailStyles.footerShell, eventDetailStyles.statusBanner]}>
      <ContentColumn style={screenLayoutStyles.contentColumn}>
        <Text style={eventDetailStyles.statusText}>{ctaState.label}</Text>
      </ContentColumn>
    </View>
  );
}
