import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';
import type { MockSubscription } from '@/types/models';
import { SubscriptionStatus } from '@/types/enums';

type CurrentPlanBannerProps = {
  subscription: MockSubscription;
  planName?: string;
  style?: ViewStyle;
};

const STATUS_LABELS: Record<SubscriptionStatus, string> = {
  [SubscriptionStatus.Active]: copy.profile.plan.active,
  [SubscriptionStatus.Cancelled]: copy.profile.plan.cancelled,
  [SubscriptionStatus.PastDue]: copy.profile.plan.pastDue,
  [SubscriptionStatus.None]: copy.profile.plan.noPlan,
};

const STATUS_COLORS: Record<SubscriptionStatus, string> = {
  [SubscriptionStatus.Active]: theme.colors.success,
  [SubscriptionStatus.Cancelled]: theme.colors.textMuted,
  [SubscriptionStatus.PastDue]: theme.colors.warning,
  [SubscriptionStatus.None]: theme.colors.textMuted,
};

export function CurrentPlanBanner({ subscription, planName, style }: CurrentPlanBannerProps) {
  return (
    <View style={[styles.banner, style]}>
      <View style={styles.textWrap}>
        <Text style={styles.label}>{copy.profile.plan.current}</Text>
        <Text style={styles.plan}>{planName ?? subscription.planId ?? copy.profile.plan.none}</Text>
      </View>
      <Text style={[styles.status, { color: STATUS_COLORS[subscription.status] }]}>
        {STATUS_LABELS[subscription.status]}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.borderRadius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.borderAccent,
  },
  textWrap: {
    gap: theme.spacing.xs,
  },
  label: {
    ...theme.textStyles.label,
  },
  plan: {
    ...theme.textStyles.bodyStrong,
    textTransform: 'capitalize',
  },
  status: {
    ...theme.textStyles.caption,
    fontWeight: theme.typography.weights.semibold,
  },
});
