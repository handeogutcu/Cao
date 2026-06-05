import { useCallback, useMemo, useRef, useState } from 'react';
import {
  Alert,
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  ContentColumn,
  EmptyState,
  LoadingState,
  ProfileSettingsModal,
  ScreenContainer,
} from '@/components';
import {
  FollowingUserMenuSheet,
  ProfileActionBar,
  ProfileBio,
  ProfileFilterChips,
  PROFILE_TICKET_FILTERS,
  ProfileFriendRow,
  ProfileHero,
  ProfileMainTab,
  ProfileTabBar,
  ProfileUpcomingEventRow,
} from '@/components/profile';
import { copy } from '@/constants/copy';
import { premiumColors, premiumLayout, premiumTypography } from '@/constants/premiumTheme';
import { ROUTES } from '@/constants/routes';
import { layout } from '@/constants/theme';
import { useAuth } from '@/hooks/useAuth';
import { useProfile } from '@/hooks/useProfile';
import { useProfileFriends } from '@/hooks/useProfileFriends';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { useTickets } from '@/hooks/useTickets';
import { navigationRef } from '@/navigation/navigationRef';
import { resetNavigationToAuth } from '@/navigation/resetToMainHome';
import { useAuthStore } from '@/store/authStore';
import { useFollowingStore } from '@/store/followingStore';
import type { ProfileScreenProps } from '@/types/navigation';
import type { MockUser } from '@/types/models';
import type { ProfileTicketFilter, ProfileTicketItem } from '@/utils/profileUpcomingItems';
import {
  buildProfileTicketItems,
  filterProfileTicketItems,
} from '@/utils/profileUpcomingItems';

function getTicketEmptyMessage(filter: ProfileTicketFilter): string {
  switch (filter) {
    case 'approved':
      return copy.profile.empty.approved;
    case 'pending':
      return copy.profile.empty.pending;
    case 'past':
      return copy.profile.empty.past;
    default:
      return copy.profile.empty.discover;
  }
}

type ProfileTicketsPageProps = {
  filter: ProfileTicketFilter;
  items: ProfileTicketItem[];
  pageWidth: number;
  onOpenTicket: (item: ProfileTicketItem) => void;
  onExplore: () => void;
  onSeeAll: () => void;
};

function ProfileTicketsPage({
  filter,
  items,
  pageWidth,
  onOpenTicket,
  onExplore,
  onSeeAll,
}: ProfileTicketsPageProps) {
  return (
    <View style={{ width: pageWidth }}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{copy.profile.sections.tickets}</Text>
        <Pressable accessibilityRole="button" onPress={onSeeAll}>
          <Text style={styles.sectionAction}>{copy.profile.actions.seeAll}</Text>
        </Pressable>
      </View>

      {items.length === 0 ? (
        <EmptyState
          compact
          title={getTicketEmptyMessage(filter)}
          onAction={onExplore}
          actionLabel={copy.common.exploreMore}
          style={styles.emptyState}
        />
      ) : (
        <View style={styles.cardList}>
          {items.map((item) => (
            <ProfileUpcomingEventRow
              key={item.id}
              event={item.event}
              onPress={() => onOpenTicket(item)}
            />
          ))}
        </View>
      )}
    </View>
  );
}

export function ProfileScreen({ navigation }: ProfileScreenProps) {
  const { signOut, isSubmitting: isSigningOut } = useAuth();
  const storeUser = useAuthStore((state) => state.user);
  const {
    profile,
    upcomingEvents,
    stats,
    isLoading,
    error,
  } = useProfile();
  const { sections: ticketSections } = useTickets();
  const friends = useProfileFriends();
  const unfollow = useFollowingStore((state) => state.unfollow);
  const blockUser = useFollowingStore((state) => state.blockUser);
  const [settingsVisible, setSettingsVisible] = useState(false);
  const [menuUser, setMenuUser] = useState<MockUser | null>(null);
  const [activeTab, setActiveTab] = useState<ProfileMainTab>('tickets');
  const [ticketFilter, setTicketFilter] = useState<ProfileTicketFilter>('all');
  const ticketsPagerRef = useRef<FlatList<ProfileTicketFilter>>(null);
  const { contentWidth } = useResponsiveLayout();

  const pageWidth = useMemo(
    () => contentWidth - 2 * premiumLayout.screenPadding,
    [contentWidth],
  );

  const displayProfile = profile ?? storeUser;
  const hasBio = Boolean(displayProfile?.bio?.trim());

  const ticketItems = useMemo(
    () =>
      buildProfileTicketItems({
        approvedTickets: ticketSections.approved,
        pendingTickets: ticketSections.pending,
        pastTickets: ticketSections.past,
        joinedUpcomingEvents: upcomingEvents,
      }),
    [
      ticketSections.approved,
      ticketSections.pending,
      ticketSections.past,
      upcomingEvents,
    ],
  );

  const ticketsByFilter = useMemo(
    () => ({
      all: filterProfileTicketItems(ticketItems, 'all'),
      approved: filterProfileTicketItems(ticketItems, 'approved'),
      pending: filterProfileTicketItems(ticketItems, 'pending'),
      past: filterProfileTicketItems(ticketItems, 'past'),
    }),
    [ticketItems],
  );

  const handleTicketFilterChange = useCallback((filter: ProfileTicketFilter) => {
    setTicketFilter(filter);
    const index = PROFILE_TICKET_FILTERS.indexOf(filter);

    if (index >= 0) {
      ticketsPagerRef.current?.scrollToIndex({ index, animated: true });
    }
  }, []);

  const handleTicketsMomentumScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const index = Math.round(event.nativeEvent.contentOffset.x / pageWidth);
      const filter = PROFILE_TICKET_FILTERS[index];

      if (filter) {
        setTicketFilter(filter);
      }
    },
    [pageWidth],
  );

  const openSeeAllTickets = () => {
    Alert.alert(copy.profile.sections.tickets, copy.profile.actions.seeAll);
  };

  const openEditProfile = () => {
    navigation.navigate(ROUTES.EditProfile);
  };

  const openProfileEvents = (initialTab: 'joined' | 'hosted' | 'saved') => {
    navigation.navigate(ROUTES.ProfileEvents, { initialTab });
  };

  const openEventDetail = (eventId: string) => {
    navigation.getParent()?.navigate(ROUTES.HomeTab, {
      screen: ROUTES.EventDetail,
      params: { eventId },
    });
  };

  const openTicketItem = (item: ProfileTicketItem) => {
    if (item.ticket && item.status !== 'pending') {
      navigation.navigate(ROUTES.TicketDetail, { ticketId: item.ticket.id });
      return;
    }

    openEventDetail(item.event.id);
  };

  const openNotifications = () => {
    navigation.getParent()?.navigate(ROUTES.HomeTab, {
      screen: ROUTES.Notifications,
    });
  };

  const openSearch = () => {
    navigation.getParent()?.navigate(ROUTES.HomeTab, {
      screen: ROUTES.Search,
      params: { originTab: ROUTES.ProfileTab },
    });
  };

  const openExplore = () => {
    navigation.getParent()?.navigate(ROUTES.ExploreTab, { screen: ROUTES.ExploreMap });
  };

  const openCreateEvent = () => {
    navigation.getParent()?.navigate(ROUTES.CreateTab, { screen: ROUTES.CreateHub });
  };

  const exploreEvents = () => {
    navigation.getParent()?.navigate(ROUTES.HomeTab, { screen: ROUTES.HomeFeed });
  };

  const settingsItems = [
    {
      id: 'privacy',
      label: copy.profile.shortcuts.privacy,
      onPress: () => {
        navigation.navigate(ROUTES.ProfilePrivacy);
      },
    },
    {
      id: 'blocked-users',
      label: copy.profile.shortcuts.blockedUsers,
      onPress: () => {
        navigation.navigate(ROUTES.ProfileBlockedUsers);
      },
    },
    {
      id: 'invite',
      label: copy.profile.shortcuts.inviteFriends,
      onPress: () => {
        Alert.alert(copy.invite.title, copy.invite.comingSoon);
      },
    },
  ];

  if (isLoading && !displayProfile) {
    return (
      <ScreenContainer style={styles.screen}>
        <LoadingState message={copy.polish.loadingProfile} />
      </ScreenContainer>
    );
  }

  if (!displayProfile) {
    return (
      <ScreenContainer scrollable style={styles.screen}>
        <Text style={styles.errorTitle}>{copy.errors.signInRequired}</Text>
        {error ? <Text style={styles.errorBody}>{error}</Text> : null}
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer padded={false} style={styles.screen}>
      <ContentColumn>
        <ProfileActionBar
          onMorePress={() => setSettingsVisible(true)}
          onNotificationsPress={openNotifications}
          onSearchPress={openSearch}
        />
      </ContentColumn>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        style={styles.scrollView}
      >
        <ContentColumn style={styles.column}>
        <ProfileHero
          eventsHosted={stats.eventsHosted}
          eventsJoined={stats.eventsJoined}
          eventsSaved={stats.eventsSaved}
          profile={displayProfile}
          style={!hasBio ? styles.heroWithoutBio : undefined}
          onEditPress={openEditProfile}
          onJoinedPress={() => openProfileEvents('joined')}
          onHostedPress={() => openProfileEvents('hosted')}
          onSavedPress={() => openProfileEvents('saved')}
        />

        {hasBio ? <ProfileBio bio={displayProfile.bio} /> : null}

        <ProfileTabBar value={activeTab} onChange={setActiveTab} />

        {activeTab === 'tickets' ? (
          <View style={styles.ticketsTab}>
            <ProfileFilterChips value={ticketFilter} onChange={handleTicketFilterChange} />

            <FlatList
              ref={ticketsPagerRef}
              data={[...PROFILE_TICKET_FILTERS]}
              horizontal
              pagingEnabled
              bounces={false}
              decelerationRate="fast"
              disableIntervalMomentum
              nestedScrollEnabled
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) => item}
              getItemLayout={(_, index) => ({
                length: pageWidth,
                offset: pageWidth * index,
                index,
              })}
              onMomentumScrollEnd={handleTicketsMomentumScrollEnd}
              onScrollToIndexFailed={(info) => {
                ticketsPagerRef.current?.scrollToOffset({
                  offset: pageWidth * info.index,
                  animated: false,
                });
              }}
              renderItem={({ item: filter }) => (
                <ProfileTicketsPage
                  filter={filter}
                  items={ticketsByFilter[filter]}
                  pageWidth={pageWidth}
                  onOpenTicket={openTicketItem}
                  onExplore={exploreEvents}
                  onSeeAll={openSeeAllTickets}
                />
              )}
              style={styles.ticketsPager}
            />
          </View>
        ) : null}

        {activeTab === 'friends' ? (
          <View style={styles.friendsTab}>
            {friends.length === 0 ? (
              <EmptyState
                compact
                title={copy.profile.empty.friends}
                actionLabel={copy.common.exploreMore}
                onAction={openExplore}
                textActionLabel={copy.profile.hostEventCta}
                onTextAction={openCreateEvent}
                style={styles.emptyState}
              />
            ) : (
              <View style={styles.friendsList}>
                {friends.map((friend) => (
                  <ProfileFriendRow
                    key={friend.id}
                    friend={friend}
                    onMorePress={() => setMenuUser(friend)}
                  />
                ))}
              </View>
            )}
          </View>
        ) : null}

        <View style={styles.bottomSpacer} />
        </ContentColumn>
      </ScrollView>

      <ProfileSettingsModal
        isLoggingOut={isSigningOut}
        items={settingsItems}
        visible={settingsVisible}
        onClose={() => setSettingsVisible(false)}
        onLogout={async () => {
          setSettingsVisible(false);
          await signOut();
          resetNavigationToAuth();
        }}
      />

      <FollowingUserMenuSheet
        user={menuUser}
        visible={menuUser != null}
        onBlock={() => {
          if (!storeUser?.id || !menuUser) {
            return;
          }

          blockUser(storeUser.id, menuUser.id);
          setMenuUser(null);
        }}
        onClose={() => setMenuUser(null)}
        onUnfollow={() => {
          if (!storeUser?.id || !menuUser) {
            return;
          }

          unfollow(storeUser.id, menuUser.id);
          setMenuUser(null);
        }}
      />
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
  column: {
    paddingHorizontal: premiumLayout.screenPadding,
  },
  scrollView: {
    flex: 1,
  },
  heroWithoutBio: {
    marginBottom: premiumLayout.profileInfoToTabs,
  },
  ticketsTab: {
    marginTop: premiumLayout.profileTabsToChips,
  },
  ticketsPager: {
    width: '100%',
  },
  friendsTab: {
    marginTop: premiumLayout.profileTabsToChips,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: premiumLayout.profileHeaderToCards,
  },
  sectionTitle: {
    ...premiumTypography.cardTitle,
    fontSize: 18,
  },
  sectionAction: {
    ...premiumTypography.body,
    fontSize: 14,
    color: premiumColors.accent,
  },
  cardList: {
    gap: premiumLayout.ticketCardGap,
  },
  friendsList: {
    gap: 4,
  },
  emptyState: {
    marginTop: premiumLayout.rowGap,
  },
  bottomSpacer: {
    height: premiumLayout.sectionGap,
  },
  errorTitle: {
    ...premiumTypography.cardTitle,
    marginBottom: premiumLayout.rowGap,
  },
  errorBody: {
    ...premiumTypography.body,
  },
});
