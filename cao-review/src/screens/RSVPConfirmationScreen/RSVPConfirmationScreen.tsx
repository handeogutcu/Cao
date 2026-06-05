import { Share } from 'react-native';

import {
  AnimationPlaceholder,
  PrimaryButton,
  ScreenContainer,
  ScreenHeader,
  SecondaryButton,
  TextButton,
} from '@/components';
import { copy, formatCopy } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import { getEventById } from '@/data/mockEvents';
import { getTicketsByGuest } from '@/data/mockTickets';
import { useAuthStore } from '@/store/authStore';
import type { RSVPConfirmationScreenProps } from '@/types/navigation';

export function RSVPConfirmationScreen({ navigation, route }: RSVPConfirmationScreenProps) {
  const { eventId, mode = 'pending' } = route.params;
  const event = getEventById(eventId);
  const copyBlock =
    mode === 'confirmed'
      ? copy.eventDetail.rsvpConfirmation.confirmed
      : copy.eventDetail.rsvpConfirmation.pending;

  const goToTicket = () => {
    const userId = useAuthStore.getState().user?.id ?? 'user-current';
    const ticket = getTicketsByGuest(userId).find((entry) => entry.eventId === eventId);

    if (ticket) {
      navigation.getParent()?.navigate(ROUTES.TicketsTab, {
        screen: ROUTES.TicketDetail,
        params: { ticketId: ticket.id },
      });
      return;
    }

    navigation.getParent()?.navigate(ROUTES.TicketsTab, { screen: ROUTES.Tickets });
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
    navigation.getParent()?.navigate(ROUTES.ProfileTab, {
      screen: ROUTES.Invite,
      params: { eventId },
    });
  };

  return (
    <ScreenContainer scrollable>
      <ScreenHeader title={copyBlock.title} onBack={() => navigation.goBack()} />
      <AnimationPlaceholder
        icon={mode === 'confirmed' ? '✓' : '⏳'}
        title={copyBlock.title}
        description={copyBlock.description}
        footnote={copy.polish.animationFootnote}
      />
      <PrimaryButton label={copy.eventDetail.cta.viewTicket} onPress={goToTicket} />
      <SecondaryButton label={copy.common.backToHome} onPress={goToHome} />
      <SecondaryButton label={copy.common.shareInvite} onPress={() => void shareInvite()} />
      <TextButton label={copy.profile.shortcuts.inviteFriends} onPress={openInviteScreen} />
    </ScreenContainer>
  );
}
