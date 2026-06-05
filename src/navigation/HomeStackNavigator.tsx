import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { ROUTES } from '@/constants/routes';
import { stackScreenOptions } from '@/navigation/stackScreenOptions';
import { EventDetailScreen } from '@/screens/EventDetailScreen/EventDetailScreen';
import { ExploreMapScreen } from '@/screens/ExploreMapScreen/ExploreMapScreen';
import { HomeFeedScreen } from '@/screens/HomeFeedScreen/HomeFeedScreen';
import { NotificationsScreen } from '@/screens/NotificationsScreen/NotificationsScreen';
import { RSVPConfirmationScreen } from '@/screens/RSVPConfirmationScreen/RSVPConfirmationScreen';
import { SearchScreen } from '@/screens/SearchScreen/SearchScreen';
import type { HomeStackParamList } from '@/types/navigation';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export function HomeStackNavigator() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen name={ROUTES.HomeFeed} component={HomeFeedScreen} />
      <Stack.Screen name={ROUTES.EventDetail} component={EventDetailScreen} />
      <Stack.Screen name={ROUTES.ExploreMap} component={ExploreMapScreen} />
      <Stack.Screen name={ROUTES.Notifications} component={NotificationsScreen} />
      <Stack.Screen
        name={ROUTES.Search}
        component={SearchScreen}
        options={{
          gestureEnabled: true,
          fullScreenGestureEnabled: true,
        }}
      />
      <Stack.Screen name={ROUTES.RSVPConfirmation} component={RSVPConfirmationScreen} />
    </Stack.Navigator>
  );
}
