import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { BrandWordmark, PrimaryButton, ScreenContainer } from '@/components';
import { copy } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import { colors, spacing, textStyles } from '@/constants/theme';
import { useOnboardingStore } from '@/store/onboardingStore';
import type { SplashScreenProps } from '@/types/navigation';

export function SplashScreen({ navigation }: SplashScreenProps) {
  const hasCompletedOnboarding = useOnboardingStore((s) => s.hasCompletedOnboarding);

  const handleGetStarted = () => {
    if (hasCompletedOnboarding) {
      navigation.replace(ROUTES.Main, {
        screen: ROUTES.HomeTab,
        params: { screen: ROUTES.HomeFeed },
      });
      return;
    }
    navigation.navigate(ROUTES.Onboarding);
  };

  return (
    <ScreenContainer edges={['top', 'bottom']} padded={false}>
      <ImageBackground
        source={{
          uri: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&h=1600&fit=crop',
        }}
        style={styles.background}
      >
        <LinearGradient
          colors={[colors.gradientPurpleStart, colors.background, colors.background]}
          style={styles.gradient}
        />
        <View style={styles.content}>
          <BrandWordmark size="lg" />
          <Text style={styles.tagline}>{copy.brand.tagline}</Text>
          <Text style={styles.pillars}>{copy.brand.pillars}</Text>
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
    opacity: 0.85,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    gap: spacing.xl,
  },
  tagline: {
    ...textStyles.titleL,
    textAlign: 'center',
    maxWidth: 280,
  },
  pillars: {
    ...textStyles.caption,
    color: colors.textMuted,
    textAlign: 'center',
  },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
});
