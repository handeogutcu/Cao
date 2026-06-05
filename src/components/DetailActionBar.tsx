import { StyleSheet, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';

import { SaveEventButton } from './SaveEventButton';
import { SecondaryButton } from './SecondaryButton';

type DetailActionBarProps = {
  eventId: string;
  eventTitle: string;
  shareLabel?: string;
  onShare?: () => void;
  style?: ViewStyle;
};

export function DetailActionBar({
  eventId,
  eventTitle,
  shareLabel = copy.common.share,
  onShare,
  style,
}: DetailActionBarProps) {
  return (
    <View style={[styles.container, style]}>
      <SaveEventButton eventId={eventId} eventTitle={eventTitle} />
      {onShare ? (
        <SecondaryButton label={shareLabel} onPress={onShare} style={styles.shareButton} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
    paddingVertical: theme.spacing.md,
  },
  shareButton: {
    flex: 1,
  },
});
