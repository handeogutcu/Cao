import { ContentColumn, LoadingState, ScreenContainer } from '@/components';
import { copy } from '@/constants/copy';
import { screenLayoutStyles } from '@/constants/screenLayout';

export function TicketDetailLoadingState() {
  return (
    <ScreenContainer padded={false}>
      <ContentColumn style={screenLayoutStyles.contentColumn}>
        <LoadingState message={copy.tickets.loading} />
      </ContentColumn>
    </ScreenContainer>
  );
}
