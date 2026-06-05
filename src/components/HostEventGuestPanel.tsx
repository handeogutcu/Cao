import { useMemo, useState } from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';
import type { GuestRsvpsByStatus } from '@/hooks/useHostDashboard';
import { GuestRsvpStatus } from '@/types/enums';
import type { MockGuestRsvp } from '@/types/models';

import { EmptyState } from './EmptyState';
import { HostGuestRowActions } from './HostGuestRowActions';
import { HostGuestRowCard } from './HostGuestRowCard';
import { PendingApprovalCard } from './PendingApprovalCard';
import { SegmentedControl } from './SegmentedControl';

const ACTIVE_TAB_OPTIONS = [
  { id: GuestRsvpStatus.Pending, label: copy.profile.guestList.tabs.pending },
  { id: GuestRsvpStatus.Approved, label: copy.profile.guestList.tabs.approved },
  { id: GuestRsvpStatus.Rejected, label: copy.profile.guestList.tabs.rejected },
] as const;

type ActiveGuestTab = (typeof ACTIVE_TAB_OPTIONS)[number]['id'];

export type HostGuestActionHandlers = {
  onGuestProfile: (rsvp: MockGuestRsvp) => void;
  onApprove: (rsvp: MockGuestRsvp) => void;
  onReject: (rsvp: MockGuestRsvp) => void;
  onCheckIn: (rsvp: MockGuestRsvp) => void;
  onRemove: () => void;
  onRestore: (rsvp: MockGuestRsvp) => void;
  onBlacklist: (rsvp: MockGuestRsvp) => void;
};

type HostEventGuestPanelProps = {
  eventId: string;
  eventTitle: string;
  eventDate: string;
  variant: 'active' | 'completed';
  guestRsvpsByStatus: GuestRsvpsByStatus;
  actionLoadingId: string | null;
  handlers: HostGuestActionHandlers;
  presentation?: 'inline' | 'sheet';
  style?: ViewStyle;
};

function filterByEvent(guests: MockGuestRsvp[], eventId: string) {
  return guests.filter((guest) => guest.eventId === eventId);
}

function tabToActionStatus(tab: ActiveGuestTab): 'approved' | 'rejected' {
  return tab === GuestRsvpStatus.Approved ? 'approved' : 'rejected';
}

export function HostEventGuestPanel({
  eventId,
  eventTitle,
  eventDate,
  variant,
  guestRsvpsByStatus,
  actionLoadingId,
  handlers,
  presentation = 'sheet',
  style,
}: HostEventGuestPanelProps) {
  const [activeTab, setActiveTab] = useState<ActiveGuestTab>(GuestRsvpStatus.Pending);
  const panelStyle = presentation === 'sheet' ? styles.panelSheet : styles.panelInline;

  const eventGuests = useMemo(
    () => ({
      pending: filterByEvent(guestRsvpsByStatus[GuestRsvpStatus.Pending], eventId),
      approved: filterByEvent(guestRsvpsByStatus[GuestRsvpStatus.Approved], eventId),
      rejected: filterByEvent(guestRsvpsByStatus[GuestRsvpStatus.Rejected], eventId),
      completed: [
        ...filterByEvent(guestRsvpsByStatus[GuestRsvpStatus.Approved], eventId),
        ...filterByEvent(guestRsvpsByStatus[GuestRsvpStatus.CheckedIn], eventId),
      ],
    }),
    [eventId, guestRsvpsByStatus],
  );

  const renderActiveGuest = (rsvp: MockGuestRsvp, tab: ActiveGuestTab) => {
    if (tab === GuestRsvpStatus.Pending) {
      return (
        <PendingApprovalCard
          key={rsvp.id}
          actionLoading={actionLoadingId === rsvp.id}
          eventDate={eventDate}
          eventTitle={eventTitle}
          rsvp={rsvp}
          onApprove={() => handlers.onApprove(rsvp)}
          onPress={() => handlers.onGuestProfile(rsvp)}
          onReject={() => handlers.onReject(rsvp)}
        />
      );
    }

    return (
      <HostGuestRowCard
        key={rsvp.id}
        eventDate={eventDate}
        eventTitle={eventTitle}
        rsvp={rsvp}
        onPress={() => handlers.onGuestProfile(rsvp)}
      >
        <HostGuestRowActions
          guestName={rsvp.guest.displayName}
          loading={actionLoadingId === rsvp.id}
          status={tabToActionStatus(tab)}
          onBlacklist={() => handlers.onBlacklist(rsvp)}
          onCheckIn={() => handlers.onCheckIn(rsvp)}
          onRemove={handlers.onRemove}
          onRestore={() => handlers.onRestore(rsvp)}
        />
      </HostGuestRowCard>
    );
  };

  const renderCompletedGuest = (rsvp: MockGuestRsvp) => (
    <HostGuestRowCard
      key={rsvp.id}
      eventDate={eventDate}
      eventTitle={eventTitle}
      rsvp={rsvp}
      onPress={() => handlers.onGuestProfile(rsvp)}
    >
      <HostGuestRowActions
        guestName={rsvp.guest.displayName}
        status="menuOnly"
        onBlacklist={() => handlers.onBlacklist(rsvp)}
      />
    </HostGuestRowCard>
  );

  if (variant === 'completed') {
    return (
      <View style={[panelStyle, style]}>
        <Text style={styles.panelTitle}>{copy.dashboard.guestsSection}</Text>
        {eventGuests.completed.length === 0 ? (
          <EmptyState compact description={copy.profile.guestList.empty} title={copy.profile.guestList.empty} />
        ) : (
          <View style={styles.list}>{eventGuests.completed.map(renderCompletedGuest)}</View>
        )}
      </View>
    );
  }

  const activeList =
    activeTab === GuestRsvpStatus.Pending
      ? eventGuests.pending
      : activeTab === GuestRsvpStatus.Approved
        ? eventGuests.approved
        : eventGuests.rejected;

  return (
    <View style={[panelStyle, style]}>
      <SegmentedControl
        options={ACTIVE_TAB_OPTIONS}
        value={activeTab}
        variant="compact"
        onChange={setActiveTab}
      />
      {activeList.length === 0 ? (
        <EmptyState
          compact
          description={
            activeTab === GuestRsvpStatus.Pending
              ? copy.emptyStates.noPendingGuests.description
              : copy.profile.guestList.empty
          }
          title={
            activeTab === GuestRsvpStatus.Pending
              ? copy.emptyStates.noPendingGuests.title
              : copy.profile.guestList.empty
          }
        />
      ) : (
        <View style={styles.list}>{activeList.map((rsvp) => renderActiveGuest(rsvp, activeTab))}</View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  panelSheet: {
    gap: theme.spacing.md,
  },
  panelInline: {
    gap: theme.spacing.md,
    padding: theme.spacing.md,
    backgroundColor: theme.colors.surfaceElevated,
    borderBottomLeftRadius: theme.borderRadius.lg,
    borderBottomRightRadius: theme.borderRadius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderTopWidth: 0,
    borderColor: theme.colors.border,
  },
  panelTitle: {
    ...theme.textStyles.label,
    color: theme.colors.textSecondary,
  },
  list: {
    gap: theme.layout.cardStackGap,
  },
});
