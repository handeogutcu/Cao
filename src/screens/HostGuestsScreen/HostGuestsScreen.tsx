import { useCallback, useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { EmptyState, ContentColumn, LoadingState, ProfileSection, ScreenContainer, ScreenHeader } from '@/components';
import { HostDashboardGuestRow } from '@/components/HostDashboardGuestRow';
import { copy } from '@/constants/copy';
import { premiumColors, premiumLayout } from '@/constants/premiumTheme';
import { screenLayoutStyles } from '@/constants/screenLayout';
import { layout, theme } from '@/constants/theme';
import { getEventById } from '@/data/mockEvents';
import { useHostDashboard } from '@/hooks/useHostDashboard';
import { useAuthStore } from '@/store/authStore';
import { useFollowingStore } from '@/store/followingStore';
import type { MockGuestRsvp } from '@/types/models';
import type { HostGuestsScreenProps } from '@/types/navigation';
import { buildHostDashboardGuestSections } from '@/utils/hostDashboardGuests';

export function HostGuestsScreen({ navigation }: HostGuestsScreenProps) {
  const currentUserId = useAuthStore((state) => state.user?.id ?? null);
  const { hostedEvents, guestRsvpsByStatus, isLoading, error } = useHostDashboard();
  const follow = useFollowingStore((state) => state.follow);
  const unfollow = useFollowingStore((state) => state.unfollow);
  const isFollowing = useFollowingStore((state) => state.isFollowing);
  const followingByUser = useFollowingStore((state) => state.followingByUser);

  const { approvedGuests, pastEventGuests } = useMemo(
    () => buildHostDashboardGuestSections(hostedEvents, guestRsvpsByStatus),
    [guestRsvpsByStatus, hostedEvents],
  );

  const handleFollowGuest = useCallback(
    (guestId: string) => {
      if (!currentUserId || guestId === currentUserId) {
        return;
      }

      if (isFollowing(currentUserId, guestId)) {
        unfollow(currentUserId, guestId);
        return;
      }

      follow(currentUserId, guestId);
    },
    [currentUserId, follow, isFollowing, unfollow],
  );

  const renderGuestRow = (rsvp: MockGuestRsvp) => {
    const event = getEventById(rsvp.eventId);
    const guestIsFollowing = currentUserId
      ? (followingByUser[currentUserId] ?? []).includes(rsvp.guest.id)
      : false;
    const showFollowButton = Boolean(currentUserId && rsvp.guest.id !== currentUserId);

    return (
      <HostDashboardGuestRow
        key={rsvp.id}
        eventDate={event?.date ?? rsvp.requestedAt}
        eventTitle={event?.title ?? copy.profile.guestList.title}
        isFollowing={guestIsFollowing}
        rsvp={rsvp}
        showFollowButton={showFollowButton}
        onFollowPress={() => handleFollowGuest(rsvp.guest.id)}
      />
    );
  };

  if (isLoading) {
    return (
      <ScreenContainer padded={false} style={styles.screen}>
        <ScreenHeader title={copy.profile.stats.guests} onBack={() => navigation.goBack()} />
        <ContentColumn style={screenLayoutStyles.contentColumn}>
          <LoadingState message={copy.common.loading} />
        </ContentColumn>
      </ScreenContainer>
    );
  }

  if (error) {
    return (
      <ScreenContainer padded={false} style={styles.screen}>
        <ScreenHeader title={copy.profile.stats.guests} onBack={() => navigation.goBack()} />
        <ContentColumn style={screenLayoutStyles.contentColumn}>
          <EmptyState compact description={error} title={copy.profile.stats.guests} />
        </ContentColumn>
      </ScreenContainer>
    );
  }

  const hasGuests = approvedGuests.length > 0 || pastEventGuests.length > 0;

  return (
    <ScreenContainer padded={false} style={styles.screen}>
      <ScreenHeader title={copy.profile.stats.guests} onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <ContentColumn style={screenLayoutStyles.contentColumn}>
          {!hasGuests ? (
            <EmptyState compact title={copy.profile.host.noGuests} style={styles.emptyState} />
          ) : (
            <View style={styles.sections}>
              {approvedGuests.length > 0 ? (
                <ProfileSection compact title={copy.profile.host.approvedGuests}>
                  <View style={styles.list}>{approvedGuests.map(renderGuestRow)}</View>
                </ProfileSection>
              ) : null}

              {pastEventGuests.length > 0 ? (
                <ProfileSection compact title={copy.profile.host.completed}>
                  <View style={styles.list}>{pastEventGuests.map(renderGuestRow)}</View>
                </ProfileSection>
              ) : null}
            </View>
          )}
        </ContentColumn>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: premiumColors.background,
  },
  scroll: {
    paddingBottom: layout.screenBottomPaddingWithTab,
  },
  sections: {
    gap: premiumLayout.sectionGap,
  },
  list: {
    gap: theme.layout.cardStackGap,
  },
  emptyState: {
    marginTop: premiumLayout.rowGap,
  },
});
