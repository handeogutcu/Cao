import { Alert, Pressable, StyleSheet, Text, TextInput, View, ViewStyle } from 'react-native';
import type { RefObject } from 'react';

import { copy } from '@/constants/copy';
import { HOME_FEED_CITIES } from '@/constants/homeFeedFilters';
import { theme } from '@/constants/theme';

import { BrandWordmark } from './BrandWordmark';
import { SearchBar } from './SearchBar';

type FeedHeaderProps = {
  selectedCity?: string;
  onCityChange?: (city: string) => void;
  onNotificationsPress?: () => void;
  onSearchPress?: () => void;
  searchInputRef?: RefObject<TextInput | null>;
  searchValue?: string;
  onSearchChange?: (text: string) => void;
  onSearchClear?: () => void;
  style?: ViewStyle;
};

const CITY_OPTIONS = HOME_FEED_CITIES;

export function FeedHeader({
  selectedCity,
  onCityChange,
  onNotificationsPress,
  onSearchPress,
  searchInputRef,
  searchValue,
  onSearchChange,
  onSearchClear,
  style,
}: FeedHeaderProps) {
  const cycleCity = () => {
    if (!selectedCity || !onCityChange) {
      return;
    }
    const index = (CITY_OPTIONS as readonly string[]).indexOf(selectedCity);
    const next = CITY_OPTIONS[(index + 1) % CITY_OPTIONS.length] ?? CITY_OPTIONS[0];
    onCityChange(next);
  };

  const openCitySelector = () => {
    if (!selectedCity || !onCityChange) {
      return;
    }

    Alert.alert(copy.homeFeed.citySelector.title, copy.homeFeed.citySelector.message, [
      { text: copy.common.cancel, style: 'cancel' },
      { text: copy.homeFeed.citySelector.continue, onPress: cycleCity },
    ]);
  };

  return (
    <View style={[styles.container, style]}>
      <View style={styles.topRow}>
        <BrandWordmark size="sm" style={styles.wordmark} />
        <View style={styles.iconRow}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={copy.homeFeed.accessibility.focusSearch}
            onPress={() => {
              searchInputRef?.current?.focus();
              onSearchPress?.();
            }}
            style={styles.iconButton}
          >
            <Text style={styles.iconLabel}>⌕</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={copy.homeFeed.accessibility.openNotifications}
            onPress={onNotificationsPress}
            style={styles.iconButton}
          >
            <Text style={styles.iconLabel}>◉</Text>
          </Pressable>
        </View>
      </View>

      {selectedCity && onCityChange ? (
        <View style={styles.cityRow}>
          <Pressable accessibilityRole="button" onPress={openCitySelector} style={styles.cityPill}>
            <Text style={styles.cityText}>{selectedCity}</Text>
            <Text style={styles.cityChevron}>▾</Text>
          </Pressable>
        </View>
      ) : null}

      {searchValue !== undefined && onSearchChange ? (
        <SearchBar
          inputRef={searchInputRef}
          onChangeText={onSearchChange}
          onClear={onSearchClear}
          placeholder={copy.homeFeed.searchPlaceholder}
          value={searchValue}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing.lg,
    paddingHorizontal: theme.layout.screenPaddingHorizontal,
    paddingTop: theme.spacing.lg,
    paddingBottom: theme.spacing.lg,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  wordmark: {
    alignItems: 'flex-start',
  },
  cityRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cityPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
    minHeight: theme.layout.minTouchTarget,
    backgroundColor: theme.colors.surfaceGlass,
    borderRadius: theme.borderRadius.full,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.borderGlass,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
  },
  cityText: {
    ...theme.textStyles.bodyStrong,
  },
  cityChevron: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
  },
  iconRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  iconButton: {
    width: theme.layout.minTouchTarget,
    height: theme.layout.minTouchTarget,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.surfaceGlass,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.borderGlass,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconLabel: {
    ...theme.textStyles.bodyStrong,
    color: theme.colors.textPrimary,
  },
});
