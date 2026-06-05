import { View } from 'react-native';

import { PrimaryButton, SecondaryButton } from '@/components';
import { copy } from '@/constants/copy';

import { ticketDetailStyles } from './ticketDetailStyles';

type TicketDetailActionsProps = {
  onOpenInMaps: () => void;
  onShareInvite: () => void;
  onAddWallet: () => void;
};

export function TicketDetailActions({
  onOpenInMaps,
  onShareInvite,
  onAddWallet,
}: TicketDetailActionsProps) {
  return (
    <View style={ticketDetailStyles.actions}>
      <PrimaryButton label={copy.tickets.detail.openInMaps} onPress={onOpenInMaps} />
      <View style={ticketDetailStyles.actionRow}>
        <SecondaryButton
          label={copy.tickets.detail.shareInvite}
          onPress={onShareInvite}
          style={ticketDetailStyles.actionHalf}
        />
        <SecondaryButton
          label={copy.tickets.detail.addAppleWallet}
          onPress={onAddWallet}
          style={ticketDetailStyles.actionHalf}
        />
      </View>
    </View>
  );
}
