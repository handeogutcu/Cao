import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';

type LocationSectionProps = {
  locationName: string;
  address?: string;
  city: string;
  addressHidden?: boolean;
  style?: ViewStyle;
};

export function LocationSection({
  locationName,
  address,
  city,
  addressHidden = false,
  style,
}: LocationSectionProps) {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.label}>{copy.eventDetail.location.label}</Text>
      <Text style={styles.locationName}>{locationName}</Text>
      <Text style={styles.city}>{city}</Text>
      {addressHidden ? (
        <Text style={styles.hidden}>{copy.eventDetail.location.lockedMessage}</Text>
      ) : address ? (
        <Text style={styles.address}>{address}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing.md,
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.borderRadius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
  },
  label: {
    ...theme.textStyles.label,
  },
  locationName: {
    ...theme.textStyles.sectionHeader,
  },
  city: {
    ...theme.textStyles.body,
    color: theme.colors.textSecondary,
  },
  address: {
    ...theme.textStyles.caption,
    color: theme.colors.textSecondary,
  },
  hidden: {
    ...theme.textStyles.caption,
    color: theme.colors.pending,
    fontStyle: 'italic',
  },
});
