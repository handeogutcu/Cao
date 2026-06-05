import { Text, View } from 'react-native';

import { Input } from '@/components';
import { copy } from '@/constants/copy';
import type { CreateEventForm } from '@/types/models';

import { createEventStepStyles } from './createEventStepStyles';

type DateLocationStepProps = {
  form: CreateEventForm;
  fieldErrors: Partial<Record<keyof CreateEventForm | 'tagsInput', string>>;
  onUpdateField: <K extends keyof CreateEventForm>(key: K, value: CreateEventForm[K]) => void;
};

export function DateLocationStep({ form, fieldErrors, onUpdateField }: DateLocationStepProps) {
  return (
    <View style={createEventStepStyles.stepContent}>
      <Text style={createEventStepStyles.stepSubtitle}>{copy.create.wizard.schedule.subtitle}</Text>
      <Input
        error={fieldErrors.date}
        label={copy.create.wizard.schedule.dateLabel}
        placeholder={copy.create.wizard.schedule.datePlaceholder}
        value={form.date}
        onChangeText={(value) => onUpdateField('date', value)}
      />
      <Input
        error={fieldErrors.startTime}
        label={copy.create.wizard.schedule.startTimeLabel}
        placeholder={copy.create.wizard.schedule.startTimePlaceholder}
        value={form.startTime}
        onChangeText={(value) => onUpdateField('startTime', value)}
      />
      <Input
        error={fieldErrors.endTime}
        label={copy.create.wizard.schedule.endTimeLabel}
        placeholder={copy.create.wizard.schedule.endTimePlaceholder}
        value={form.endTime}
        onChangeText={(value) => onUpdateField('endTime', value)}
      />
      <Input
        error={fieldErrors.city}
        label={copy.create.wizard.schedule.cityLabel}
        placeholder={copy.create.wizard.schedule.cityPlaceholder}
        value={form.city}
        onChangeText={(value) => onUpdateField('city', value)}
      />
      <Input
        error={fieldErrors.locationName}
        label={copy.create.wizard.schedule.areaLabel}
        placeholder={copy.create.wizard.schedule.areaPlaceholder}
        value={form.locationName}
        onChangeText={(value) => onUpdateField('locationName', value)}
      />
      <Input
        label={copy.create.wizard.schedule.addressLabel}
        placeholder={copy.create.wizard.schedule.addressPlaceholder}
        value={form.address}
        onChangeText={(value) => onUpdateField('address', value)}
      />
      <Text style={createEventStepStyles.helperText}>{copy.create.wizard.schedule.addressHiddenHint}</Text>
    </View>
  );
}
