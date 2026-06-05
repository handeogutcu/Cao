import { useRef, useState } from 'react';
import { FlatList, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import {
  BrandWordmark,
  OnboardingSlide,
  PrimaryButton,
  ScreenContainer,
  TextButton,
} from '@/components';
import { copy } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import { spacing, textStyles } from '@/constants/theme';
import { useOnboardingStore } from '@/store/onboardingStore';
import type { OnboardingScreenProps } from '@/types/navigation';

export function OnboardingScreen({ navigation }: OnboardingScreenProps) {
  const { width } = useWindowDimensions();
  const listRef = useRef<FlatList<(typeof copy.onboarding.slides)[number]>>(null);
  const [index, setIndex] = useState(0);
  const completeOnboarding = useOnboardingStore((s) => s.completeOnboarding);

  const finish = async () => {
    await completeOnboarding();
    navigation.replace(ROUTES.Auth);
  };

  const handleContinue = async () => {
    if (index < copy.onboarding.slides.length - 1) {
      listRef.current?.scrollToIndex({ index: index + 1, animated: true });
      return;
    }
    await finish();
  };

  const handleBack = () => {
    if (index > 0) {
      listRef.current?.scrollToIndex({ index: index - 1, animated: true });
      return;
    }

    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  return (
    <ScreenContainer>
      <View style={styles.header}>
        {index > 0 || navigation.canGoBack() ? (
          <TextButton label={copy.common.back} onPress={handleBack} />
        ) : (
          <View style={styles.headerSpacer} />
        )}
        <BrandWordmark size="sm" />
        <TextButton label={copy.onboarding.skip} onPress={() => void finish()} />
      </View>
      <FlatList
        ref={listRef}
        data={[...copy.onboarding.slides]}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.title}
        onMomentumScrollEnd={(event) => {
          setIndex(Math.round(event.nativeEvent.contentOffset.x / width));
        }}
        renderItem={({ item }) => (
          <OnboardingSlide
            title={item.title}
            description={item.body}
            style={{ width: width - spacing.lg * 2 }}
          />
        )}
      />
      <PrimaryButton
        label={
          index === copy.onboarding.slides.length - 1
            ? copy.onboarding.getStarted
            : copy.onboarding.continue
        }
        onPress={() => void handleContinue()}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  headerSpacer: {
    width: spacing['3xl'],
  },
  skip: {
    ...textStyles.label,
  },
});
