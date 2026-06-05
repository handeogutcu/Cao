import { Text, View } from 'react-native';

import { Input } from '@/components';
import { copy } from '@/constants/copy';
import type { CreateEventForm } from '@/types/models';

import { createEventStepStyles } from './createEventStepStyles';

type BasicInfoStepProps = {
  form: CreateEventForm;
  tagsInput: string;
  fieldErrors: Partial<Record<keyof CreateEventForm | 'tagsInput', string>>;
  onUpdateField: <K extends keyof CreateEventForm>(key: K, value: CreateEventForm[K]) => void;
  onTagsInputChange: (value: string) => void;
};

export function BasicInfoStep({
  form,
  tagsInput,
  fieldErrors,
  onUpdateField,
  onTagsInputChange,
}: BasicInfoStepProps) {
  return (
    <View style={createEventStepStyles.stepContent}>
      <Text style={createEventStepStyles.stepSubtitle}>{copy.create.wizard.details.subtitle}</Text>
      <Input
        error={fieldErrors.title}
        label={copy.create.wizard.details.titleLabel}
        placeholder={copy.create.wizard.details.titlePlaceholder}
        value={form.title}
        onChangeText={(value) => onUpdateField('title', value)}
      />
      <Input
        error={fieldErrors.description}
        label={copy.create.wizard.details.descriptionLabel}
        multiline
        numberOfLines={4}
        placeholder={copy.create.wizard.details.descriptionPlaceholder}
        style={createEventStepStyles.multilineInput}
        value={form.description}
        onChangeText={(value) => onUpdateField('description', value)}
      />
      <View style={createEventStepStyles.coverPlaceholder}>
        <Text style={createEventStepStyles.coverLabel}>{copy.create.wizard.details.coverLabel}</Text>
        <Text style={createEventStepStyles.coverHint}>{copy.create.wizard.details.coverPlaceholder}</Text>
      </View>
      <Input
        label={copy.create.wizard.details.tagsLabel}
        placeholder={copy.create.wizard.details.tagsPlaceholder}
        value={tagsInput}
        onChangeText={onTagsInputChange}
      />
      <Text style={createEventStepStyles.helperText}>{copy.create.wizard.details.tagsHint}</Text>
      <Input
        label={copy.create.wizard.details.dressCodeLabel}
        placeholder={copy.create.wizard.details.dressCodePlaceholder}
        value={form.dressCode}
        onChangeText={(value) => onUpdateField('dressCode', value)}
      />
      <Input
        keyboardType="number-pad"
        label={copy.create.wizard.details.ageLimitLabel}
        placeholder={copy.create.wizard.details.ageLimitPlaceholder}
        value={String(form.ageLimit)}
        onChangeText={(value) => {
          const parsed = Number.parseInt(value, 10);
          onUpdateField('ageLimit', Number.isFinite(parsed) ? parsed : 18);
        }}
      />
    </View>
  );
}
