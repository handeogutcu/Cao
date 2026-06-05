import { useCallback, useState } from 'react';
import { Alert, Image, ScrollView, Share, View } from 'react-native';

import { ContentColumn, ProfileSection, ScreenContainer, ScreenHeader, TextButton } from '@/components';
import { copy, formatCopy } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import { screenLayoutStyles } from '@/constants/screenLayout';
import { useTicketDetail } from '@/hooks/useTicketDetail';
import { TicketDetailActions } from '@/screens/ticket-detail/components/TicketDetailActions';
import { TicketDetailErrorState } from '@/screens/ticket-detail/components/TicketDetailErrorState';
import { TicketDetailHero } from '@/screens/ticket-detail/components/TicketDetailHero';
import { TicketDetailLoadingState } from '@/screens/ticket-detail/components/TicketDetailLoadingState';
import { TicketEntryInstructions } from '@/screens/ticket-detail/components/TicketEntryInstructions';
import { TicketQrSection } from '@/screens/ticket-detail/components/TicketQrSection';
import { TicketStatusSection } from '@/screens/ticket-detail/components/TicketStatusSection';
import { ticketDetailStyles } from '@/screens/ticket-detail/components/ticketDetailStyles';
import type { TicketDetailScreenProps } from '@/types/navigation';
import { formatDateTime } from '@/utils/formatEvent';
import {
  getTicketQrDisplayState,
  getTicketQrMessage,
  isQrVisible,
} from '@/utils/ticketDisplay';

export function TicketDetailScreen({ route, navigation }: TicketDetailScreenProps) {
  const { ticketId } = route.params;
  const { ticket, event, addressVisible, isLoading, openMaps } = useTicketDetail(ticketId);
  const [showDetails, setShowDetails] = useState(false);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const shareInvite = useCallback(async () => {
    if (!event) {
      return;
    }

    await Share.share({
      message: formatCopy(copy.eventDetail.shareMessage, {
        eventTitle: event.title,
        brandName: copy.brand.name,
        url: `${copy.helpers.inviteUrl}/${event.id}`,
      }),
      title: event.title,
    });
  }, [event]);

  const handleOpenMaps = useCallback(async () => {
    const result = await openMaps();
    if (!result.success) {
      Alert.alert(copy.brand.name, result.error ?? copy.navigation.openMapsPlaceholder);
    }
  }, [openMaps]);

  const handleAddWallet = useCallback(() => {
    navigation.navigate(ROUTES.WalletPlaceholder, { ticketId });
  }, [navigation, ticketId]);

  if (isLoading) {
    return <TicketDetailLoadingState />;
  }

  if (!ticket || !event) {
    return <TicketDetailErrorState onBack={handleBack} />;
  }

  const qrState = getTicketQrDisplayState(ticket);
  const showQr = isQrVisible(ticket);
  const qrMessage = getTicketQrMessage(qrState);
  const schedule = formatDateTime(event.date, event.startTime, event.endTime);

  return (
    <ScreenContainer padded={false}>
      <ScreenHeader onBack={handleBack} />
      <ScrollView contentContainerStyle={ticketDetailStyles.scroll} showsVerticalScrollIndicator={false}>
        <ContentColumn style={screenLayoutStyles.contentColumn}>
          <View style={ticketDetailStyles.ticketCard}>
            <Image source={{ uri: event.coverImage }} style={ticketDetailStyles.cover} />
            <View style={ticketDetailStyles.cardBody}>
              <TicketDetailHero event={event} schedule={schedule} />
              <TicketQrSection showQr={showQr} qrMessage={qrMessage} ticket={ticket} event={event} />
              <TicketDetailActions
                onAddWallet={handleAddWallet}
                onOpenInMaps={() => void handleOpenMaps()}
                onShareInvite={() => void shareInvite()}
              />
              <TextButton
                label={showDetails ? copy.common.cancel : copy.tickets.detail.showDetails}
                onPress={() => setShowDetails((current) => !current)}
                style={ticketDetailStyles.detailsToggle}
              />
              {showDetails ? (
                <>
                  <ProfileSection compact title={copy.tickets.detail.ticketStatusLabel}>
                    <TicketStatusSection ticket={ticket} event={event} addressVisible={addressVisible} />
                  </ProfileSection>
                  <ProfileSection compact title={copy.tickets.detail.securityTitle}>
                    <TicketEntryInstructions ticket={ticket} event={event} />
                  </ProfileSection>
                </>
              ) : null}
            </View>
          </View>
        </ContentColumn>
      </ScrollView>
    </ScreenContainer>
  );
}
