import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

import {
  EmptyState,
  LoadingState,
  ProfileAvatar,
  ProfileSection,
  ProfileStatsGrid,
  ReputationDisplay,
  ScreenContainer,
  SecondaryButton,
  SmallEventCard,
  TrustScoreCard,
  VerifiedMemberBadge,
} from '@/components';
import { copy } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import { theme } from '@/constants/theme';
import { useAuth } from '@/hooks/useAuth';
import { useProfile } from '@/hooks/useProfile';
import { navigate } from '@/navigation/navigationRef';
import { useAuthStore } from '@/store/authStore';
import type { ProfileScreenProps } from '@/types/navigation';
import { formatUsername } from '@/utils/username';

type ShortcutItem = {
  id: string;
  label: string;
  onPress: () => void;
};

export function ProfileScreen({ navigation }: ProfileScreenProps) {
  const { signOut, isLoading: isSigningOut } = useAuth();
  const storeUser = useAuthStore((state) => state.user);
  const {
    profile,
    stats,
    hostedEvents,
    upcomingEvents,
    pastEvents,
    savedEvents,
    isLoading,
    error,
  } = useProfile();

  const displayProfile = profile ?? storeUser;

  const openEventDetail = (eventId: string) => {
    navigation.getParent()?.navigate(ROUTES.HomeTab, {
      screen: ROUTES.EventDetail,
      params: { eventId },
    });
  };

  const exploreEvents = () => {
    navigation.getParent()?.navigate(ROUTES.HomeTab, { screen: ROUTES.HomeFeed });
  };

  const shortcuts: ShortcutItem[] = [
    {
      id: 'tickets',
      label: copy.profile.shortcuts.tickets,
      onPress: () => {
        navigation.getParent()?.navigate(ROUTES.TicketsTab, { screen: ROUTES.Tickets });
      },
    },
    {
      id: 'host',
      label: copy.profile.shortcuts.hostDashboard,
      onPress: () => navigation.navigate(ROUTES.HostDashboard),
    },
    {
      id: 'subscription',
      label: copy.profile.shortcuts.subscription,
      onPress: () => navigation.navigate(ROUTES.Subscription),
    },
    {
      id: 'billing',
      label: copy.profile.shortcuts.billing,
      onPress: () => navigation.navigate(ROUTES.Billing),
    },
    {
      id: 'my-events',
      label: copy.profile.shortcuts.myEvents,
      onPress: () => navigation.navigate(ROUTES.MyEvents),
    },
    {
      id: 'invite',
      label: copy.profile.shortcuts.inviteFriends,
      onPress: () => {
        const inviteEventId =
          hostedEvents[0]?.id ?? upcomingEvents[0]?.id ?? savedEvents[0]?.id ?? null;

        if (!inviteEventId) {
          Alert.alert(copy.invite.title, copy.invite.comingSoon);
          return;
        }

        navigation.navigate(ROUTES.Invite, { eventId: inviteEventId });
      },
    },
  ];

  const handleEditProfile = () => {
    Alert.alert(copy.profile.editProfile, copy.profile.editProfilePlaceholder);
  };

  if (isLoading && !displayProfile) {
    return (
      <ScreenContainer>
        <LoadingState message={copy.polish.loadingProfile} />
      </ScreenContainer>
    );
  }

  if (!displayProfile) {
    return (
      <ScreenContainer scrollable>
        <EmptyState
          compact
          title={copy.errors.signInRequired}
          description={error ?? undefined}
        />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer scrollable>
      <View style={styles.header}>
        <ProfileAvatar uri={displayProfile.avatarUrl} size="lg" verified={displayProfile.verified} />
        <Text style={styles.name}>{displayProfile.displayName}</Text>
        <Text style={styles.username}>{formatUsername(displayProfile)}</Text>
        <Text style={styles.city}>
          {copy.profile.cityLabel}: {displayProfile.city}
        </Text>
        {displayProfile.verified ? <VerifiedMemberBadge /> : null}
      </View>

      <ReputationDisplay
        score={displayProfile.reputationScore}
        rating={displayProfile.rating}
        reportsCount={displayProfile.reportsCount}
        style={styles.block}
      />

      <TrustScoreCard score={displayProfile.trustScore} style={styles.block} />

      <ProfileStatsGrid
        stats={[
          { label: copy.profile.stats.eventsJoined, value: stats.eventsJoined },
          { label: copy.profile.stats.eventsHosted, value: stats.eventsHosted },
          { label: copy.profile.stats.tickets, value: stats.ticketsCount },
        ]}
        style={styles.block}
      />

      <ProfileSection
        title={copy.profile.sections.upcoming}
        actionLabel={upcomingEvents.length > 0 ? copy.common.seeAll : undefined}
        onAction={
          upcomingEvents.length > 0 ? () => navigation.navigate(ROUTES.MyEvents) : undefined
        }
      >
        {upcomingEvents.length === 0 ? (
          <EmptyState
            compact
            title={copy.emptyStates.noUpcomingEvents.title}
            description={copy.emptyStates.noUpcomingEvents.description}
            actionLabel={copy.emptyStates.noUpcomingEvents.action}
            onAction={exploreEvents}
          />
        ) : (
          upcomingEvents.slice(0, 3).map((event) => (
            <SmallEventCard
              key={event.id}
              event={event}
              onPress={() => openEventDetail(event.id)}
            />
          ))
        )}
      </ProfileSection>

      <ProfileSection title={copy.profile.sections.past}>
        {pastEvents.length === 0 ? (
          <EmptyState
            compact
            title={copy.emptyStates.noPastEvents.title}
            description={copy.emptyStates.noPastEvents.description}
          />
        ) : (
          pastEvents.slice(0, 3).map((event) => (
            <SmallEventCard
              key={event.id}
              event={event}
              onPress={() => openEventDetail(event.id)}
            />
          ))
        )}
      </ProfileSection>

      <ProfileSection title={copy.profile.sections.saved}>
        {savedEvents.length === 0 ? (
          <EmptyState
            compact
            title={copy.emptyStates.noSavedEvents.title}
            description={copy.emptyStates.noSavedEvents.description}
            actionLabel={copy.emptyStates.noSavedEvents.action}
            onAction={exploreEvents}
          />
        ) : (
          savedEvents.slice(0, 3).map((event) => (
            <SmallEventCard
              key={event.id}
              event={event}
              onPress={() => openEventDetail(event.id)}
            />
          ))
        )}
      </ProfileSection>

      <ProfileSection title={copy.profile.sections.shortcuts}>
        <View style={styles.shortcuts}>
          {shortcuts.map((shortcut) => (
            <Pressable
              key={shortcut.id}
              accessibilityRole="button"
              onPress={shortcut.onPress}
              style={({ pressed }) => [styles.shortcutRow, pressed && styles.pressed]}
            >
              <Text style={styles.shortcutLabel}>{shortcut.label}</Text>
              <Text style={styles.shortcutChevron}>›</Text>
            </Pressable>
          ))}
        </View>
      </ProfileSection>

      <SecondaryButton label={copy.profile.editProfile} onPress={handleEditProfile} />
      <SecondaryButton
        label={copy.profile.logout}
        loading={isSigningOut}
        onPress={async () => {
          await signOut();
          navigate(ROUTES.Auth);
        }}
        style={styles.footerAction}
      />
      <View style={styles.bottomSpacer} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    gap: theme.spacing.lg,
    paddingVertical: theme.spacing.xl,
  },
  name: {
    ...theme.textStyles.titleL,
    textAlign: 'center',
  },
  username: {
    ...theme.textStyles.bodyStrong,
    color: theme.colors.accentSoft,
  },
  city: {
    ...theme.textStyles.body,
    color: theme.colors.textSecondary,
  },
  block: {
    marginBottom: theme.spacing.xl,
  },
  footerAction: {
    marginTop: theme.spacing.sm,
  },
  bottomSpacer: {
    height: theme.layout.bottomSpacer,
  },
  shortcuts: {
    gap: theme.spacing.md,
  },
  shortcutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: theme.spacing.lg,
    paddingHorizontal: theme.spacing.lg,
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.borderRadius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
    minHeight: theme.layout.minTouchTarget,
  },
  shortcutLabel: {
    ...theme.textStyles.bodyStrong,
  },
  shortcutChevron: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
    fontSize: theme.typography.sizes.xl,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
});
