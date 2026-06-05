import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ContentColumn, FormStepNav, PrimaryButton, SecondaryButton } from '@/components';
import { copy } from '@/constants/copy';
import { screenLayoutStyles } from '@/constants/screenLayout';
import { theme } from '@/constants/theme';

import { createEventScreenStyles } from './createEventStepStyles';

type CreateEventFooterProps = {
  isLastStep: boolean;
  step: number;
  isSubmitting: boolean;
  mode?: 'create' | 'edit';
  onBack: () => void;
  onNext: () => void;
  onSaveDraft: () => void;
  onPublish: () => void;
  onDelete?: () => void;
};

export function CreateEventFooter({
  isLastStep,
  step,
  isSubmitting,
  mode = 'create',
  onBack,
  onNext,
  onSaveDraft,
  onPublish,
  onDelete,
}: CreateEventFooterProps) {
  if (isLastStep && mode === 'edit') {
    return (
      <View style={[createEventScreenStyles.footerShell, createEventScreenStyles.footer]}>
        <ContentColumn style={screenLayoutStyles.contentColumn}>
          <SecondaryButton
            disabled={isSubmitting}
            label={copy.create.form.back}
            onPress={onBack}
          />
          <PrimaryButton
            label={copy.create.form.saveChanges}
            loading={isSubmitting}
            onPress={onPublish}
          />
          {onDelete ? (
            <Pressable
              accessibilityRole="button"
              disabled={isSubmitting}
              onPress={onDelete}
              style={({ pressed }) => [
                styles.deleteButton,
                isSubmitting && styles.deleteDisabled,
                pressed && !isSubmitting && styles.deletePressed,
              ]}
            >
              <Text style={styles.deleteLabel}>{copy.create.edit.deleteEvent}</Text>
            </Pressable>
          ) : null}
        </ContentColumn>
      </View>
    );
  }

  if (isLastStep) {
    return (
      <View style={[createEventScreenStyles.footerShell, createEventScreenStyles.footer]}>
        <ContentColumn style={screenLayoutStyles.contentColumn}>
          <SecondaryButton label={copy.create.form.back} onPress={onBack} />
          <View style={createEventScreenStyles.publishActions}>
            <SecondaryButton label={copy.create.form.saveDraft} onPress={onSaveDraft} />
            <PrimaryButton
              label={copy.create.form.publish}
              loading={isSubmitting}
              onPress={onPublish}
            />
          </View>
        </ContentColumn>
      </View>
    );
  }

  return (
    <View style={createEventScreenStyles.footerShell}>
      <ContentColumn style={screenLayoutStyles.contentColumn}>
        <FormStepNav
          nextDisabled={false}
          showBack={step > 0}
          style={createEventScreenStyles.stepNav}
          onBack={step > 0 ? onBack : undefined}
          onNext={onNext}
        />
      </ContentColumn>
    </View>
  );
}

const styles = StyleSheet.create({
  deleteButton: {
    minHeight: theme.layout.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.sm,
  },
  deleteDisabled: {
    opacity: theme.opacity.disabled,
  },
  deletePressed: {
    opacity: theme.opacity.pressed,
  },
  deleteLabel: {
    ...theme.textStyles.bodyStrong,
    color: theme.colors.error,
  },
});
