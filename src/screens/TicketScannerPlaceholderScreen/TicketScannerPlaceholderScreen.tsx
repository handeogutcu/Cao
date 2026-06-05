import { Alert, StyleSheet, Text } from 'react-native';

import {
  AnimationPlaceholder,
  ContentColumn,
  PrimaryButton,
  ScreenContainer,
  ScreenHeader,
  SecondaryButton,
} from '@/components';
import { copy } from '@/constants/copy';
import { screenLayoutStyles } from '@/constants/screenLayout';
import { getEventById } from '@/data/mockEvents';
import { theme } from '@/constants/theme';
import type { TicketScannerPlaceholderScreenProps } from '@/types/navigation';

export function TicketScannerPlaceholderScreen({
  navigation,
  route,
}: TicketScannerPlaceholderScreenProps) {
  const { eventId } = route.params;
  const event = getEventById(eventId);

  return (
    <ScreenContainer scrollable padded={false}>
      <ScreenHeader title={copy.profile.ticketScanner.title} onBack={() => navigation.goBack()} />
      <ContentColumn style={screenLayoutStyles.contentColumn}>
        <AnimationPlaceholder
          icon="▣"
          title={copy.profile.ticketScanner.comingSoon}
          description={copy.profile.ticketScanner.description}
          footnote={copy.profile.ticketScanner.placeholder}
        />
        {event ? <Text style={styles.eventTitle}>{event.title}</Text> : null}
        <PrimaryButton
          label={copy.profile.host.scanTickets}
          onPress={() => {
            Alert.alert(copy.profile.ticketScanner.title, copy.navigation.scanQrPlaceholder);
          }}
        />
        <SecondaryButton
          label={copy.profile.guestList.actions.viewTicket}
          onPress={() => {
            Alert.alert(copy.profile.ticketScanner.title, copy.navigation.manualCodePlaceholder);
          }}
        />
      </ContentColumn>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  eventTitle: {
    ...theme.textStyles.body,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
});
