import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { ROUTES } from '@/constants/routes';
import { stackScreenOptions } from '@/navigation/stackScreenOptions';
import { TicketDetailScreen } from '@/screens/TicketDetailScreen/TicketDetailScreen';
import { TicketsScreen } from '@/screens/TicketsScreen/TicketsScreen';
import { WalletPlaceholderScreen } from '@/screens/WalletPlaceholderScreen/WalletPlaceholderScreen';
import type { TicketsStackParamList } from '@/types/navigation';

const Stack = createNativeStackNavigator<TicketsStackParamList>();

export function TicketsStackNavigator() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen name={ROUTES.Tickets} component={TicketsScreen} />
      <Stack.Screen name={ROUTES.TicketDetail} component={TicketDetailScreen} />
      <Stack.Screen name={ROUTES.WalletPlaceholder} component={WalletPlaceholderScreen} />
    </Stack.Navigator>
  );
}
