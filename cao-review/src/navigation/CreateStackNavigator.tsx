import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { ROUTES } from '@/constants/routes';
import { CreateEventGate } from '@/navigation/CreateEventGate';
import { stackScreenOptions } from '@/navigation/stackScreenOptions';
import { EditEventScreen } from '@/screens/EditEventScreen/EditEventScreen';
import type { CreateStackParamList } from '@/types/navigation';

const Stack = createNativeStackNavigator<CreateStackParamList>();

export function CreateStackNavigator() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen name={ROUTES.CreateEvent} component={CreateEventGate} />
      <Stack.Screen name={ROUTES.EditEvent} component={EditEventScreen} />
    </Stack.Navigator>
  );
}
