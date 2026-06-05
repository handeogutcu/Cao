import { Alert, Share, StyleSheet, Text } from 'react-native';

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
import { theme } from '@/constants/theme';
import { getEventById } from '@/data/mockEvents';
import type { InviteScreenProps } from '@/types/navigation';

export function InviteScreen({ navigation, route }: InviteScreenProps) {
  const { eventId } = route.params;
  const event = getEventById(eventId);
  const inviteUrl = `${copy.helpers.inviteUrl}/${eventId}`;

  const copyInviteLink = () => {
    Alert.alert(
      copy.common.copyLink,
      formatCopy(copy.navigation.copyInviteFallback, { url: inviteUrl }),
    );
  };

  const shareInvite = async () => {
    if (!event) {
      return;
    }

    await Share.share({
      message: formatCopy(copy.eventDetail.shareMessage, {
        eventTitle: event.title,
        brandName: copy.brand.name,
        url: inviteUrl,
      }),
      title: event.title,
    });
  };

  return (
    <ScreenContainer scrollable padded={false}>
      <ScreenHeader title={copy.invite.title} onBack={() => navigation.goBack()} />
      <ContentColumn style={screenLayoutStyles.contentColumn}>
        <AnimationPlaceholder
          icon="✉"
          title={copy.invite.title}
          description={copy.invite.description}
          footnote={copy.invite.comingSoon}
        />
        {event ? <Text style={styles.eventTitle}>{event.title}</Text> : null}
        <PrimaryButton label={copy.common.copyLink} onPress={copyInviteLink} />
        <SecondaryButton label={copy.common.shareInvite} onPress={() => void shareInvite()} />
      </ContentColumn>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  eventTitle: {
    ...theme.textStyles.bodyStrong,
    textAlign: 'center',
    marginBottom: theme.spacing.lg,
  },
});
