import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy, formatCopy } from '@/constants/copy';
import { theme } from '@/constants/theme';

type EventRulesSectionProps = {
  dressCode?: string;
  ageLimit?: number;
  reEntryAllowed?: boolean;
  style?: ViewStyle;
};

export function EventRulesSection({
  dressCode,
  ageLimit,
  reEntryAllowed = false,
  style,
}: EventRulesSectionProps) {
  const rules: string[] = [];

  if (dressCode) {
    rules.push(formatCopy(copy.eventDetail.rules.dressCode, { dressCode }));
  }
  if (ageLimit) {
    rules.push(formatCopy(copy.eventDetail.rules.ageLimit, { ageLimit }));
  }
  rules.push(
    reEntryAllowed ? copy.eventDetail.rules.reEntryAllowed : copy.eventDetail.rules.noReEntry,
  );

  return (
    <View style={[styles.container, style]}>
      <Text style={styles.label}>{copy.eventDetail.rules.label}</Text>
      {rules.map((rule) => (
        <View key={rule} style={styles.ruleRow}>
          <Text style={styles.bullet}>•</Text>
          <Text style={styles.rule}>{rule}</Text>
        </View>
      ))}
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
  ruleRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
    alignItems: 'flex-start',
  },
  bullet: {
    ...theme.textStyles.body,
    color: theme.colors.accent,
  },
  rule: {
    ...theme.textStyles.body,
    flex: 1,
  },
});
