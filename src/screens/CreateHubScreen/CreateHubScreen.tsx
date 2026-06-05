import { useCallback, useMemo, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { isPast, parseISO } from 'date-fns';

import {
  ContentColumn,
  EmptyState,
  EventPickerSheet,
  GradientPrimaryButton,
  HostDashboardHeader,
  HostEventFeedCard,
  HostGuestActionHandlers,
  HostGuestSheet,
  PendingApprovalCard,
  ProfileSection,
  ScreenContainer,
} from '@/components';
import { copy, formatCopy } from '@/constants/copy';
import { brandPalette } from '@/constants/brandGradients';
import { premiumColors, premiumLayout } from '@/constants/premiumTheme';
import { headerContentInset } from '@/constants/screenLayout';
import { ROUTES } from '@/constants/routes';
import { layout, theme } from '@/constants/theme';
import { getEventById } from '@/data/mockEvents';
import { useHostDashboard } from '@/hooks/useHostDashboard';
import {
  approveGuest,
  checkInGuest,
  rejectGuest,
  restoreGuest,
} from '@/services/eventService';
import { blacklistUser } from '@/services/reportService';
import { useAuthStore } from '@/store/authStore';
import { EventStatus, GuestRsvpStatus } from '@/types/enums';
import type { MockEvent, MockGuestRsvp } from '@/types/models';
import type { CreateHubScreenProps } from '@/types/navigation';
import type { ServiceResult } from '@/types/service';

export function CreateHubScreen({ navigation }: CreateHubScreenProps) {
  const hostId = useAuthStore((state) => state.user?.id ?? 'user-current');
  const {
    hostedEvents,
    guestRsvpsByStatus,
    stats,
    error,
    refresh,
  } = useHostDashboard();
  const [eventPickerVisible, setEventPickerVisible] = useState(false);
  const [scanCandidates, setScanCandidates] = useState<MockEvent[]>([]);
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);
  const [guestSheet, setGuestSheet] = useState<{
    event: MockEvent;
    variant: 'active' | 'completed';
  } | null>(null);

  const pendingGuests = guestRsvpsByStatus[GuestRsvpStatus.Pending];
  const guestCount = useMemo(
    () =>
      guestRsvpsByStatus[GuestRsvpStatus.Approved].length +
      guestRsvpsByStatus[GuestRsvpStatus.CheckedIn].length,
    [guestRsvpsByStatus],
  );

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

  const openCreateEvent = () => {
    navigation.navigate(ROUTES.CreateEvent);
  };

  const openEventDetail = (eventId: string) => {
    navigation.getParent()?.navigate(ROUTES.HomeTab, {
      screen: ROUTES.EventDetail,
      params: { eventId },
    });
  };

  const openEditEvent = (eventId: string) => {
    navigation.navigate(ROUTES.EditEvent, { eventId });
  };

  const openScanner = (eventId: string) => {
    navigation.navigate(ROUTES.TicketScannerPlaceholder, { eventId });
  };

  const openGuestSheet = (event: MockEvent, variant: 'active' | 'completed') => {
    setGuestSheet({ event, variant });
  };

  const closeGuestSheet = () => {
    setGuestSheet(null);
  };

  const openHostGuests = () => {
    navigation.navigate(ROUTES.HostGuests);
  };

  useFocusEffect(
    useCallback(() => {
      void refresh();
    }, [refresh]),
  );

  const openScannerForEvents = (events: MockEvent[]) => {
    if (events.length === 0) {
      Alert.alert(copy.profile.host.title, copy.create.hub.noHostedEvent);
      return;
    }

    if (events.length === 1) {
      openScanner(events[0]!.id);
      return;
    }

    setScanCandidates(events);
    setEventPickerVisible(true);
  };

  const handleHeaderScanPress = () => {
    openScannerForEvents(categorized.active.length > 0 ? categorized.active : hostedEvents);
  };

  const showSuccess = (message: string) => {
    Alert.alert(copy.brand.name, message);
  };

  const showPlaceholder = (title: string, message: string) => {
    Alert.alert(title, message);
  };

  const confirmAction = (
    title: string,
    message: string,
    confirmLabel: string,
    onConfirm: () => void,
  ) => {
    Alert.alert(title, message, [
      { text: copy.common.back, style: 'cancel' },
      { text: confirmLabel, onPress: onConfirm },
    ]);
  };

  const runGuestAction = async <T,>(
    rsvpId: string,
    action: () => Promise<ServiceResult<T>>,
  ): Promise<boolean> => {
    setActionLoadingId(rsvpId);
    const result = await action();
    setActionLoadingId(null);

    if (result.error) {
      Alert.alert(copy.brand.name, result.error.message);
      return false;
    }

    await refresh();
    return true;
  };

  const guestHandlers: HostGuestActionHandlers = {
    onGuestProfile: (rsvp) => {
      Alert.alert(rsvp.guest.displayName, copy.navigation.guestProfilePlaceholder);
    },
    onApprove: (rsvp) => {
      confirmAction(
        copy.profile.guestList.actions.approveTitle,
        formatCopy(copy.profile.guestList.actions.approveMessage, { name: rsvp.guest.displayName }),
        copy.common.approve,
        () => {
          void runGuestAction(rsvp.id, () => approveGuest(rsvp.id)).then((success) => {
            if (success) {
              showSuccess(copy.profile.guestList.actions.approveSuccess);
            }
          });
        },
      );
    },
    onReject: (rsvp) => {
      confirmAction(
        copy.profile.guestList.actions.rejectTitle,
        formatCopy(copy.profile.guestList.actions.rejectMessage, { name: rsvp.guest.displayName }),
        copy.common.reject,
        () => {
          void runGuestAction(rsvp.id, () => rejectGuest(rsvp.id)).then((success) => {
            if (success) {
              showSuccess(copy.profile.guestList.actions.rejectSuccess);
            }
          });
        },
      );
    },
    onCheckIn: (rsvp) => {
      confirmAction(
        copy.profile.guestList.actions.checkInTitle,
        copy.profile.guestList.actions.checkInMessage,
        copy.profile.guestList.actions.markCheckedIn,
        () => {
          void runGuestAction(rsvp.id, () => checkInGuest(rsvp.id)).then((success) => {
            if (success) {
              showSuccess(copy.profile.guestList.actions.checkInSuccess);
            }
          });
        },
      );
    },
    onRemove: () => {
      showPlaceholder(
        copy.profile.guestList.actions.removeTitle,
        copy.profile.guestList.actions.removeMessage,
      );
    },
    onRestore: (rsvp) => {
      confirmAction(
        copy.profile.guestList.actions.restoreTitle,
        formatCopy(copy.profile.guestList.actions.restoreMessage, { name: rsvp.guest.displayName }),
        copy.profile.guestList.actions.restore,
        () => {
          void runGuestAction(rsvp.id, () => restoreGuest(rsvp.id)).then((success) => {
            if (success) {
              showSuccess(copy.profile.guestList.actions.restoreSuccess);
            }
          });
        },
      );
    },
    onBlacklist: (rsvp) => {
      Alert.alert(
        copy.profile.guestList.actions.blacklistTitle,
        copy.profile.guestList.actions.blacklistMessage,
        [
          { text: copy.common.back, style: 'cancel' },
          {
            text: copy.profile.guestList.actions.blacklist,
            style: 'destructive',
            onPress: () => {
              void blacklistUser(hostId, rsvp.guest.id, 'mock-blacklist').then((result) => {
                if (result.error) {
                  Alert.alert(copy.brand.name, result.error.message);
                  return;
                }

                showSuccess(copy.profile.guestList.actions.blacklistSuccess);
              });
            },
          },
        ],
      );
    },
  };

  const renderPendingApprovalCard = (rsvp: MockGuestRsvp) => {
    const event = getEventById(rsvp.eventId);

    return (
      <PendingApprovalCard
        key={rsvp.id}
        actionLoading={actionLoadingId === rsvp.id}
        eventDate={event?.date ?? rsvp.requestedAt}
        eventTitle={event?.title ?? copy.profile.guestList.title}
        rsvp={rsvp}
        onApprove={() => guestHandlers.onApprove(rsvp)}
        onPress={() => guestHandlers.onGuestProfile(rsvp)}
        onReject={() => guestHandlers.onReject(rsvp)}
      />
    );
  };

  const renderDraftEventCard = (event: MockEvent) => (
    <HostEventFeedCard
      key={event.id}
      dashboardSection="draft"
      event={event}
      onEditPress={() => openEditEvent(event.id)}
      onPress={() => openEditEvent(event.id)}
      onScanPress={() => openScanner(event.id)}
    />
  );

  const renderActiveEventCard = (event: MockEvent) => (
    <HostEventFeedCard
      key={event.id}
      dashboardSection="active"
      event={event}
      onEditPress={() => openEditEvent(event.id)}
      onGuestsPress={() => openGuestSheet(event, 'active')}
      onPress={() => openEventDetail(event.id)}
      onScanPress={() => openScanner(event.id)}
    />
  );

  const renderCompletedEventCard = (event: MockEvent) => (
    <HostEventFeedCard
      key={event.id}
      dashboardSection="completed"
      event={event}
      onGuestsPress={() => openGuestSheet(event, 'completed')}
      onPress={() => openEventDetail(event.id)}
    />
  );

  if (error) {
    return (
      <ScreenContainer padded={false} style={styles.screen}>
        <HostDashboardHeader onScanPress={handleHeaderScanPress} />
        <View style={styles.errorBody}>
          <EmptyState compact title={copy.profile.host.title} description={error} />
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer padded={false} style={styles.screen}>
      <ContentColumn>
        <HostDashboardHeader onScanPress={handleHeaderScanPress} />
      </ContentColumn>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <ContentColumn style={styles.column}>
        <View style={styles.statsRow}>
          <View style={styles.statTile}>
            <Text style={styles.statValue}>{stats?.totalEvents ?? hostedEvents.length}</Text>
            <Text style={styles.statLabel}>{copy.profile.stats.eventsHosted}</Text>
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={openHostGuests}
            style={({ pressed }) => [styles.statTile, pressed && styles.statTilePressed]}
          >
            <Text style={styles.statValue}>{guestCount}</Text>
            <Text style={styles.statLabel}>{copy.profile.stats.guests}</Text>
          </Pressable>
        </View>

        <GradientPrimaryButton
          label={copy.create.hub.createEvent}
          onPress={openCreateEvent}
        />

        <View style={styles.sectionsStack}>
          {pendingGuests.length > 0 ? (
            <ProfileSection compact title={copy.dashboard.pendingSection}>
              <View style={styles.guestList}>{pendingGuests.map(renderPendingApprovalCard)}</View>
            </ProfileSection>
          ) : null}

          <ProfileSection compact title={copy.profile.host.active}>
            {categorized.active.length === 0 ? (
              <EmptyState
                compact
                actionLabel={copy.emptyStates.noActiveEvents.action}
                description={copy.emptyStates.noActiveEvents.description}
                title={copy.emptyStates.noActiveEvents.title}
                onAction={openCreateEvent}
              />
            ) : (
              <View style={styles.eventList}>{categorized.active.map(renderActiveEventCard)}</View>
            )}
          </ProfileSection>

          {categorized.drafts.length > 0 ? (
            <ProfileSection compact title={copy.profile.host.drafts}>
              <View style={styles.eventList}>{categorized.drafts.map(renderDraftEventCard)}</View>
            </ProfileSection>
          ) : null}

          <ProfileSection compact title={copy.profile.host.completed}>
            {categorized.completed.length === 0 ? (
              <EmptyState
                compact
                description={copy.profile.host.noCompleted}
                title={copy.profile.host.noCompleted}
              />
            ) : (
              <View style={styles.eventList}>{categorized.completed.map(renderCompletedEventCard)}</View>
            )}
          </ProfileSection>
        </View>

        <View style={styles.bottomSpacer} />
        </ContentColumn>
      </ScrollView>

      <EventPickerSheet
        events={scanCandidates}
        title={copy.dashboard.selectEventForScan}
        visible={eventPickerVisible}
        onClose={() => setEventPickerVisible(false)}
        onSelect={(event) => openScanner(event.id)}
      />

      <HostGuestSheet
        actionLoadingId={actionLoadingId}
        event={guestSheet?.event ?? null}
        guestRsvpsByStatus={guestRsvpsByStatus}
        handlers={guestHandlers}
        variant={guestSheet?.variant ?? null}
        visible={guestSheet !== null}
        onClose={closeGuestSheet}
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
    gap: premiumLayout.sectionGap,
  },
  sectionsStack: {
    gap: premiumLayout.sectionGap,
  },
  statsRow: {
    flexDirection: 'row',
    gap: theme.spacing.lg,
    marginTop: headerContentInset,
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
  statTilePressed: {
    opacity: theme.opacity.pressed,
  },
  statValue: {
    ...theme.textStyles.titleL,
    color: brandPalette.magenta,
  },
  statLabel: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
    textAlign: 'center',
  },
  errorBody: {
    paddingHorizontal: premiumLayout.screenPadding,
  },
  guestList: {
    gap: theme.layout.cardStackGap,
  },
  eventList: {
    gap: theme.layout.cardStackGap,
  },
  bottomSpacer: {
    height: premiumLayout.rowGap,
  },
});
