import { StyleSheet } from 'react-native';

import {
  AnimationPlaceholder,
  PrimaryButton,
  ScreenContainer,
  ScreenHeader,
  SecondaryButton,
} from '@/components';
import { copy, formatCopy } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import { theme } from '@/constants/theme';
import type { WalletPlaceholderScreenProps } from '@/types/navigation';

export function WalletPlaceholderScreen({ navigation }: WalletPlaceholderScreenProps) {
  const goToTickets = () => {
    navigation.navigate(ROUTES.Tickets);
  };

  return (
    <ScreenContainer scrollable>
      <ScreenHeader onBack={() => navigation.goBack()} />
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
        style={styles.button}
      />
      <SecondaryButton
        label={copy.tickets.wallet.placeholder.continueToTickets}
        onPress={goToTickets}
        style={styles.button}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  button: {
    marginTop: theme.spacing.lg,
  },
});
