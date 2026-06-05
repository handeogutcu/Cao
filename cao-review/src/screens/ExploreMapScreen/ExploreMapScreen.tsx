import { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';

import {
  EmptyState,
  LoadingState,
  MapEventPreviewCard,
  MapFilterBar,
  MapPin,
  MapView,
  PlaceholderMapView,
  ScreenContainer,
  ScreenHeader,
  SearchBar,
  SecondaryButton,
  TextButton,
} from '@/components';
import { copy, formatCopy } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import { theme } from '@/constants/theme';
import { useExploreMap } from '@/hooks/useExploreMap';
import type { ExploreMapScreenProps } from '@/types/navigation';

const PIN_POSITIONS = [
  { top: '18%', left: '22%' },
  { top: '32%', left: '58%' },
  { top: '48%', left: '35%' },
  { top: '62%', left: '70%' },
  { top: '28%', left: '78%' },
  { top: '55%', left: '15%' },
] as const;

export function ExploreMapScreen({ navigation }: ExploreMapScreenProps) {
  const [isLoading, setIsLoading] = useState(true);
  const {
    searchQuery,
    setSearchQuery,
    categoryFilter,
    setCategoryFilter,
    selectedEventId,
    setSelectedEventId,
    selectedEvent,
    filteredEvents,
    categoryOptions,
    clearFilters,
  } = useExploreMap();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 350);
    return () => clearTimeout(timer);
  }, []);

  const openEvent = (eventId: string) => {
    navigation.navigate(ROUTES.EventDetail, { eventId });
  };

  if (isLoading) {
    return (
      <ScreenContainer>
        <Text style={styles.heading}>{copy.map.title}</Text>
        <LoadingState message={copy.polish.loadingMap} />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer padded={false}>
      <ScreenHeader title={copy.map.title} onBack={() => navigation.goBack()} />
      <View style={styles.header}>
        <SearchBar
          onChangeText={setSearchQuery}
          placeholder={copy.homeFeed.searchPlaceholder}
          value={searchQuery}
        />
        <TextButton
          label={copy.map.recenter}
          onPress={() => {
            Alert.alert(copy.map.title, copy.navigation.recenterPlaceholder);
          }}
        />
      </View>

      <MapFilterBar
        categories={categoryOptions}
        onSelectCategory={setCategoryFilter}
        selectedCategory={categoryFilter}
      />

      <View style={styles.mapWrap}>
        <MapView style={styles.map}>
          <PlaceholderMapView message={copy.map.preview} style={styles.mapPlaceholder} />
          {filteredEvents.slice(0, PIN_POSITIONS.length).map((event, index) => {
            const position = PIN_POSITIONS[index];
            return (
              <MapPin
                key={event.id}
                label={event.city}
                onPress={() => setSelectedEventId(event.id)}
                selected={selectedEventId === event.id}
                style={{
                  position: 'absolute',
                  top: position.top,
                  left: position.left,
                }}
              />
            );
          })}
        </MapView>
      </View>

      <Text style={styles.meta}>
        {formatCopy(copy.map.eventsNearby, { count: filteredEvents.length })}
      </Text>

      {filteredEvents.length === 0 ? (
        <EmptyState
          compact
          title={copy.map.empty.title}
          description={copy.map.empty.description}
          actionLabel={copy.common.clearFilters}
          onAction={clearFilters}
          style={styles.empty}
        />
      ) : (
        <ScrollView
          horizontal
          contentContainerStyle={styles.previewRow}
          showsHorizontalScrollIndicator={false}
        >
          {filteredEvents.map((event) => (
            <MapEventPreviewCard
              key={event.id}
              event={event}
              onPress={() => openEvent(event.id)}
              style={
                selectedEventId === event.id
                  ? styles.previewCardSelected
                  : styles.previewCard
              }
            />
          ))}
        </ScrollView>
      )}

      {selectedEvent ? (
        <View style={styles.selectedWrap}>
          <MapEventPreviewCard
            event={selectedEvent}
            onPress={() => openEvent(selectedEvent.id)}
          />
          <SecondaryButton
            label={copy.map.viewEvent}
            onPress={() => openEvent(selectedEvent.id)}
          />
        </View>
      ) : null}

      <Text style={styles.footnote}>{copy.map.comingSoon}</Text>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: theme.layout.screenPaddingHorizontal,
    paddingTop: theme.spacing.lg,
    gap: theme.spacing.lg,
  },
  heading: {
    ...theme.textStyles.titleL,
  },
  mapWrap: {
    flex: 1,
    minHeight: 280,
    paddingHorizontal: theme.layout.screenPaddingHorizontal,
    paddingVertical: theme.spacing.md,
  },
  map: {
    flex: 1,
  },
  mapPlaceholder: {
    ...StyleSheet.absoluteFillObject,
  },
  pin: {
    position: 'absolute',
  },
  meta: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
    paddingHorizontal: theme.layout.screenPaddingHorizontal,
    marginBottom: theme.spacing.lg,
  },
  previewRow: {
    gap: theme.layout.cardStackGap,
    paddingHorizontal: theme.layout.screenPaddingHorizontal,
    paddingBottom: theme.spacing.lg,
  },
  previewCard: {
    width: theme.layout.mapPreviewWidth,
  },
  previewCardSelected: {
    width: theme.layout.mapPreviewWidth,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.borderAccent,
    borderRadius: theme.borderRadius.lg,
  },
  selectedWrap: {
    gap: theme.spacing.lg,
    paddingHorizontal: theme.layout.screenPaddingHorizontal,
    paddingBottom: theme.spacing.lg,
  },
  empty: {
    paddingBottom: theme.spacing.lg,
  },
  footnote: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
    textAlign: 'center',
    paddingHorizontal: theme.layout.screenPaddingHorizontal,
    paddingBottom: theme.spacing.xl,
  },
});
