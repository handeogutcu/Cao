import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { GlobalAuthRequiredModal } from '@/components/AuthRequiredModal';
import { ROUTES } from '@/constants/routes';
import { colors } from '@/constants/theme';
import { useAuth } from '@/hooks/useAuth';
import { MainTabNavigator } from '@/navigation/MainTabNavigator';
import { AuthIntentProvider } from '@/providers/AuthIntentProvider';
import { AuthScreen } from '@/screens/AuthScreen/AuthScreen';
import { RootJoinCaoScreen } from '@/screens/JoinCaoScreen/JoinCaoScreen';
import { OnboardingScreen } from '@/screens/OnboardingScreen/OnboardingScreen';
import { SplashScreen } from '@/screens/SplashScreen/SplashScreen';
import { useOnboardingStore } from '@/store/onboardingStore';
import type { RootStackParamList } from '@/types/navigation';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const { isAuthenticated, isInitializing, refreshSession } = useAuth();
  const hydrateOnboarding = useOnboardingStore((state) => state.hydrate);
  const isOnboardingHydrated = useOnboardingStore((state) => state.isHydrated);

  useEffect(() => {
    void hydrateOnboarding();
  }, [hydrateOnboarding]);

  useEffect(() => {
    void refreshSession();
  }, [refreshSession]);

  if (isInitializing || !isOnboardingHydrated) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={colors.accent} size="large" />
      </View>
    );
  }

  return (
    <AuthIntentProvider>
      <Stack.Navigator
        initialRouteName={isAuthenticated ? ROUTES.Main : ROUTES.Splash}
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name={ROUTES.Splash} component={SplashScreen} />
        <Stack.Screen name={ROUTES.Onboarding} component={OnboardingScreen} />
        <Stack.Screen name={ROUTES.Auth} component={AuthScreen} />
        <Stack.Screen name={ROUTES.JoinCao} component={RootJoinCaoScreen} />
        <Stack.Screen name={ROUTES.Main} component={MainTabNavigator} />
      </Stack.Navigator>
      <GlobalAuthRequiredModal />
    </AuthIntentProvider>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
});
