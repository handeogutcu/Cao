import { Text } from 'react-native';

import { ContentColumn, ScreenContainer, ScreenHeader, TextButton } from '@/components';
import { copy } from '@/constants/copy';
import { screenLayoutStyles } from '@/constants/screenLayout';
import { textStyles } from '@/constants/theme';

type EventDetailErrorStateProps = {
  error?: string | null;
  onBack: () => void;
};

export function EventDetailErrorState({ error, onBack }: EventDetailErrorStateProps) {
  return (
    <ScreenContainer padded={false}>
      <ScreenHeader onBack={onBack} />
      <ContentColumn style={screenLayoutStyles.contentColumn}>
        <Text style={textStyles.titleXL}>{copy.eventDetail.unavailable.title}</Text>
        <Text style={textStyles.body}>{error ?? copy.eventDetail.unavailable.description}</Text>
        <TextButton label={copy.common.goBack} onPress={onBack} />
      </ContentColumn>
    </ScreenContainer>
  );
}
