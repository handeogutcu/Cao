import { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import {
  ContentColumn,
  EmptyState,
  LoadingState,
  PremiumTicketCard,
  ScreenContainer,
  SegmentedControl,
} from '@/components';
import { unlockTicketsAuthConfig } from '@/constants/authActions';
import { copy } from '@/constants/copy';
import { premiumColors, premiumLayout, premiumTypography } from '@/constants/premiumTheme';
import { ROUTES } from '@/constants/routes';
import { layout } from '@/constants/theme';
import { getEventById } from '@/data/mockEvents';
import { useTickets } from '@/hooks/useTickets';
import { useAuthStore } from '@/store/authStore';
import { useAuthIntentStore } from '@/store/authIntentStore';
import type { MockTicket } from '@/types/models';
import type { TicketsScreenProps } from '@/types/navigation';

type TicketTab = 'approved' | 'pending' | 'past';

const TAB_OPTIONS = [
  { id: 'approved' as const, label: copy.tickets.tabs.approved },
  { id: 'pending' as const, label: copy.tickets.tabs.pending },
  { id: 'past' as const, label: copy.tickets.tabs.past },
];

export function TicketsScreen({ navigation }: TicketsScreenProps) {
  const isAuthenticated = useAuthStore((state) => state.user != null);
  const openAuthModal = useAuthIntentStore((state) => state.openAuthModal);
  const { sections, hasTickets, isLoading } = useTickets();
  const [activeTab, setActiveTab] = useState<TicketTab>('approved');

  const activeTickets = useMemo(() => {
    switch (activeTab) {
      case 'approved':
        return sections.approved;
      case 'pending':
        return sections.pending;
      case 'past':
        return sections.past;
      default:
        return [];
    }
  }, [activeTab, sections.approved, sections.pending, sections.past]);

  const exploreEvents = () => {
    navigation.getParent()?.navigate(ROUTES.HomeTab, { screen: ROUTES.HomeFeed });
  };

  const unlockTickets = () => {
    openAuthModal(unlockTicketsAuthConfig());
  };

  const openTicket = (ticket: MockTicket) => {
    if (activeTab === 'pending') {
      navigation.getParent()?.navigate(ROUTES.HomeTab, {
        screen: ROUTES.EventDetail,
        params: { eventId: ticket.eventId },
      });
      return;
    }

    navigation.navigate(ROUTES.TicketDetail, { ticketId: ticket.id });
  };

  const renderTicket = ({ item }: { item: MockTicket }) => (
    <PremiumTicketCard
      event={getEventById(item.eventId)}
      ticket={item}
      variant={activeTab}
      onPress={() => openTicket(item)}
      style={styles.card}
    />
  );

  if (!isAuthenticated) {
    return (
      <ScreenContainer scrollable style={styles.screen}>
        <ContentColumn style={styles.column}>
          <Text style={styles.title}>{copy.tickets.screenTitle}</Text>
          <EmptyState
            title={copy.tickets.unlock.title}
            description={copy.tickets.unlock.description}
            actionLabel={copy.tickets.unlock.action}
            onAction={unlockTickets}
            secondaryActionLabel={copy.tickets.unlock.exploreEvents}
            onSecondaryAction={exploreEvents}
          />
        </ContentColumn>
      </ScreenContainer>
    );
  }

  if (isLoading) {
    return (
      <ScreenContainer style={styles.screen}>
        <ContentColumn style={styles.column}>
          <Text style={styles.title}>{copy.tickets.screenTitle}</Text>
          <LoadingState message={copy.tickets.loading} />
        </ContentColumn>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer padded={false} style={styles.screen}>
      <ContentColumn style={styles.column}>
        <View style={styles.header}>
          <Text style={styles.title}>{copy.tickets.screenTitle}</Text>
          <SegmentedControl options={TAB_OPTIONS} value={activeTab} onChange={setActiveTab} />
        </View>

        {!hasTickets ? (
          <EmptyState
            title={copy.emptyStates.noTickets.title}
            description={copy.emptyStates.noTickets.description}
            actionLabel={copy.emptyStates.noTickets.action}
            onAction={exploreEvents}
            style={styles.emptyState}
          />
        ) : activeTickets.length === 0 ? (
          <EmptyState
            compact
            title={copy.tickets.emptyTab.title}
            description={copy.tickets.emptyTab.description}
            style={styles.emptyState}
          />
        ) : (
          <FlatList
            data={activeTickets}
            keyExtractor={(item) => item.id}
            renderItem={renderTicket}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
          />
        )}
      </ContentColumn>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: premiumColors.background,
  },
  column: {
    flex: 1,
    paddingHorizontal: premiumLayout.screenPadding,
  },
  header: {
    paddingTop: premiumLayout.rowGap,
    paddingBottom: premiumLayout.rowGap,
    gap: premiumLayout.rowGap,
  },
  title: {
    ...premiumTypography.screenTitle,
  },
  list: {
    paddingBottom: layout.screenBottomPaddingWithTab,
    gap: premiumLayout.rowGap,
  },
  card: {
    marginBottom: premiumLayout.rowGap,
  },
  emptyState: {
    flex: 1,
  },
});
