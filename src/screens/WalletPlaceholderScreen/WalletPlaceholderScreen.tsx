import {
  AnimationPlaceholder,
  ContentColumn,
  PrimaryButton,
  ScreenContainer,
  ScreenHeader,
  SecondaryButton,
} from '@/components';
import { copy, formatCopy } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import { screenLayoutStyles } from '@/constants/screenLayout';
import type { WalletPlaceholderScreenProps } from '@/types/navigation';

export function WalletPlaceholderScreen({ navigation }: WalletPlaceholderScreenProps) {
  const goToProfile = () => {
    navigation.navigate(ROUTES.Profile);
  };

  return (
    <ScreenContainer scrollable padded={false}>
      <ScreenHeader onBack={() => navigation.goBack()} />
      <ContentColumn style={screenLayoutStyles.contentColumn}>
        <AnimationPlaceholder
          icon="📱"
          title={copy.tickets.wallet.placeholder.title}
          description={formatCopy(copy.tickets.wallet.placeholder.description, {
            brandName: copy.brand.name,
          })}
          footnote={copy.tickets.wallet.productionAlert}
        />
        <PrimaryButton
          label={copy.tickets.wallet.placeholder.backToTicket}
          onPress={() => navigation.goBack()}
        />
        <SecondaryButton
          label={copy.tickets.wallet.placeholder.continueToTickets}
          onPress={goToProfile}
        />
      </ContentColumn>
    </ScreenContainer>
  );
}
