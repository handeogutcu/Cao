import { format, parseISO } from 'date-fns';
import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { theme } from '@/constants/theme';
import type { MockBillingRecord } from '@/types/models';
import { BillingRecordStatus } from '@/types/enums';

type BillingHistoryRowProps = {
  record: MockBillingRecord;
  onPress?: () => void;
  style?: ViewStyle;
};

const STATUS_COLORS: Record<BillingRecordStatus, string> = {
  [BillingRecordStatus.Paid]: theme.colors.success,
  [BillingRecordStatus.Pending]: theme.colors.pending,
  [BillingRecordStatus.Failed]: theme.colors.error,
};

export function BillingHistoryRow({ record, onPress, style }: BillingHistoryRowProps) {
  const formattedDate = format(parseISO(record.date), 'MMM d, yyyy');
  const formattedAmount = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: record.currency,
  }).format(record.amount);

  const content = (
    <>
      <View style={styles.body}>
        <Text style={styles.description}>{record.description}</Text>
        <Text style={styles.date}>{formattedDate}</Text>
      </View>
      <View style={styles.right}>
        <Text style={styles.amount}>{formattedAmount}</Text>
        <Text style={[styles.status, { color: STATUS_COLORS[record.status] }]}>
          {record.status}
        </Text>
      </View>
    </>
  );

  if (!onPress) {
    return <View style={[styles.row, style]}>{content}</View>;
  }

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed, style]}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing.lg,
    paddingVertical: theme.spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.border,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
  body: {
    flex: 1,
    gap: theme.spacing.xs,
  },
  description: {
    ...theme.textStyles.bodyStrong,
  },
  date: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
  },
  right: {
    alignItems: 'flex-end',
    gap: theme.spacing.xs,
  },
  amount: {
    ...theme.textStyles.bodyStrong,
    color: theme.colors.textPrimary,
  },
  status: {
    ...theme.textStyles.caption,
    textTransform: 'capitalize',
    fontWeight: theme.typography.weights.semibold,
  },
});
