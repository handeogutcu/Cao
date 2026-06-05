import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { ROUTES } from '@/constants/routes';
import { stackScreenOptions } from '@/navigation/stackScreenOptions';
import { EventDetailScreen } from '@/screens/EventDetailScreen/EventDetailScreen';
import { ExploreMapScreen } from '@/screens/ExploreMapScreen/ExploreMapScreen';
import type { ExploreStackParamList } from '@/types/navigation';

const Stack = createNativeStackNavigator<ExploreStackParamList>();

export function ExploreStackNavigator() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen name={ROUTES.ExploreMap} component={ExploreMapScreen} />
      <Stack.Screen name={ROUTES.EventDetail} component={EventDetailScreen} />
    </Stack.Navigator>
  );
}
