import { useRef, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  View,
  useWindowDimensions,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';

import { OnboardingSlide, PrimaryButton, ScreenContainer, TextButton } from '@/components';
import { copy } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import { colors, layout, spacing } from '@/constants/theme';
import { useOnboardingStore } from '@/store/onboardingStore';
import type { OnboardingScreenProps } from '@/types/navigation';

type OnboardingSlideItem = (typeof copy.onboarding.slides)[number];

function PageIndicators({ count, activeIndex }: { count: number; activeIndex: number }) {
  return (
    <View style={styles.indicators}>
      {Array.from({ length: count }, (_, index) => (
        <View
          key={index}
          style={[styles.dot, index === activeIndex && styles.dotActive]}
        />
      ))}
    </View>
  );
}

export function OnboardingScreen({ navigation }: OnboardingScreenProps) {
  const { width } = useWindowDimensions();
  const listRef = useRef<FlatList<OnboardingSlideItem>>(null);
  const [index, setIndex] = useState(0);
  const completeOnboarding = useOnboardingStore((state) => state.completeOnboarding);
  const slides = copy.onboarding.slides;
  const isLastSlide = index === slides.length - 1;

  const finish = async () => {
    await completeOnboarding();
    navigation.replace(ROUTES.Auth);
  };

  const handleNext = async () => {
    if (!isLastSlide) {
      listRef.current?.scrollToIndex({ index: index + 1, animated: true });
      return;
    }

    await finish();
  };

  const handleMomentumScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    setIndex(Math.round(event.nativeEvent.contentOffset.x / width));
  };

  return (
    <ScreenContainer padded={false} style={styles.screen}>
      <View style={styles.header}>
        <View style={styles.headerSpacer} />
        <TextButton label={copy.onboarding.skip} onPress={() => void finish()} />
      </View>

      <FlatList
        ref={listRef}
        data={[...slides]}
        horizontal
        pagingEnabled
        bounces={false}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.title}
        onMomentumScrollEnd={handleMomentumScrollEnd}
        renderItem={({ item }) => (
          <OnboardingSlide
            description={item.body}
            style={{ width }}
            title={item.title}
          />
        )}
        style={styles.carousel}
      />

      <View style={styles.footer}>
        <PageIndicators activeIndex={index} count={slides.length} />
        <PrimaryButton label={copy.onboarding.next} onPress={() => void handleNext()} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingHorizontal: layout.screenPaddingHorizontal,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
  },
  headerSpacer: {
    flex: 1,
  },
  carousel: {
    flex: 1,
  },
  footer: {
    paddingHorizontal: layout.screenPaddingHorizontal,
    paddingBottom: spacing.xl,
    gap: spacing.lg,
  },
  indicators: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.border,
  },
  dotActive: {
    width: 24,
    backgroundColor: colors.accent,
  },
});
