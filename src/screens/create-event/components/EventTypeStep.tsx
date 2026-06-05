import { Text, View } from 'react-native';

import { SelectableOptionCard, ToggleField } from '@/components';
import { copy } from '@/constants/copy';
import { EventType } from '@/types/enums';

import { createEventStepStyles } from './createEventStepStyles';

type EventTypeStepProps = {
  selectedEventType: EventType;
  feedVisible: boolean;
  onSelectEventType: (eventType: EventType) => void;
  onFeedVisibleChange: (value: boolean) => void;
};

export function EventTypeStep({
  selectedEventType,
  feedVisible,
  onSelectEventType,
  onFeedVisibleChange,
}: EventTypeStepProps) {
  const isInviteOnly = selectedEventType === EventType.InviteOnly;

  return (
    <View style={createEventStepStyles.stepContent}>
      <Text style={createEventStepStyles.stepSubtitle}>{copy.create.wizard.access.subtitle}</Text>
      <SelectableOptionCard
        description={copy.create.wizard.access.open.description}
        selected={selectedEventType === EventType.Free}
        title={copy.create.wizard.access.open.title}
        onPress={() => onSelectEventType(EventType.Free)}
      />
      <SelectableOptionCard
        description={copy.create.wizard.access.inviteOnly.description}
        selected={isInviteOnly}
        title={copy.create.wizard.access.inviteOnly.title}
        onPress={() => onSelectEventType(EventType.InviteOnly)}
      />
      {isInviteOnly ? (
        <View style={createEventStepStyles.stepContent}>
          <Text style={createEventStepStyles.stepSubtitle}>
            {copy.create.wizard.access.feedVisibility.subtitle}
          </Text>
          <SelectableOptionCard
            description={copy.create.wizard.access.feedVisibility.visible.description}
            selected={feedVisible}
            title={copy.create.wizard.access.feedVisibility.visible.title}
            onPress={() => onFeedVisibleChange(true)}
          />
          <SelectableOptionCard
            description={copy.create.wizard.access.feedVisibility.hidden.description}
            selected={!feedVisible}
            title={copy.create.wizard.access.feedVisibility.hidden.title}
            onPress={() => onFeedVisibleChange(false)}
          />
        </View>
      ) : null}
    </View>
  );
}
