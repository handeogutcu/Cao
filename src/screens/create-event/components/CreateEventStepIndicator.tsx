import { Text, View } from 'react-native';

import { StepProgressBar, TextButton } from '@/components';
import { copy } from '@/constants/copy';
import { textStyles } from '@/constants/theme';

import { createEventScreenStyles } from './createEventStepStyles';

type CreateEventStepIndicatorProps = {
  step: number;
  stepTitle: string;
  totalSteps: number;
  title?: string;
  onCancel: () => void;
};

export function CreateEventStepIndicator({
  step,
  stepTitle,
  totalSteps,
  title = copy.create.screen.title,
  onCancel,
}: CreateEventStepIndicatorProps) {
  return (
    <View style={createEventScreenStyles.header}>
      <View style={createEventScreenStyles.headerTop}>
        <Text style={textStyles.titleL}>{title}</Text>
        <TextButton label={copy.common.cancel} onPress={onCancel} />
      </View>
      <Text style={createEventScreenStyles.stepTitle}>{stepTitle}</Text>
      <StepProgressBar currentStep={step} totalSteps={totalSteps} />
    </View>
  );
}
