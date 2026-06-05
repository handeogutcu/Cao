import { Alert, StyleSheet, Text } from 'react-native';

import {
  AnimationPlaceholder,
  PrimaryButton,
  ScreenContainer,
  ScreenHeader,
  SecondaryButton,
  TextButton,
} from '@/components';
import { copy } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import { theme } from '@/constants/theme';
import { getEventById } from '@/data/mockEvents';
import type { EditEventScreenProps } from '@/types/navigation';

export function EditEventScreen({ navigation, route }: EditEventScreenProps) {
  const { eventId } = route.params;
  const event = getEventById(eventId);

  const saveChanges = () => {
    Alert.alert(copy.create.edit.title, copy.navigation.editEventSavePlaceholder, [
      {
        text: copy.common.continue,
        onPress: () => {
          navigation.getParent()?.navigate(ROUTES.ProfileTab, { screen: ROUTES.MyEvents });
        },
      },
    ]);
  };

  const deleteEvent = () => {
    Alert.alert(copy.navigation.deleteEventTitle, copy.navigation.deleteEventMessage, [
      { text: copy.common.cancel, style: 'cancel' },
      {
        text: copy.common.delete,
        style: 'destructive',
        onPress: () => {
          navigation.getParent()?.navigate(ROUTES.ProfileTab, { screen: ROUTES.MyEvents });
        },
      },
    ]);
  };

  return (
    <ScreenContainer scrollable>
      <ScreenHeader title={copy.create.edit.title} onBack={() => navigation.goBack()} />
      {event ? <Text style={styles.eventTitle}>{event.title}</Text> : null}
      <AnimationPlaceholder
        icon="✎"
        title={copy.create.edit.title}
        description={copy.editEvent.comingSoon}
        footnote={copy.polish.animationFootnote}
      />
      <PrimaryButton label={copy.common.save} onPress={saveChanges} />
      <SecondaryButton label={copy.common.delete} onPress={deleteEvent} />
      <TextButton label={copy.common.cancel} onPress={() => navigation.goBack()} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  eventTitle: {
    ...theme.textStyles.body,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.md,
  },
});
