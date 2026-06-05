import { ContentColumn, LoadingState, ScreenContainer, ScreenHeader } from '@/components';
import { copy } from '@/constants/copy';
import { screenLayoutStyles } from '@/constants/screenLayout';

type EventDetailLoadingStateProps = {
  onBack: () => void;
};

export function EventDetailLoadingState({ onBack }: EventDetailLoadingStateProps) {
  return (
    <ScreenContainer padded={false}>
      <ScreenHeader onBack={onBack} />
      <ContentColumn style={screenLayoutStyles.contentColumn}>
        <LoadingState message={copy.eventDetail.loading} />
      </ContentColumn>
    </ScreenContainer>
  );
}
