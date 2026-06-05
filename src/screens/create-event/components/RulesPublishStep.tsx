import { Text, View } from 'react-native';

import { Input, ToggleField } from '@/components';
import { copy } from '@/constants/copy';
import type { CreateEventForm } from '@/types/models';

import { createEventStepStyles } from './createEventStepStyles';

type RulesPublishStepProps = {
  form: CreateEventForm;
  fieldErrors: Partial<Record<keyof CreateEventForm | 'tagsInput', string>>;
  onUpdateField: <K extends keyof CreateEventForm>(key: K, value: CreateEventForm[K]) => void;
};

export function RulesPublishStep({ form, fieldErrors, onUpdateField }: RulesPublishStepProps) {
  return (
    <View style={createEventStepStyles.stepContent}>
      <Text style={createEventStepStyles.stepSubtitle}>{copy.create.wizard.rules.subtitle}</Text>
      <Input
        error={fieldErrors.capacity}
        keyboardType="number-pad"
        label={copy.create.wizard.rules.capacityLabel}
        placeholder={copy.create.wizard.rules.capacityPlaceholder}
        value={String(form.capacity)}
        onChangeText={(value) => {
          const parsed = Number.parseInt(value, 10);
          onUpdateField('capacity', Number.isFinite(parsed) ? parsed : 0);
        }}
      />
      <ToggleField
        description={copy.create.wizard.rules.approvalRequiredHint}
        label={copy.create.wizard.rules.approvalRequired}
        value={form.approvalRequired}
        onValueChange={(value) => onUpdateField('approvalRequired', value)}
      />
      <ToggleField
        description={copy.create.wizard.rules.reEntryAllowedHint}
        label={copy.create.wizard.rules.reEntryAllowed}
        value={form.reEntryAllowed}
        onValueChange={(value) => onUpdateField('reEntryAllowed', value)}
      />
      <Input
        label={copy.create.wizard.rules.guestNoteLabel}
        multiline
        numberOfLines={3}
        placeholder={copy.create.wizard.rules.guestNotePlaceholder}
        style={createEventStepStyles.multilineInput}
        value={form.guestNote ?? ''}
        onChangeText={(value) => onUpdateField('guestNote', value)}
      />
    </View>
  );
}
