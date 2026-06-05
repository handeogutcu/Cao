import { Share, StyleSheet, Text } from 'react-native';

import {
  AnimationPlaceholder,
  ContentColumn,
  PrimaryButton,
  ScreenContainer,
  ScreenHeader,
  SecondaryButton,
  TextButton,
} from '@/components';
import { copy, formatCopy } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import { colors, spacing, textStyles } from '@/constants/theme';
import { screenLayoutStyles } from '@/constants/screenLayout';
import { getEventById } from '@/data/mockEvents';
import { resetNavigationToAuth } from '@/navigation/resetToMainHome';
import { getMyTickets } from '@/services/ticketService';
import { useAuthStore } from '@/store/authStore';
import type { RSVPConfirmationScreenProps } from '@/types/navigation';

export function RSVPConfirmationScreen({ navigation, route }: RSVPConfirmationScreenProps) {
  const { eventId, mode = 'pending', source } = route.params;
  const event = getEventById(eventId);
  const isAuthenticated = useAuthStore((state) => state.user != null);
  const isInviteLinkGuest = source === 'invite_link_guest' && !isAuthenticated;

  const copyBlock =
    mode === 'confirmed'
      ? copy.eventDetail.rsvpConfirmation.confirmed
      : isInviteLinkGuest
        ? copy.eventDetail.rsvpConfirmation.guestPending
        : copy.eventDetail.rsvpConfirmation.pending;

  const goToTicket = async () => {
    const userId = useAuthStore.getState().user?.id ?? 'user-current';
    const result = await getMyTickets(userId);
    const ticket = result.data?.find((entry) => entry.eventId === eventId);

    if (ticket) {
      navigation.getParent()?.navigate(ROUTES.ProfileTab, {
        screen: ROUTES.TicketDetail,
        params: { ticketId: ticket.id },
      });
      return;
    }

    navigation.getParent()?.navigate(ROUTES.ProfileTab, { screen: ROUTES.Profile });
  };

  const goToHome = () => {
    navigation.navigate(ROUTES.HomeFeed);
  };

  const shareInvite = async () => {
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
  };

  const openInviteScreen = () => {
    navigation.getParent()?.navigate(ROUTES.CreateTab, {
      screen: ROUTES.Invite,
      params: { eventId },
    });
  };

  const showTicketActions = mode === 'confirmed';
  const showGuestUpsell = isInviteLinkGuest && mode === 'pending';
  const icon = mode === 'pending' ? '⏳' : '✓';

  return (
    <ScreenContainer scrollable padded={false}>
      <ScreenHeader title={copyBlock.title} onBack={() => navigation.goBack()} />
      <ContentColumn style={screenLayoutStyles.contentColumn}>
        <AnimationPlaceholder
          icon={icon}
          title={copyBlock.title}
          description={copyBlock.description}
          footnote={copy.polish.animationFootnote}
        />
        {showTicketActions ? (
          <PrimaryButton label={copy.eventDetail.cta.viewTicket} onPress={() => void goToTicket()} />
        ) : (
          <PrimaryButton label={copy.common.backToHome} onPress={goToHome} />
        )}
        {showGuestUpsell ? (
          <>
            <Text style={styles.guestHint}>{copy.eventDetail.rsvpConfirmation.guestAccountHint}</Text>
            <SecondaryButton label={copy.common.getStarted} onPress={resetNavigationToAuth} />
          </>
        ) : null}
        {showTicketActions ? (
          <SecondaryButton label={copy.common.backToHome} onPress={goToHome} />
        ) : null}
        {showTicketActions ? (
          <SecondaryButton label={copy.common.shareInvite} onPress={() => void shareInvite()} />
        ) : null}
        {showTicketActions ? (
          <TextButton label={copy.profile.shortcuts.inviteFriends} onPress={openInviteScreen} />
        ) : null}
      </ContentColumn>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  guestHint: {
    ...textStyles.body,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
});
