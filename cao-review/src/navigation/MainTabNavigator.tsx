import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { EventArg, RouteProp } from '@react-navigation/native';
import type { ComponentProps } from 'react';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { copy } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import { colors, layout } from '@/constants/theme';
import { CreateStackNavigator } from '@/navigation/CreateStackNavigator';
import { HomeStackNavigator } from '@/navigation/HomeStackNavigator';
import { ProfileStackNavigator } from '@/navigation/ProfileStackNavigator';
import { TicketsStackNavigator } from '@/navigation/TicketsStackNavigator';
import type { MainTabParamList } from '@/types/navigation';

const Tab = createBottomTabNavigator<MainTabParamList>();

type TabIconName = ComponentProps<typeof Ionicons>['name'];

const TAB_ICONS: Record<keyof MainTabParamList, TabIconName> = {
  [ROUTES.HomeTab]: 'home-outline',
  [ROUTES.CreateTab]: 'add-circle-outline',
  [ROUTES.TicketsTab]: 'ticket-outline',
  [ROUTES.ProfileTab]: 'person-outline',
};

const TAB_ICONS_FOCUSED: Record<keyof MainTabParamList, TabIconName> = {
  [ROUTES.HomeTab]: 'home',
  [ROUTES.CreateTab]: 'add-circle',
  [ROUTES.TicketsTab]: 'ticket',
  [ROUTES.ProfileTab]: 'person',
};

function resetTabToRoot(
  navigation: BottomTabNavigationProp<MainTabParamList>,
  tabName: keyof MainTabParamList,
) {
  switch (tabName) {
    case ROUTES.HomeTab:
      navigation.navigate(ROUTES.HomeTab, { screen: ROUTES.HomeFeed });
      break;
    case ROUTES.CreateTab:
      navigation.navigate(ROUTES.CreateTab, { screen: ROUTES.CreateEvent });
      break;
    case ROUTES.TicketsTab:
      navigation.navigate(ROUTES.TicketsTab, { screen: ROUTES.Tickets });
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

export function MainTabNavigator() {
  const insets = useSafeAreaInsets();
  const tabBarOffset = layout.tabBarHeight + insets.bottom;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        sceneStyle: {
          paddingBottom: tabBarOffset,
        },
        tabBarActiveTintColor: colors.tabBarActive,
        tabBarInactiveTintColor: colors.tabBarInactive,
        tabBarStyle: [
          styles.tabBar,
          {
            height: tabBarOffset,
            paddingBottom: insets.bottom,
          },
        ],
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarIcon: ({ color, focused, size }) => (
          <Ionicons
            name={focused ? TAB_ICONS_FOCUSED[route.name] : TAB_ICONS[route.name]}
            size={size}
            color={color}
          />
        ),
      })}
    >
      <Tab.Screen
        name={ROUTES.HomeTab}
        component={HomeStackNavigator}
        options={{ title: copy.tabs.home }}
        listeners={createTabListener}
      />
      <Tab.Screen
        name={ROUTES.CreateTab}
        component={CreateStackNavigator}
        options={{ title: copy.tabs.create }}
        listeners={createTabListener}
      />
      <Tab.Screen
        name={ROUTES.TicketsTab}
        component={TicketsStackNavigator}
        options={{ title: copy.tabs.tickets }}
        listeners={createTabListener}
      />
      <Tab.Screen
        name={ROUTES.ProfileTab}
        component={ProfileStackNavigator}
        options={{ title: copy.tabs.profile }}
        listeners={createTabListener}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.surfaceGlass,
    borderTopColor: colors.borderGlass,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: 4,
    elevation: 8,
    zIndex: 10,
  },
  tabBarLabel: {
    fontSize: 11,
    fontWeight: '600',
  },
});
