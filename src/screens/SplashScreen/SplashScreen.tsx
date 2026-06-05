import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { BrandWordmark, PrimaryButton, ScreenContainer } from '@/components';
import { copy } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import { colors, layout, spacing, textStyles } from '@/constants/theme';
import { useOnboardingStore } from '@/store/onboardingStore';
import type { SplashScreenProps } from '@/types/navigation';

const SPLASH_BACKGROUND =
  'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1400&h=2000&fit=crop';

export function SplashScreen({ navigation }: SplashScreenProps) {
  const hasCompletedOnboarding = useOnboardingStore((state) => state.hasCompletedOnboarding);

  const handleGetStarted = () => {
    if (hasCompletedOnboarding) {
      navigation.replace(ROUTES.Auth);
      return;
    }

    navigation.navigate(ROUTES.Onboarding);
  };

  return (
    <ScreenContainer edges={['top', 'bottom']} padded={false}>
      <ImageBackground source={{ uri: SPLASH_BACKGROUND }} style={styles.background}>
        <LinearGradient
          colors={['rgba(0,0,0,0.35)', 'rgba(0,0,0,0.72)', 'rgba(0,0,0,0.92)']}
          locations={[0, 0.45, 1]}
          style={styles.gradient}
        />

        <View style={styles.content}>
          <BrandWordmark size="lg" />
          <Text style={styles.subtitle}>{copy.splash.subtitle}</Text>
        </View>

        <View style={styles.footer}>
          <PrimaryButton label={copy.splash.getStarted} onPress={handleGetStarted} />
        </View>
      </ImageBackground>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'space-between',
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: layout.screenPaddingHorizontal,
    gap: spacing.lg,
  },
  subtitle: {
    ...textStyles.titleL,
    color: colors.textSecondary,
    textAlign: 'center',
    maxWidth: 300,
  },
  footer: {
    paddingHorizontal: layout.screenPaddingHorizontal,
    paddingBottom: spacing.xl,
  },
});
