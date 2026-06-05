import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Switch, Text, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { premiumColors, premiumLayout, premiumShadow } from '@/constants/premiumTheme';

type SettingsRowProps = {
  label: string;
  onPress: () => void;
  style?: ViewStyle;
};

export function SettingsRow({ label, onPress, style }: SettingsRowProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed, style]}
    >
      <Text style={styles.label}>{label}</Text>
      <Ionicons color={premiumColors.textMuted} name="chevron-forward" size={18} />
    </Pressable>
  );
}

type SettingsToggleRowProps = {
  label: string;
  description?: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
  style?: ViewStyle;
};

export function SettingsToggleRow({
  label,
  description,
  value,
  onValueChange,
  style,
}: SettingsToggleRowProps) {
  return (
    <View style={[styles.toggleRow, style]}>
      <View style={styles.toggleCopy}>
        <Text style={styles.label}>{label}</Text>
        {description ? <Text style={styles.description}>{description}</Text> : null}
      </View>
      <Switch
        trackColor={{ false: premiumColors.chipBg, true: premiumColors.accentMuted }}
        thumbColor={value ? premiumColors.accent : premiumColors.textMuted}
        value={value}
        onValueChange={onValueChange}
      />
    </View>
  );
}

type SettingsSectionProps = {
  items: { id: string; label: string; onPress: () => void }[];
  style?: ViewStyle;
};

export function SettingsSection({ items, style }: SettingsSectionProps) {
  return (
    <View style={[styles.section, style]}>
      <Text style={styles.sectionLabel}>{copy.profile.settings.title}</Text>
      <View style={styles.list}>
        {items.map((item) => (
          <SettingsRow key={item.id} label={item.label} onPress={item.onPress} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: premiumLayout.rowGap,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: premiumColors.textMuted,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  list: {
    gap: premiumLayout.rowGap,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: premiumLayout.pillHeight,
    paddingHorizontal: premiumLayout.screenPadding,
    backgroundColor: premiumColors.surfaceGlass,
    borderRadius: premiumLayout.cardRadius,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: premiumColors.borderGlass,
    ...premiumShadow.card,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: premiumColors.textPrimary,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: premiumLayout.rowGap,
    minHeight: premiumLayout.pillHeight,
    paddingHorizontal: premiumLayout.screenPadding,
    paddingVertical: premiumLayout.rowGap,
    backgroundColor: premiumColors.surfaceGlass,
    borderRadius: premiumLayout.cardRadius,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: premiumColors.borderGlass,
    ...premiumShadow.card,
  },
  toggleCopy: {
    flex: 1,
    gap: 4,
  },
  description: {
    fontSize: 13,
    color: premiumColors.textMuted,
    lineHeight: 18,
  },
  pressed: {
    opacity: 0.88,
  },
});
