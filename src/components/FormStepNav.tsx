import { StyleSheet, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';

import { PrimaryButton } from './PrimaryButton';
import { SecondaryButton } from './SecondaryButton';
import { TextButton } from './TextButton';

type FormStepNavProps = {
  onBack?: () => void;
  onNext?: () => void;
  onSkip?: () => void;
  backLabel?: string;
  nextLabel?: string;
  skipLabel?: string;
  nextLoading?: boolean;
  nextDisabled?: boolean;
  showBack?: boolean;
  style?: ViewStyle;
};

export function FormStepNav({
  onBack,
  onNext,
  onSkip,
  backLabel = copy.create.form.back,
  nextLabel = copy.create.form.next,
  skipLabel = copy.create.form.skip,
  nextLoading = false,
  nextDisabled = false,
  showBack = true,
  style,
}: FormStepNavProps) {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.left}>
        {showBack && onBack ? (
          <SecondaryButton label={backLabel} onPress={onBack} style={styles.backButton} />
        ) : onSkip ? (
          <TextButton label={skipLabel} onPress={onSkip} />
        ) : null}
      </View>
      {onNext ? (
        <PrimaryButton
          disabled={nextDisabled}
          label={nextLabel}
          loading={nextLoading}
          onPress={onNext}
          style={styles.nextButton}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing.md,
    paddingVertical: theme.spacing.lg,
  },
  left: {
    flex: 1,
  },
  backButton: {
    alignSelf: 'flex-start',
  },
  nextButton: {
    flex: 1,
  },
});
