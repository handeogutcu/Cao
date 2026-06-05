import { ScrollView, StyleSheet, View } from 'react-native';

import { EmptyState, LoadingState, ScreenContainer, SectionHeader, TicketCard } from '@/components';
import { unlockTicketsAuthConfig } from '@/constants/authActions';
import { copy } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import { spacing } from '@/constants/theme';
import { getEventById } from '@/data/mockEvents';
import { useTickets } from '@/hooks/useTickets';
import { useAuthStore } from '@/store/authStore';
import { useAuthIntentStore } from '@/store/authIntentStore';
import type { MockTicket } from '@/types/models';
import type { TicketsScreenProps } from '@/types/navigation';

export function TicketsScreen({ navigation }: TicketsScreenProps) {
  const isAuthenticated = useAuthStore((state) => state.user != null);
  const openAuthModal = useAuthIntentStore((state) => state.openAuthModal);
  const { sections, hasTickets, isLoading } = useTickets();

  const exploreEvents = () => {
    navigation.getParent()?.navigate(ROUTES.HomeTab, { screen: ROUTES.HomeFeed });
  };

  const unlockTickets = () => {
    openAuthModal(unlockTicketsAuthConfig());
  };

  const openTicket = (ticketId: string) => {
    navigation.navigate(ROUTES.TicketDetail, { ticketId });
  };

  const renderSection = (title: string, tickets: MockTicket[]) => {
    if (tickets.length === 0) {
      return null;
    }

    return (
      <View style={styles.section}>
        <SectionHeader title={title} />
        <View style={styles.sectionList}>
          {tickets.map((ticket) => (
            <TicketCard
              key={ticket.id}
              event={getEventById(ticket.eventId)}
              ticket={ticket}
              onPress={() => openTicket(ticket.id)}
            />
          ))}
        </View>
      </View>
    );
  };

  if (!isAuthenticated) {
    return (
      <ScreenContainer scrollable>
        <EmptyState
          title={copy.tickets.unlock.title}
          description={copy.tickets.unlock.description}
          actionLabel={copy.tickets.unlock.action}
          onAction={unlockTickets}
          secondaryActionLabel={copy.tickets.unlock.exploreEvents}
          onSecondaryAction={exploreEvents}
        />
      </ScreenContainer>
    );
  }

  if (isLoading) {
    return (
      <ScreenContainer>
        <LoadingState message={copy.tickets.loading} />
      </ScreenContainer>
    );
  }

  if (!hasTickets) {
    return (
      <ScreenContainer scrollable>
        <EmptyState
          title={copy.emptyStates.noTickets.title}
          description={copy.emptyStates.noTickets.description}
          actionLabel={copy.emptyStates.noTickets.action}
          onAction={exploreEvents}
        />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer padded={false}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {renderSection(copy.tickets.sections.approved, sections.approved)}
        {renderSection(copy.tickets.sections.pending, sections.pending)}
        {renderSection(copy.tickets.sections.past, sections.past)}
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
    gap: spacing.lg,
  },
  section: {
    gap: spacing.sm,
  },
  sectionList: {
    gap: spacing.md,
  },
});
