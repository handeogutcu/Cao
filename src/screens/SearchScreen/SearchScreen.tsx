import { useCallback, useEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  ContentColumn,
  EmptyState,
  LoadingState,
  ScreenContainer,
  SearchBar,
} from '@/components';
import { ProfileUpcomingEventRow } from '@/components/profile';
import { copy } from '@/constants/copy';
import { premiumColors, premiumLayout } from '@/constants/premiumTheme';
import { ROUTES } from '@/constants/routes';
import { screenHeaderLayout, screenLayoutStyles } from '@/constants/screenLayout';
import { layout } from '@/constants/theme';
import { useSearchEvents } from '@/hooks/useSearchEvents';
import { exitSearchScreen } from '@/navigation/exitSearch';
import type { SearchOriginTab, SearchScreenProps } from '@/types/navigation';

export function SearchScreen({ navigation, route }: SearchScreenProps) {
  const { query, setQuery, clearQuery, results, isLoading } = useSearchEvents();
  const isExitingRef = useRef(false);
  const originTab: SearchOriginTab = route.params?.originTab ?? ROUTES.HomeTab;

  const exitSearch = useCallback(() => {
    if (isExitingRef.current) {
      return;
    }

    isExitingRef.current = true;
    exitSearchScreen(navigation, originTab);
  }, [navigation, originTab]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', (event) => {
      if (isExitingRef.current) {
        return;
      }

      if (originTab === ROUTES.HomeTab) {
        return;
      }

      event.preventDefault();
      exitSearch();
    });

    return unsubscribe;
  }, [navigation, originTab, exitSearch]);

  const openEvent = (eventId: string) => {
    navigation.navigate(ROUTES.EventDetail, { eventId });
  };

  return (
    <ScreenContainer scrollable padded={false} style={styles.screen}>
      <ContentColumn style={screenLayoutStyles.contentColumn}>
        <View style={styles.searchHeader}>
          <SearchBar
            autoFocus
            value={query}
            onChangeText={setQuery}
            onClear={clearQuery}
            placeholder={copy.homeFeed.searchPlaceholder}
          />
        </View>

        {isLoading ? (
          <LoadingState message={copy.homeFeed.loading} />
        ) : results.length === 0 ? (
          <EmptyState
            compact
            title={copy.homeFeed.search.noResults.title}
            description={copy.homeFeed.search.noResults.description}
            style={styles.emptyState}
          />
        ) : (
          <View style={styles.list}>
            {results.map((event) => (
              <ProfileUpcomingEventRow
                key={event.id}
                event={event}
                onPress={() => openEvent(event.id)}
              />
            ))}
          </View>
        )}
      </ContentColumn>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: premiumColors.background,
  },
  searchHeader: {
    paddingTop: screenHeaderLayout.paddingTop,
    paddingBottom: screenHeaderLayout.paddingBottom,
  },
  list: {
    gap: premiumLayout.ticketCardGap,
    paddingBottom: layout.screenBottomPaddingWithTab,
  },
  emptyState: {
    marginTop: premiumLayout.rowGap,
  },
});
