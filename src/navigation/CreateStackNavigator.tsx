import { createNativeStackNavigator } from '@react-navigation/native-stack';



import { ROUTES } from '@/constants/routes';

import { CreateEventGate } from '@/navigation/CreateEventGate';

import { CreateHubGate } from '@/navigation/CreateHubGate';

import { stackScreenOptions } from '@/navigation/stackScreenOptions';

import { EditEventScreen } from '@/screens/EditEventScreen/EditEventScreen';

import { GuestListScreen } from '@/screens/GuestListScreen/GuestListScreen';
import { HostGuestsScreen } from '@/screens/HostGuestsScreen/HostGuestsScreen';

import { InviteScreen } from '@/screens/InviteScreen/InviteScreen';

import { TicketScannerPlaceholderScreen } from '@/screens/TicketScannerPlaceholderScreen/TicketScannerPlaceholderScreen';

import type { CreateStackParamList } from '@/types/navigation';



const Stack = createNativeStackNavigator<CreateStackParamList>();



export function CreateStackNavigator() {

  return (

    <Stack.Navigator screenOptions={stackScreenOptions}>

      <Stack.Screen name={ROUTES.CreateHub} component={CreateHubGate} />

      <Stack.Screen name={ROUTES.CreateEvent} component={CreateEventGate} />

      <Stack.Screen name={ROUTES.EditEvent} component={EditEventScreen} />

      <Stack.Screen name={ROUTES.GuestList} component={GuestListScreen} />

      <Stack.Screen name={ROUTES.HostGuests} component={HostGuestsScreen} />

      <Stack.Screen name={ROUTES.TicketScannerPlaceholder} component={TicketScannerPlaceholderScreen} />

      <Stack.Screen name={ROUTES.Invite} component={InviteScreen} />

    </Stack.Navigator>

  );

}

