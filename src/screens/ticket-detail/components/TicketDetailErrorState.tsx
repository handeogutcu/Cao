import { Text } from 'react-native';

import { ContentColumn, ScreenContainer, ScreenHeader, TextButton } from '@/components';
import { copy } from '@/constants/copy';
import { screenLayoutStyles } from '@/constants/screenLayout';
import { textStyles } from '@/constants/theme';

type TicketDetailErrorStateProps = {
  onBack: () => void;
};

export function TicketDetailErrorState({ onBack }: TicketDetailErrorStateProps) {
  return (
    <ScreenContainer scrollable padded={false}>
      <ScreenHeader onBack={onBack} />
      <ContentColumn style={screenLayoutStyles.contentColumn}>
        <Text style={textStyles.titleL}>{copy.tickets.detail.notFound}</Text>
        <TextButton label={copy.common.goBack} onPress={onBack} />
      </ContentColumn>
    </ScreenContainer>
  );
}
