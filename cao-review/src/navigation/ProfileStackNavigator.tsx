import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { ROUTES } from '@/constants/routes';
import { ProfileGate } from '@/navigation/ProfileGate';
import { stackScreenOptions } from '@/navigation/stackScreenOptions';
import { BillingScreen } from '@/screens/BillingScreen/BillingScreen';
import { GuestListScreen } from '@/screens/GuestListScreen/GuestListScreen';
import { HostDashboardScreen } from '@/screens/HostDashboardScreen/HostDashboardScreen';
import { InviteScreen } from '@/screens/InviteScreen/InviteScreen';
import { MyEventsScreen } from '@/screens/MyEventsScreen/MyEventsScreen';
import { SubscriptionScreen } from '@/screens/SubscriptionScreen/SubscriptionScreen';
import { TicketScannerPlaceholderScreen } from '@/screens/TicketScannerPlaceholderScreen/TicketScannerPlaceholderScreen';
import type { ProfileStackParamList } from '@/types/navigation';

const Stack = createNativeStackNavigator<ProfileStackParamList>();

export function ProfileStackNavigator() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen name={ROUTES.Profile} component={ProfileGate} />
      <Stack.Screen name={ROUTES.HostDashboard} component={HostDashboardScreen} />
      <Stack.Screen name={ROUTES.GuestList} component={GuestListScreen} />
      <Stack.Screen name={ROUTES.TicketScannerPlaceholder} component={TicketScannerPlaceholderScreen} />
      <Stack.Screen name={ROUTES.MyEvents} component={MyEventsScreen} />
      <Stack.Screen name={ROUTES.Subscription} component={SubscriptionScreen} />
      <Stack.Screen name={ROUTES.Billing} component={BillingScreen} />
      <Stack.Screen name={ROUTES.Invite} component={InviteScreen} />
    </Stack.Navigator>
  );
}
