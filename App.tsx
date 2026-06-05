import '@/polyfills/eventPhaseConstants';
import 'react-native-gesture-handler';

import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { GlobalAuthRequiredModal } from '@/components/AuthRequiredModal';
import { colors } from '@/constants/theme';
import { linking } from '@/navigation/linking';
import { navigationRef } from '@/navigation/navigationRef';
import { RootNavigator } from '@/navigation/RootNavigator';

const caoNavigationTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.background,
    card: colors.background,
    border: colors.border,
  },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer ref={navigationRef} linking={linking} theme={caoNavigationTheme}>
        <StatusBar style="light" />
        <RootNavigator />
      </NavigationContainer>
      <GlobalAuthRequiredModal />
    </SafeAreaProvider>
  );
}
