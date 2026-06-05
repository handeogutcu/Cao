import { useMemo } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { isPast, parseISO } from 'date-fns';

import {
  CapacityProgressBar,
  CurrentPlanBanner,
  EmptyState,
  HostEventStatusCard,
  HostToolsRow,
  LoadingState,
  ProfileSection,
  RevenuePlaceholderCard,
  ScreenContainer,
  ScreenHeader,
  SubscriptionPlanBanner,
} from '@/components';
import { copy } from '@/constants/copy';
import { monthlyUnlimited, yearlyUnlimited } from '@/data/mockPlans';
import { ROUTES } from '@/constants/routes';
import { theme } from '@/constants/theme';
import { useHostDashboard } from '@/hooks/useHostDashboard';
import { EventStatus, HostPlanId, SubscriptionStatus } from '@/types/enums';
import type { HostDashboardScreenProps } from '@/types/navigation';

function getPlanLabel(planId: HostPlanId | null | undefined, status: SubscriptionStatus): string {
  if (status === SubscriptionStatus.None || !planId) {
    return copy.profile.plan.noPlan;
  }

  if (planId === HostPlanId.MonthlyUnlimited) {
    return monthlyUnlimited.name;
  }

  if (planId === HostPlanId.YearlyUnlimited) {
    return yearlyUnlimited.name;
  }

  return copy.profile.plan.none;
}

export function HostDashboardScreen({ navigation }: HostDashboardScreenProps) {
  const {
    hostedEvents,
    pendingApprovals,
    stats,
    subscription,
    isLoading,
    error,
  } = useHostDashboard();

  const categorized = useMemo(() => {
    const active = hostedEvents.filter(
      (event) =>
        event.status === EventStatus.Live ||
        (event.status === EventStatus.Published && !isPast(parseISO(event.date))),
    );
    const drafts = hostedEvents.filter((event) => event.status === EventStatus.Draft);
    const completed = hostedEvents.filter(
      (event) =>
        event.status === EventStatus.Ended ||
        event.status === EventStatus.Cancelled ||
        (isPast(parseISO(event.date)) && event.status !== EventStatus.Draft),
    );

    return { active, drafts, completed };
  }, [hostedEvents]);

  const primaryEvent = categorized.active[0] ?? hostedEvents[0] ?? null;
  const approvedGuestCount = stats?.totalGuests ?? 0;
  const planLabel = subscription
    ? getPlanLabel(subscription.planId, subscription.status)
    : copy.profile.plan.noPlan;

  const requirePrimaryEvent = (action: () => void) => {
    if (!primaryEvent) {
      Alert.alert(copy.profile.host.title, copy.navigation.noHostedEvent);
      return;
    }

    action();
  };

  const openGuestList = (eventId?: string) => {
    const targetEventId = eventId ?? primaryEvent?.id;
    if (!targetEventId) {
      Alert.alert(copy.profile.host.title, copy.navigation.noHostedEvent);
      return;
    }

    navigation.navigate(ROUTES.GuestList, { eventId: targetEventId });
  };

  const openScanner = () => {
    requirePrimaryEvent(() => {
      navigation.navigate(ROUTES.TicketScannerPlaceholder, { eventId: primaryEvent!.id });
    });
  };

  const openCreateEvent = () => {
    navigation.getParent()?.navigate(ROUTES.CreateTab, { screen: ROUTES.CreateEvent });
  };

  const openEditEvent = (eventId: string) => {
    navigation.getParent()?.navigate(ROUTES.CreateTab, {
      screen: ROUTES.EditEvent,
      params: { eventId },
    });
  };

  const openEventDetail = (eventId: string) => {
    navigation.getParent()?.navigate(ROUTES.HomeTab, {
      screen: ROUTES.EventDetail,
      params: { eventId },
    });
  };

  if (isLoading) {
    return (
      <ScreenContainer>
        <ScreenHeader title={copy.profile.host.title} onBack={() => navigation.goBack()} />
        <LoadingState message={copy.polish.loadingDashboard} />
      </ScreenContainer>
    );
  }

  if (error) {
    return (
      <ScreenContainer scrollable>
        <ScreenHeader title={copy.profile.host.title} onBack={() => navigation.goBack()} />
        <EmptyState title={copy.profile.host.title} description={error} />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer scrollable>
      <ScreenHeader title={copy.profile.host.title} onBack={() => navigation.goBack()} />

      <View style={styles.planCard}>
        <Text style={styles.planLabel}>{copy.profile.host.planLabel}</Text>
        <Text style={styles.planName}>{planLabel}</Text>
      </View>

      {subscription && subscription.status !== SubscriptionStatus.None ? (
        <CurrentPlanBanner
          subscription={subscription}
          planName={planLabel}
          style={styles.block}
        />
      ) : null}

      <ProfileSection title={copy.profile.host.overview}>
        <View style={styles.statsRow}>
          <View style={styles.statTile}>
            <Text style={styles.statValue}>{stats?.totalEvents ?? hostedEvents.length}</Text>
            <Text style={styles.statLabel}>{copy.profile.stats.eventsHosted}</Text>
          </View>
          <View style={styles.statTile}>
            <Text style={styles.statValue}>{pendingApprovals.length}</Text>
            <Text style={styles.statLabel}>{copy.profile.host.pendingApprovals}</Text>
          </View>
          <View style={styles.statTile}>
            <Text style={styles.statValue}>{approvedGuestCount}</Text>
            <Text style={styles.statLabel}>{copy.profile.host.approvedGuests}</Text>
          </View>
        </View>
      </ProfileSection>

      {primaryEvent ? (
        <ProfileSection title={copy.profile.capacity.label}>
          <Text style={styles.eventTitle}>{primaryEvent.title}</Text>
          <CapacityProgressBar
            capacity={primaryEvent.capacity}
            goingCount={primaryEvent.goingCount}
          />
        </ProfileSection>
      ) : null}

      <RevenuePlaceholderCard
        style={styles.block}
        onPress={() => {
          Alert.alert(copy.profile.revenue.label, copy.navigation.revenuePlaceholder);
        }}
      />

      <ProfileSection title={copy.profile.host.active}>
        {categorized.active.length === 0 ? (
          <EmptyState
            compact
            title={copy.emptyStates.noActiveEvents.title}
            description={copy.emptyStates.noActiveEvents.description}
            actionLabel={copy.emptyStates.noActiveEvents.action}
            onAction={openCreateEvent}
          />
        ) : (
          categorized.active.map((event) => (
            <HostEventStatusCard
              key={event.id}
              event={event}
              style={styles.eventCard}
              onPress={() => openEditEvent(event.id)}
            />
          ))
        )}
      </ProfileSection>

      <ProfileSection title={copy.profile.host.drafts}>
        {categorized.drafts.length === 0 ? (
          <EmptyState
            compact
            title={copy.emptyStates.noDraftEvents.title}
            description={copy.emptyStates.noDraftEvents.description}
          />
        ) : (
          categorized.drafts.map((event) => (
            <HostEventStatusCard
              key={event.id}
              event={event}
              style={styles.eventCard}
              onPress={() => openEditEvent(event.id)}
            />
          ))
        )}
      </ProfileSection>

      <ProfileSection title={copy.profile.host.completed}>
        {categorized.completed.length === 0 ? (
          <EmptyState
            compact
            title={copy.emptyStates.noCompletedEvents.title}
            description={copy.emptyStates.noCompletedEvents.description}
          />
        ) : (
          categorized.completed.map((event) => (
            <HostEventStatusCard
              key={event.id}
              event={event}
              style={styles.eventCard}
              onPress={() => openEventDetail(event.id)}
            />
          ))
        )}
      </ProfileSection>

      <ProfileSection title={copy.profile.host.pendingApprovals}>
        {pendingApprovals.length === 0 ? (
          <EmptyState
            compact
            title={copy.emptyStates.noPendingGuests.title}
            description={copy.emptyStates.noPendingGuests.description}
          />
        ) : (
          pendingApprovals.slice(0, 5).map((rsvp) => (
            <Pressable
              key={rsvp.id}
              accessibilityRole="button"
              onPress={() => openGuestList(rsvp.eventId)}
              style={({ pressed }) => [styles.pendingRow, pressed && styles.pressed]}
            >
              <Text style={styles.pendingName}>{rsvp.guest.displayName}</Text>
              <Text style={styles.pendingMeta}>{copy.profile.guestList.tabs.pending}</Text>
            </Pressable>
          ))
        )}
      </ProfileSection>

      <ProfileSection title={copy.profile.host.tools}>
        <HostToolsRow
          tools={[
            { id: 'scan', label: copy.profile.host.scanTickets, icon: '▣' },
            { id: 'guests', label: copy.profile.host.guestList, icon: '☰' },
            { id: 'create', label: copy.profile.host.createEvent, icon: '＋' },
          ]}
          onToolPress={(toolId) => {
            if (toolId === 'scan') {
              openScanner();
              return;
            }

            if (toolId === 'guests') {
              requirePrimaryEvent(openGuestList);
              return;
            }

            openCreateEvent();
          }}
        />
      </ProfileSection>

      <SubscriptionPlanBanner
        title={copy.profile.host.upgradePlan}
        subtitle={copy.profile.subscriptionScreen.subtitle}
        onAction={() => navigation.navigate(ROUTES.Subscription)}
        style={styles.block}
      />

      <Pressable
        accessibilityRole="button"
        onPress={() => navigation.navigate(ROUTES.Billing)}
        style={({ pressed }) => [styles.billingLink, pressed && styles.pressed]}
      >
        <Text style={styles.billingLinkLabel}>{copy.profile.shortcuts.billing}</Text>
        <Text style={styles.billingLinkChevron}>›</Text>
      </Pressable>

      <View style={styles.bottomSpacer} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  planCard: {
    gap: theme.spacing.xs,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.borderRadius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.borderAccent,
  },
  planLabel: {
    ...theme.textStyles.label,
  },
  planName: {
    ...theme.textStyles.sectionHeader,
    color: theme.colors.accentSoft,
  },
  block: {
    marginBottom: theme.layout.sectionGap,
  },
  statsRow: {
    flexDirection: 'row',
    gap: theme.spacing.lg,
  },
  statTile: {
    flex: 1,
    alignItems: 'center',
    gap: theme.spacing.sm,
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.borderRadius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
  },
  statValue: {
    ...theme.textStyles.titleL,
    color: theme.colors.accentSoft,
  },
  statLabel: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
    textAlign: 'center',
  },
  eventTitle: {
    ...theme.textStyles.bodyStrong,
    marginBottom: theme.spacing.sm,
  },
  eventCard: {
    marginBottom: theme.layout.cardStackGap,
  },
  pendingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: theme.layout.minTouchTarget,
    paddingVertical: theme.spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.border,
  },
  pendingName: {
    ...theme.textStyles.bodyStrong,
  },
  pendingMeta: {
    ...theme.textStyles.caption,
    color: theme.colors.pending,
    textTransform: 'capitalize',
  },
  billingLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: theme.layout.minTouchTarget,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.borderRadius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
    marginBottom: theme.spacing.lg,
  },
  billingLinkLabel: {
    ...theme.textStyles.bodyStrong,
  },
  billingLinkChevron: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
    fontSize: theme.typography.sizes.xl,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
  bottomSpacer: {
    height: theme.layout.bottomSpacer,
  },
});
