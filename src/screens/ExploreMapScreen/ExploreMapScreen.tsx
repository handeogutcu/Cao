import { useState } from 'react';
import { Alert, Pressable, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import {
  CitySelectorSheet,
  FeedHeader,
  LoadingState,
  MapFilterBar,
  MapPin,
  MapView,
  PlaceholderMapView,
  ScreenContainer,
} from '@/components';
import { copy } from '@/constants/copy';
import { HOME_FEED_CITIES } from '@/constants/homeFeedFilters';
import { ROUTES } from '@/constants/routes';
import { theme } from '@/constants/theme';
import { headerContentInset } from '@/constants/screenLayout';
import { useExploreMap } from '@/hooks/useExploreMap';
import type { ExploreMapScreenProps } from '@/types/navigation';

const PIN_POSITIONS = [
  { top: '20%', left: '18%' },
  { top: '34%', left: '56%' },
  { top: '50%', left: '32%' },
  { top: '64%', left: '68%' },
  { top: '28%', left: '76%' },
  { top: '58%', left: '12%' },
  { top: '42%', left: '82%' },
  { top: '72%', left: '40%' },
] as const;

export function ExploreMapScreen({ navigation }: ExploreMapScreenProps) {
  const [citySelectorVisible, setCitySelectorVisible] = useState(false);
  const {
    selectedCity,
    setSelectedCity,
    categoryFilter,
    setCategoryFilter,
    filteredEvents,
    categoryOptions,
    isLoading,
  } = useExploreMap();

  const openEvent = (eventId: string) => {
    navigation.navigate(ROUTES.EventDetail, { eventId });
  };

  const openNotifications = () => {
    navigation.getParent()?.navigate(ROUTES.HomeTab, {
      screen: ROUTES.Notifications,
    });
  };

  const handleRecenter = () => {
    Alert.alert(copy.map.title, copy.navigation.recenterPlaceholder);
  };

  const openSearch = () => {
    navigation.getParent()?.navigate(ROUTES.HomeTab, {
      screen: ROUTES.Search,
      params: { originTab: ROUTES.ExploreTab },
    });
  };

  const headerProps = {
    onCityPress: () => setCitySelectorVisible(true),
    onNotificationsPress: openNotifications,
    onSearchPress: openSearch,
    selectedCity,
  };

  if (isLoading) {
    return (
      <ScreenContainer padded={false} style={styles.screen}>
        <View style={styles.chrome}>
          <FeedHeader {...headerProps} />
        </View>
        <LoadingState message={copy.polish.loadingMap} />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer padded={false} style={styles.screen}>
      <View style={styles.body}>
        <View style={styles.mapLayer}>
          <MapView style={styles.map}>
            <PlaceholderMapView style={styles.mapPlaceholder} />
            {filteredEvents.slice(0, PIN_POSITIONS.length).map((event, index) => {
              const position = PIN_POSITIONS[index];
              return (
                <MapPin
                  key={event.id}
                  onPress={() => openEvent(event.id)}
                  style={{
                    position: 'absolute',
                    top: position.top,
                    left: position.left,
                  }}
                />
              );
            })}
          </MapView>

          <Pressable
            accessibilityLabel={copy.map.recenter}
            accessibilityRole="button"
            onPress={handleRecenter}
            style={({ pressed }) => [styles.recenterFab, pressed && styles.pressed]}
          >
            <Ionicons color={theme.colors.textPrimary} name="locate-outline" size={22} />
          </Pressable>
        </View>

        <View pointerEvents="box-none" style={styles.chromeOverlay}>
          <LinearGradient
            colors={['rgba(0,0,0,0.92)', 'rgba(0,0,0,0.72)', 'transparent']}
            locations={[0, 0.55, 1]}
            pointerEvents="none"
            style={styles.chromeFade}
          />
          <View style={styles.chrome}>
            <FeedHeader {...headerProps} />
            <MapFilterBar
              categories={categoryOptions}
              selectedCategory={categoryFilter}
              onSelectCategory={setCategoryFilter}
            />
          </View>
        </View>
      </View>

      <CitySelectorSheet
        cities={HOME_FEED_CITIES}
        selectedCity={selectedCity}
        visible={citySelectorVisible}
        onClose={() => setCitySelectorVisible(false)}
        onSelect={(city) => {
          setSelectedCity(city);
          setCitySelectorVisible(false);
        }}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: theme.colors.background,
  },
  body: {
    flex: 1,
  },
  mapLayer: {
    ...StyleSheet.absoluteFillObject,
  },
  map: {
    flex: 1,
  },
  mapPlaceholder: {
    ...StyleSheet.absoluteFillObject,
  },
  recenterFab: {
    position: 'absolute',
    right: theme.layout.screenPaddingHorizontal,
    bottom: theme.layout.floatingTabBarBottomGap + theme.spacing.md,
    width: theme.layout.minTouchTarget,
    height: theme.layout.minTouchTarget,
    borderRadius: theme.borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.surfaceGlass,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.borderGlass,
    ...theme.shadows.sm,
  },
  chromeOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  chromeFade: {
    ...StyleSheet.absoluteFillObject,
  },
  chrome: {
    gap: headerContentInset,
    paddingBottom: theme.spacing.sm,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
});
