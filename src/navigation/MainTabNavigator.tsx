import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { BottomTabBarProps, BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { EventArg, RouteProp } from '@react-navigation/native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import type { ComponentProps } from 'react';
import { Platform, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { copy } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import {
  colors,
  layout,
  navBottomFadeColors,
  navBottomFadeLocations,
  shadows,
} from '@/constants/theme';
import { CreateStackNavigator } from '@/navigation/CreateStackNavigator';
import { ExploreStackNavigator } from '@/navigation/ExploreStackNavigator';
import { HomeStackNavigator } from '@/navigation/HomeStackNavigator';
import { ProfileStackNavigator } from '@/navigation/ProfileStackNavigator';
import type { MainTabParamList } from '@/types/navigation';

const Tab = createBottomTabNavigator<MainTabParamList>();

type TabIconName = ComponentProps<typeof Ionicons>['name'];

const TAB_ICONS: Record<keyof MainTabParamList, TabIconName> = {
  [ROUTES.HomeTab]: 'home-outline',
  [ROUTES.ExploreTab]: 'compass-outline',
  [ROUTES.CreateTab]: 'add-circle-outline',
  [ROUTES.ProfileTab]: 'person-outline',
};

const TAB_ICONS_FOCUSED: Record<keyof MainTabParamList, TabIconName> = {
  [ROUTES.HomeTab]: 'home',
  [ROUTES.ExploreTab]: 'compass',
  [ROUTES.CreateTab]: 'add-circle',
  [ROUTES.ProfileTab]: 'person',
};

const TAB_LABELS: Record<keyof MainTabParamList, string> = {
  [ROUTES.HomeTab]: copy.tabs.home,
  [ROUTES.ExploreTab]: copy.tabs.explore,
  [ROUTES.CreateTab]: copy.tabs.create,
  [ROUTES.ProfileTab]: copy.tabs.profile,
};

function resetTabToRoot(
  navigation: BottomTabNavigationProp<MainTabParamList>,
  tabName: keyof MainTabParamList,
) {
  switch (tabName) {
    case ROUTES.HomeTab:
      navigation.navigate(ROUTES.HomeTab, { screen: ROUTES.HomeFeed });
      break;
    case ROUTES.ExploreTab:
      navigation.navigate(ROUTES.ExploreTab, { screen: ROUTES.ExploreMap });
      break;
    case ROUTES.CreateTab:
      navigation.navigate(ROUTES.CreateTab, { screen: ROUTES.CreateHub });
      break;
    case ROUTES.ProfileTab:
      navigation.navigate(ROUTES.ProfileTab, { screen: ROUTES.Profile });
      break;
  }
}

function createTabListener({
  navigation,
  route,
}: {
  navigation: BottomTabNavigationProp<MainTabParamList>;
  route: RouteProp<MainTabParamList, keyof MainTabParamList>;
}) {
  return {
    tabPress: (event: EventArg<'tabPress', true>) => {
      const tabRoute = navigation.getState().routes.find((entry) => entry.key === route.key);
      const nestedState = tabRoute?.state;

      if (nestedState && (nestedState.index ?? 0) > 0) {
        event.preventDefault();
        resetTabToRoot(navigation, route.name);
      }
    },
  };
}

function CaoTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const { width: screenWidth } = useWindowDimensions();
  const pillWidth = screenWidth * layout.floatingTabBarWidthRatio;
  const fadeHeight = layout.floatingTabBarFadeHeight;

  return (
    <View pointerEvents="box-none" style={styles.tabBarShell}>
      <LinearGradient
        colors={[...navBottomFadeColors]}
        locations={[...navBottomFadeLocations]}
        pointerEvents="none"
        style={[styles.bottomFade, { height: fadeHeight + insets.bottom }]}
      />
      <View
        style={[
          styles.tabBarPill,
          {
            width: pillWidth,
            marginBottom: insets.bottom + layout.floatingTabBarBottomGap,
          },
        ]}
      >
        {Platform.OS !== 'web' ? (
          <BlurView intensity={28} tint="dark" style={StyleSheet.absoluteFill} />
        ) : null}
        <View style={styles.tabBarTint} />
        <View style={styles.tabBarContent}>
          {state.routes.map((route, index) => {
            const { options } = descriptors[route.key];
            const isFocused = state.index === index;
            const label =
              TAB_LABELS[route.name as keyof MainTabParamList] ?? options.title ?? route.name;

            const onPress = () => {
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });

              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name);
              }
            };

            const onLongPress = () => {
              navigation.emit({
                type: 'tabLongPress',
                target: route.key,
              });
            };

            const iconName = isFocused
              ? TAB_ICONS_FOCUSED[route.name as keyof MainTabParamList]
              : TAB_ICONS[route.name as keyof MainTabParamList];

            return (
              <Pressable
                key={route.key}
                accessibilityRole="button"
                accessibilityState={isFocused ? { selected: true } : {}}
                accessibilityLabel={options.tabBarAccessibilityLabel ?? label}
                onPress={onPress}
                onLongPress={onLongPress}
                style={styles.tabItem}
              >
                {isFocused ? <View style={styles.activeCapsule} /> : null}
                <Ionicons
                  color={isFocused ? colors.tabBarActive : colors.tabBarInactive}
                  name={iconName}
                  size={layout.iconSize.md}
                />
                <View style={styles.tabLabelWrap}>
                  <Text
                    ellipsizeMode="clip"
                    numberOfLines={1}
                    style={[
                      styles.tabLabel,
                      { color: isFocused ? colors.tabBarActive : colors.tabBarInactive },
                    ]}
                  >
                    {label}
                  </Text>
                </View>
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}

export function MainTabNavigator() {
  return (
    <Tab.Navigator
      initialRouteName={ROUTES.HomeTab}
      tabBar={(props) => <CaoTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        sceneStyle: {
          backgroundColor: 'transparent',
        },
      }}
    >
      <Tab.Screen
        name={ROUTES.HomeTab}
        component={HomeStackNavigator}
        listeners={createTabListener}
      />
      <Tab.Screen
        name={ROUTES.ExploreTab}
        component={ExploreStackNavigator}
        listeners={createTabListener}
      />
      <Tab.Screen
        name={ROUTES.CreateTab}
        component={CreateStackNavigator}
        listeners={createTabListener}
      />
      <Tab.Screen
        name={ROUTES.ProfileTab}
        component={ProfileStackNavigator}
        listeners={createTabListener}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBarShell: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    zIndex: 10,
  },
  bottomFade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
  tabBarPill: {
    height: layout.floatingTabBarHeight,
    borderRadius: layout.floatingTabBarRadius,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.tabBarGlassBorder,
    ...shadows.md,
  },
  tabBarTint: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.tabBarGlass,
  },
  tabBarContent: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'nowrap',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 6,
  },
  tabItem: {
    flex: 1,
    flexBasis: 0,
    flexShrink: 1,
    minWidth: 0,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    height: '100%',
  },
  activeCapsule: {
    position: 'absolute',
    width: '92%',
    maxWidth: layout.tabActiveCapsuleWidth,
    height: layout.tabActiveCapsuleHeight,
    borderRadius: layout.tabActiveCapsuleRadius,
    backgroundColor: colors.tabActiveCapsuleBg,
    borderWidth: 1,
    borderColor: colors.tabActiveCapsuleBorder,
  },
  tabLabelWrap: {
    width: '100%',
    alignItems: 'center',
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
    maxWidth: '100%',
  },
});
