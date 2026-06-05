import { useCallback, useState } from 'react';
import { Alert, Image, ScrollView, Share, View } from 'react-native';

import { ContentColumn, ScreenContainer, ScreenHeader } from '@/components';
import { FollowingUserMenuSheet } from '@/components/profile';
import { copy, formatCopy } from '@/constants/copy';
import { viewTicketAuthConfig } from '@/constants/authActions';
import { buildEventInviteLink } from '@/constants/brand';
import { ROUTES } from '@/constants/routes';
import { screenLayoutStyles } from '@/constants/screenLayout';
import { useAuthGuard } from '@/hooks/useAuthGuard';
import { useEventDetail } from '@/hooks/useEventDetail';
import { resetNavigationToAuth } from '@/navigation/resetToMainHome';
import { EventDetailErrorState } from '@/screens/event-detail/components/EventDetailErrorState';
import { EventDetailHero } from '@/screens/event-detail/components/EventDetailHero';
import { EventDetailInfo } from '@/screens/event-detail/components/EventDetailInfo';
import { EventDetailLoadingState } from '@/screens/event-detail/components/EventDetailLoadingState';
import { EventDetailLockedState } from '@/screens/event-detail/components/EventDetailLockedState';
import { EventDetailStickyFooter } from '@/screens/event-detail/components/EventDetailStickyFooter';
import { EventHostCard } from '@/screens/event-detail/components/EventHostCard';
import { EventInviteCodeSheet } from '@/screens/event-detail/components/EventInviteCodeSheet';
import { GuestNameSheet } from '@/screens/event-detail/components/GuestNameSheet';
import { EventLocationSection } from '@/screens/event-detail/components/EventLocationSection';
import { EventRulesSection } from '@/screens/event-detail/components/EventRulesSection';
import { eventDetailStyles } from '@/screens/event-detail/components/eventDetailStyles';
import { getEventInviteCode } from '@/services/eventService';
import { useAuthStore } from '@/store/authStore';
import { useFollowingStore } from '@/store/followingStore';
import type { EventDetailScreenProps } from '@/types/navigation';

export function EventDetailScreen({ navigation, route }: EventDetailScreenProps) {
  const { eventId, invite } = route.params;
  const [inviteSheetVisible, setInviteSheetVisible] = useState(false);
  const [guestNameSheetVisible, setGuestNameSheetVisible] = useState(false);
  const [hostMenuVisible, setHostMenuVisible] = useState(false);
  const {
    event,
    ctaState,
    isLoading,
    error,
    isSubmitting,
    isAuthenticated,
    isDetailLocked,
    isInviteLinkGuestJoin,
    inviteError,
    requestAccess,
    submitInviteCode,
    submitInviteLinkGuestJoin,
  } = useEventDetail(eventId, { inviteCode: invite });
  const { requireAuth } = useAuthGuard();
  const viewerUserId = useAuthStore((state) => state.user?.id ?? null);
  const follow = useFollowingStore((state) => state.follow);
  const unfollow = useFollowingStore((state) => state.unfollow);
  const blockUser = useFollowingStore((state) => state.blockUser);
  const isFollowing = useFollowingStore((state) => state.isFollowing);
  const followingByUser = useFollowingStore((state) => state.followingByUser);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const shareEvent = useCallback(async () => {
    if (!event) {
      return;
    }

    const inviteResult = await getEventInviteCode(event.id);
    const inviteCode = inviteResult.data ?? undefined;
    const url = inviteCode
      ? buildEventInviteLink(event.id, inviteCode)
      : `${copy.helpers.inviteUrl}/${event.id}`;

    await Share.share({
      message: formatCopy(copy.eventDetail.shareMessage, {
        eventTitle: event.title,
        brandName: copy.brand.name,
        url,
      }),
      title: event.title,
    });
  }, [event]);

  const handleRequestAccess = useCallback(async () => {
    const result = await requestAccess();
    if (!result.success) {
      Alert.alert(copy.brand.name, result.error);
      return;
    }

    navigation.navigate(ROUTES.RSVPConfirmation, {
      eventId: event?.id ?? eventId,
      mode: result.confirmationMode,
    });
  }, [event?.id, eventId, navigation, requestAccess]);

  const handleInviteLinkGuestJoin = useCallback(
    async (displayName: string) => {
      const result = await submitInviteLinkGuestJoin(displayName);
      if (!result.success) {
        return result;
      }

      navigation.navigate(ROUTES.RSVPConfirmation, {
        eventId: event?.id ?? eventId,
        mode: result.confirmationMode,
        source: 'invite_link_guest',
      });
      return result;
    },
    [event?.id, eventId, navigation, submitInviteLinkGuestJoin],
  );

  const handlePrimaryAction = useCallback(() => {
    if (!event || !ctaState || ctaState.disabled) {
      return;
    }

    if (ctaState.variant === 'view_ticket' && ctaState.ticketId) {
      if (!isAuthenticated) {
        requireAuth(viewTicketAuthConfig(event.title, ctaState.ticketId), () => {
          navigation.getParent()?.navigate(ROUTES.ProfileTab, {
            screen: ROUTES.TicketDetail,
            params: { ticketId: ctaState.ticketId! },
          });
        });
        return;
      }

      navigation.getParent()?.navigate(ROUTES.ProfileTab, {
        screen: ROUTES.TicketDetail,
        params: { ticketId: ctaState.ticketId },
      });
      return;
    }

    switch (ctaState.variant) {
      case 'enter_invite_code':
        setInviteSheetVisible(true);
        break;
      case 'join_waitlist':
        if (!isAuthenticated) {
          resetNavigationToAuth();
          break;
        }
        Alert.alert(copy.brand.name, copy.navigation.joinWaitlistPlaceholder);
        break;
      case 'request_access':
        if (isInviteLinkGuestJoin) {
          setGuestNameSheetVisible(true);
          break;
        }
        if (!isAuthenticated) {
          resetNavigationToAuth();
          break;
        }
        void handleRequestAccess();
        break;
      default:
        break;
    }
  }, [ctaState, event, handleRequestAccess, isAuthenticated, isInviteLinkGuestJoin, navigation, requireAuth]);

  const handleFollowHost = useCallback(() => {
    if (!viewerUserId || !event) {
      return;
    }

    if (isFollowing(viewerUserId, event.host.id)) {
      unfollow(viewerUserId, event.host.id);
      return;
    }

    follow(viewerUserId, event.host.id);
  }, [event, follow, isFollowing, unfollow, viewerUserId]);

  const handleBlockHost = useCallback(() => {
    if (!viewerUserId || !event) {
      return;
    }

    blockUser(viewerUserId, event.host.id);
    setHostMenuVisible(false);
  }, [blockUser, event, viewerUserId]);

  const handleOpenInMaps = useCallback(() => {
    navigation.navigate(ROUTES.ExploreMap);
  }, [navigation]);

  if (isLoading) {
    return <EventDetailLoadingState onBack={handleBack} />;
  }

  if (!event || error) {
    return <EventDetailErrorState error={error} onBack={handleBack} />;
  }

  if (isDetailLocked) {
    return (
      <EventDetailLockedState
        error={inviteError}
        eventTitle={event.title}
        isSubmitting={isSubmitting}
        onBack={handleBack}
        onSubmitCode={submitInviteCode}
      />
    );
  }

  const addressHidden = event.addressHidden;

  return (
    <ScreenContainer padded={false} contentStyle={eventDetailStyles.screenBody} edges={['top']}>
      <ScreenHeader onBack={handleBack} />
      <ScrollView
        style={eventDetailStyles.scrollView}
        contentContainerStyle={eventDetailStyles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <ContentColumn style={screenLayoutStyles.contentColumn}>
          <Image source={{ uri: event.coverImage }} style={eventDetailStyles.cover} />
          <View style={eventDetailStyles.content}>
            <EventDetailHero event={event} onShare={() => void shareEvent()} />
            <EventDetailInfo description={event.description} tags={event.tags} />
            <EventHostCard
              host={event.host}
              isFollowing={(followingByUser[viewerUserId ?? ''] ?? []).includes(event.host.id)}
              onFollowPress={handleFollowHost}
              onMorePress={() => setHostMenuVisible(true)}
              viewerUserId={viewerUserId}
            />
            <EventLocationSection
              locationName={event.locationName}
              city={event.city}
              address={event.address}
              addressHidden={addressHidden}
              onOpenInMaps={handleOpenInMaps}
            />
            <EventRulesSection
              dressCode={event.dressCode}
              ageLimit={event.ageLimit}
              reEntryAllowed={event.reEntryAllowed}
            />
          </View>
        </ContentColumn>
      </ScrollView>
      <EventDetailStickyFooter
        ctaState={ctaState}
        eventId={event.id}
        eventTitle={event.title}
        isSubmitting={isSubmitting}
        onPrimaryAction={handlePrimaryAction}
      />
      <EventInviteCodeSheet
        error={inviteError}
        isSubmitting={isSubmitting}
        visible={inviteSheetVisible}
        onClose={() => setInviteSheetVisible(false)}
        onSubmit={submitInviteCode}
      />
      <GuestNameSheet
        error={inviteError}
        isSubmitting={isSubmitting}
        visible={guestNameSheetVisible}
        onClose={() => setGuestNameSheetVisible(false)}
        onSubmit={handleInviteLinkGuestJoin}
      />
      <FollowingUserMenuSheet
        showUnfollow={false}
        user={event.host}
        visible={hostMenuVisible}
        onBlock={handleBlockHost}
        onClose={() => setHostMenuVisible(false)}
      />
    </ScreenContainer>
  );
}
