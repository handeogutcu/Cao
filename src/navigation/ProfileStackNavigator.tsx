import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { ROUTES } from '@/constants/routes';
import { ProfileGate } from '@/navigation/ProfileGate';
import { stackScreenOptions } from '@/navigation/stackScreenOptions';
import { EditProfileScreen } from '@/screens/EditProfileScreen/EditProfileScreen';
import { ProfileJoinCaoScreen } from '@/screens/JoinCaoScreen/JoinCaoScreen';
import { ProfileEventsScreen } from '@/screens/ProfileEventsScreen/ProfileEventsScreen';
import { ProfilePrivacyScreen } from '@/screens/ProfilePrivacyScreen/ProfilePrivacyScreen';
import { ProfileBlockedUsersScreen } from '@/screens/ProfileBlockedUsersScreen/ProfileBlockedUsersScreen';
import { TicketDetailScreen } from '@/screens/TicketDetailScreen/TicketDetailScreen';
import { WalletPlaceholderScreen } from '@/screens/WalletPlaceholderScreen/WalletPlaceholderScreen';
import type { ProfileStackParamList } from '@/types/navigation';

const Stack = createNativeStackNavigator<ProfileStackParamList>();

export function ProfileStackNavigator() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen name={ROUTES.Profile} component={ProfileGate} />
      <Stack.Screen name={ROUTES.JoinCao} component={ProfileJoinCaoScreen} />
      <Stack.Screen name={ROUTES.EditProfile} component={EditProfileScreen} />
      <Stack.Screen name={ROUTES.ProfileEvents} component={ProfileEventsScreen} />
      <Stack.Screen name={ROUTES.ProfilePrivacy} component={ProfilePrivacyScreen} />
      <Stack.Screen name={ROUTES.ProfileBlockedUsers} component={ProfileBlockedUsersScreen} />
      <Stack.Screen name={ROUTES.TicketDetail} component={TicketDetailScreen} />
      <Stack.Screen name={ROUTES.WalletPlaceholder} component={WalletPlaceholderScreen} />
    </Stack.Navigator>
  );
}
