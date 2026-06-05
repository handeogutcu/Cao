import { StyleSheet, View, ViewStyle } from 'react-native';

import { theme } from '@/constants/theme';

import { PrimaryButton } from './PrimaryButton';
import { SaveEventButton } from './SaveEventButton';

type StickyEventCTAProps = {
  label: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  eventId?: string;
  eventTitle?: string;
  style?: ViewStyle;
};

export function StickyEventCTA({
  label,
  onPress,
  loading = false,
  disabled = false,
  eventId,
  eventTitle,
  style,
}: StickyEventCTAProps) {
  const showSave = eventId != null && eventTitle != null;

  return (
    <View style={[styles.container, style]}>
      <View style={styles.row}>
        <PrimaryButton
          disabled={disabled}
          label={label}
          loading={loading}
          onPress={onPress}
          style={showSave ? styles.primaryWithSave : styles.button}
        />
        {showSave ? (
          <SaveEventButton eventId={eventId} eventTitle={eventTitle} style={styles.saveButton} />
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: theme.layout.bottomCTAHeight,
    paddingHorizontal: theme.layout.screenPaddingHorizontal,
    paddingVertical: theme.spacing.lg,
    backgroundColor: theme.colors.surfaceGlass,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.border,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  button: {
    flex: 1,
  },
  primaryWithSave: {
    flex: 1,
  },
  saveButton: {
    flexShrink: 0,
  },
});
