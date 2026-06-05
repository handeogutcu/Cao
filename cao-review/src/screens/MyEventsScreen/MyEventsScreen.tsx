import { StyleSheet, View } from 'react-native';

import {
  EmptyState,
  LoadingState,
  ProfileSection,
  ScreenContainer,
  ScreenHeader,
  SectionHeader,
  SecondaryButton,
  SmallEventCard,
} from '@/components';
import { copy } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import { theme } from '@/constants/theme';
import { useMyEvents } from '@/hooks/useMyEvents';
import type { MyEventsScreenProps } from '@/types/navigation';

export function MyEventsScreen({ navigation }: MyEventsScreenProps) {
  const {
    hostedEvents,
    joinedEvents,
    pendingRequests,
    pastEvents,
    hasAnyEvents,
    isLoading,
    error,
  } = useMyEvents();

  const openEventDetail = (eventId: string) => {
    navigation.getParent()?.navigate(ROUTES.HomeTab, {
      screen: ROUTES.EventDetail,
      params: { eventId },
    });
  };

  const openEditEvent = (eventId: string) => {
    navigation.getParent()?.navigate(ROUTES.CreateTab, {
      screen: ROUTES.EditEvent,
      params: { eventId },
    });
  };

  const openCreateEvent = () => {
    navigation.getParent()?.navigate(ROUTES.CreateTab, { screen: ROUTES.CreateEvent });
  };

  const exploreEvents = () => {
    navigation.getParent()?.navigate(ROUTES.HomeTab, { screen: ROUTES.HomeFeed });
  };

  const renderSection = (title: string, events: typeof hostedEvents) => {
    if (events.length === 0) {
      return null;
    }

    return (
      <View style={styles.section}>
        <SectionHeader title={title} />
        <View style={styles.list}>
          {events.map((event) => (
            <SmallEventCard
              key={event.id}
              event={event}
              onPress={() => openEventDetail(event.id)}
            />
          ))}
        </View>
      </View>
    );
  };

  if (isLoading) {
    return (
      <ScreenContainer>
        <ScreenHeader title={copy.profile.myEvents.title} onBack={() => navigation.goBack()} />
        <LoadingState message={copy.common.loading} />
      </ScreenContainer>
    );
  }

  if (error) {
    return (
      <ScreenContainer scrollable>
        <ScreenHeader title={copy.profile.myEvents.title} onBack={() => navigation.goBack()} />
        <EmptyState title={copy.profile.myEvents.title} description={error} />
      </ScreenContainer>
    );
  }

  if (!hasAnyEvents) {
    return (
      <ScreenContainer scrollable>
        <ScreenHeader title={copy.profile.myEvents.title} onBack={() => navigation.goBack()} />
        <EmptyState
          title={copy.profile.myEvents.title}
          description={copy.profile.myEvents.empty}
          actionLabel={copy.emptyStates.noHostedEvents.action}
          onAction={openCreateEvent}
        />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer scrollable>
      <ScreenHeader title={copy.profile.myEvents.title} onBack={() => navigation.goBack()} />

      <View style={styles.actions}>
        <SecondaryButton
          label={copy.profile.myEventsActions.createNewEvent}
          onPress={openCreateEvent}
        />
      </View>

      <ProfileSection title={copy.profile.myEvents.hosted}>
        {hostedEvents.length === 0 ? (
          <EmptyState
            compact
            title={copy.emptyStates.noHostedEvents.title}
            description={copy.emptyStates.noHostedEvents.description}
            actionLabel={copy.emptyStates.noHostedEvents.action}
            onAction={openCreateEvent}
          />
        ) : (
          hostedEvents.map((event) => (
            <View key={event.id} style={styles.hostedRow}>
              <SmallEventCard
                event={event}
                onPress={() => openEventDetail(event.id)}
                style={styles.card}
              />
              <SecondaryButton
                label={copy.profile.myEventsActions.editEvent}
                onPress={() => openEditEvent(event.id)}
              />
            </View>
          ))
        )}
      </ProfileSection>

      {joinedEvents.length === 0 ? (
        <ProfileSection title={copy.profile.myEvents.joined}>
          <EmptyState
            compact
            title={copy.emptyStates.noJoinedEvents.title}
            description={copy.emptyStates.noJoinedEvents.description}
            actionLabel={copy.emptyStates.noJoinedEvents.action}
            onAction={exploreEvents}
          />
        </ProfileSection>
      ) : (
        renderSection(copy.profile.myEvents.joined, joinedEvents)
      )}
      {renderSection(copy.profile.myEvents.pending, pendingRequests)}
      {renderSection(copy.profile.myEvents.past, pastEvents)}
      <View style={styles.bottomSpacer} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  actions: {
    marginBottom: theme.spacing.xl,
  },
  section: {
    marginBottom: theme.spacing.xl,
  },
  list: {
    gap: theme.layout.cardStackGap,
  },
  hostedRow: {
    gap: theme.spacing.md,
    marginBottom: theme.layout.cardStackGap,
  },
  card: {
    marginBottom: 0,
  },
  bottomSpacer: {
    height: theme.layout.bottomSpacer,
  },
});
