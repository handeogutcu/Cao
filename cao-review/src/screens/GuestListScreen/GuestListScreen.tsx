import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

import {
  EmptyState,
  GuestListItem,
  GuestListTabs,
  LoadingState,
  ModerationActions,
  PrimaryButton,
  ScreenContainer,
  ScreenHeader,
  SecondaryButton,
  TextButton,
} from '@/components';
import { copy, formatCopy } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import { theme } from '@/constants/theme';
import { getEventById } from '@/data/mockEvents';
import { mockTickets } from '@/data/mockTickets';
import { useGuestList } from '@/hooks/useGuestList';
import { GuestRsvpStatus } from '@/types/enums';
import type { MockGuestRsvp } from '@/types/models';
import type { GuestListScreenProps } from '@/types/navigation';

const TABS: GuestRsvpStatus[] = [
  GuestRsvpStatus.Pending,
  GuestRsvpStatus.Approved,
  GuestRsvpStatus.Rejected,
  GuestRsvpStatus.CheckedIn,
];

const TAB_LABELS: Record<GuestRsvpStatus, string> = {
  [GuestRsvpStatus.Pending]: copy.profile.guestList.tabs.pending,
  [GuestRsvpStatus.Approved]: copy.profile.guestList.tabs.approved,
  [GuestRsvpStatus.Rejected]: copy.profile.guestList.tabs.rejected,
  [GuestRsvpStatus.CheckedIn]: copy.profile.guestList.tabs.checkedIn,
};

export function GuestListScreen({ route, navigation }: GuestListScreenProps) {
  const { eventId } = route.params;
  const event = getEventById(eventId);
  const {
    guests,
    activeTab,
    setActiveTab,
    tabCounts,
    isLoading,
    error,
    isActionLoading,
    approve,
    reject,
    checkIn,
    restore,
    report,
    blacklist,
  } = useGuestList(eventId);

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

  const handleApprove = (rsvp: MockGuestRsvp) => {
    confirmAction(
      copy.profile.guestList.actions.approveTitle,
      formatCopy(copy.profile.guestList.actions.approveMessage, { name: rsvp.guest.displayName }),
      copy.common.approve,
      () => {
        void approve(rsvp.id).then((result) => {
          if (result.success) {
            showSuccess(copy.profile.guestList.actions.approveSuccess);
          }
        });
      },
    );
  };

  const handleReject = (rsvp: MockGuestRsvp) => {
    confirmAction(
      copy.profile.guestList.actions.rejectTitle,
      formatCopy(copy.profile.guestList.actions.rejectMessage, { name: rsvp.guest.displayName }),
      copy.common.reject,
      () => {
        void reject(rsvp.id).then((result) => {
          if (result.success) {
            showSuccess(copy.profile.guestList.actions.rejectSuccess);
          }
        });
      },
    );
  };

  const handleCheckIn = (rsvp: MockGuestRsvp) => {
    confirmAction(
      copy.profile.guestList.actions.checkInTitle,
      copy.profile.guestList.actions.checkInMessage,
      copy.profile.guestList.actions.markCheckedIn,
      () => {
        void checkIn(rsvp.id).then((result) => {
          if (result.success) {
            showSuccess(copy.profile.guestList.actions.checkInSuccess);
          }
        });
      },
    );
  };

  const handleRemove = () => {
    showPlaceholder(
      copy.profile.guestList.actions.removeTitle,
      copy.profile.guestList.actions.removeMessage,
    );
  };

  const handleRestore = (rsvp: MockGuestRsvp) => {
    confirmAction(
      copy.profile.guestList.actions.restoreTitle,
      formatCopy(copy.profile.guestList.actions.restoreMessage, { name: rsvp.guest.displayName }),
      copy.profile.guestList.actions.restore,
      () => {
        void restore(rsvp.id).then((result) => {
          if (result.success) {
            showSuccess(copy.profile.guestList.actions.restoreSuccess);
          }
        });
      },
    );
  };

  const handleViewTicket = (rsvp: MockGuestRsvp) => {
    const ticket = mockTickets.find(
      (entry) => entry.guestId === rsvp.guest.id && entry.eventId === eventId,
    );

    if (!ticket) {
      showPlaceholder(
        copy.profile.guestList.actions.viewTicketTitle,
        copy.profile.guestList.actions.viewTicketMessage,
      );
      return;
    }

    navigation.getParent()?.navigate(ROUTES.TicketsTab, {
      screen: ROUTES.TicketDetail,
      params: { ticketId: ticket.id },
    });
  };

  const handleGuestProfile = (rsvp: MockGuestRsvp) => {
    Alert.alert(rsvp.guest.displayName, copy.navigation.guestProfilePlaceholder);
  };

  const handleReport = (rsvp: MockGuestRsvp) => {
    Alert.alert(
      copy.profile.guestList.actions.reportTitle,
      copy.profile.guestList.actions.reportMessage,
      [
        { text: copy.common.back, style: 'cancel' },
        {
          text: copy.profile.guestList.actions.report,
          onPress: () => {
            void report(rsvp.guest.id, 'mock-report').then((result) => {
              if (result.success) {
                showSuccess(copy.profile.guestList.actions.reportSuccess);
              }
            });
          },
        },
      ],
    );
  };

  const handleBlacklist = (rsvp: MockGuestRsvp) => {
    Alert.alert(
      copy.profile.guestList.actions.blacklistTitle,
      copy.profile.guestList.actions.blacklistMessage,
      [
        { text: copy.common.back, style: 'cancel' },
        {
          text: copy.profile.guestList.actions.blacklist,
          style: 'destructive',
          onPress: () => {
            void blacklist(rsvp.guest.id, 'mock-blacklist').then((result) => {
              if (result.success) {
                showSuccess(copy.profile.guestList.actions.blacklistSuccess);
              }
            });
          },
        },
      ],
    );
  };

  const renderActions = (rsvp: MockGuestRsvp) => {
    switch (activeTab) {
      case GuestRsvpStatus.Pending:
        return (
          <ModerationActions
            onApprove={() => handleApprove(rsvp)}
            onReject={() => handleReject(rsvp)}
            approveLoading={isActionLoading}
            rejectLoading={isActionLoading}
          />
        );
      case GuestRsvpStatus.Approved:
        return (
          <View style={styles.actions}>
            <PrimaryButton
              label={copy.profile.guestList.actions.markCheckedIn}
              loading={isActionLoading}
              onPress={() => handleCheckIn(rsvp)}
            />
            <SecondaryButton
              label={copy.profile.guestList.actions.removeGuest}
              onPress={handleRemove}
            />
          </View>
        );
      case GuestRsvpStatus.Rejected:
        return (
          <SecondaryButton
            label={copy.profile.guestList.actions.restore}
            loading={isActionLoading}
            onPress={() => handleRestore(rsvp)}
          />
        );
      case GuestRsvpStatus.CheckedIn:
        return (
          <SecondaryButton
            label={copy.profile.guestList.actions.viewTicket}
            onPress={() => handleViewTicket(rsvp)}
          />
        );
      default:
        return null;
    }
  };

  if (isLoading) {
    return (
      <ScreenContainer>
        <ScreenHeader title={copy.profile.guestList.title} onBack={() => navigation.goBack()} />
        <LoadingState message={copy.common.loading} />
      </ScreenContainer>
    );
  }

  if (error) {
    return (
      <ScreenContainer scrollable>
        <ScreenHeader title={copy.profile.guestList.title} onBack={() => navigation.goBack()} />
        <EmptyState title={copy.profile.guestList.title} description={error} />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer scrollable>
      <ScreenHeader title={copy.profile.guestList.title} onBack={() => navigation.goBack()} />
      {event ? <Text style={styles.eventTitle}>{event.title}</Text> : null}

      <GuestListTabs
        tabs={TABS.map((tab) => ({
          key: tab,
          label: TAB_LABELS[tab],
          count: tabCounts[tab],
        }))}
        activeTab={activeTab}
        onTabChange={(tab) => {
          if (tab !== 'all') {
            setActiveTab(tab);
          }
        }}
        style={styles.tabs}
      />

      {guests.length === 0 ? (
        <EmptyState
          compact
          title={copy.emptyStates.noPendingGuests.title}
          description={copy.emptyStates.noPendingGuests.description}
        />
      ) : (
        guests.map((rsvp) => (
          <View key={rsvp.id} style={styles.card}>
            <GuestListItem rsvp={rsvp} onPress={() => handleGuestProfile(rsvp)} />
            {renderActions(rsvp)}
            <View style={styles.moderationRow}>
              <TextButton
                label={copy.profile.guestList.actions.report}
                onPress={() => handleReport(rsvp)}
              />
              <TextButton
                label={copy.profile.guestList.actions.blacklist}
                onPress={() => handleBlacklist(rsvp)}
              />
            </View>
          </View>
        ))
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  eventTitle: {
    ...theme.textStyles.body,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs,
    marginBottom: theme.spacing.md,
  },
  tabs: {
    marginBottom: theme.spacing.md,
  },
  card: {
    marginBottom: theme.layout.cardStackGap,
    paddingBottom: theme.spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.border,
  },
  actions: {
    gap: theme.spacing.sm,
    marginTop: theme.spacing.sm,
  },
  moderationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: theme.spacing.sm,
  },
});
