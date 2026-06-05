import { Alert, StyleSheet, Text, View } from 'react-native';
import { format, parseISO } from 'date-fns';

import {
  BillingHistoryRow,
  CurrentPlanBanner,
  EmptyState,
  LoadingState,
  PaymentMethodPlaceholder,
  ProfileSection,
  ScreenContainer,
  ScreenHeader,
} from '@/components';
import { copy } from '@/constants/copy';
import { monthlyUnlimited } from '@/data/mockPlans';
import { theme } from '@/constants/theme';
import { useSubscription } from '@/hooks/useSubscription';
import { HostPlanId } from '@/types/enums';
import type { BillingScreenProps } from '@/types/navigation';

function getPlanName(planId: HostPlanId | null | undefined): string {
  if (planId === HostPlanId.MonthlyUnlimited) {
    return monthlyUnlimited.name;
  }

  if (planId === HostPlanId.YearlyUnlimited) {
    return 'Yearly Unlimited';
  }

  return copy.profile.plan.noPlan;
}

export function BillingScreen({ navigation }: BillingScreenProps) {
  const { subscription, billingHistory, isLoading } = useSubscription();

  if (isLoading) {
    return (
      <ScreenContainer>
        <LoadingState message={copy.common.loading} />
      </ScreenContainer>
    );
  }

  const nextBillingDate = subscription?.currentPeriodEnd
    ? format(parseISO(subscription.currentPeriodEnd), 'MMM d, yyyy')
    : copy.profile.billingScreen.nextBillingPlaceholder;

  return (
    <ScreenContainer scrollable>
      <ScreenHeader title={copy.profile.billingScreen.title} onBack={() => navigation.goBack()} />

      {subscription ? (
        <CurrentPlanBanner
          subscription={subscription}
          planName={getPlanName(subscription.planId)}
          style={styles.block}
        />
      ) : null}

      <ProfileSection title={copy.profile.billingScreen.nextBilling}>
        <View style={styles.placeholderCard}>
          <Text style={styles.placeholderValue}>{nextBillingDate}</Text>
        </View>
      </ProfileSection>

      <ProfileSection title={copy.profile.billingScreen.paymentMethod}>
        <PaymentMethodPlaceholder
          onPress={() => {
            Alert.alert(
              copy.profile.billingScreen.paymentMethod,
              copy.navigation.paymentMethodPlaceholder,
            );
          }}
        />
      </ProfileSection>

      <ProfileSection title={copy.profile.billingScreen.history}>
        {billingHistory.length === 0 ? (
          <EmptyState
            compact
            title={copy.emptyStates.noBillingHistory.title}
            description={copy.emptyStates.noBillingHistory.description}
          />
        ) : (
          billingHistory.map((record) => (
            <BillingHistoryRow
              key={record.id}
              record={record}
              onPress={() => {
                Alert.alert(record.description, copy.navigation.invoicePlaceholder);
              }}
            />
          ))
        )}
      </ProfileSection>
      <View style={styles.bottomSpacer} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  block: {
    marginBottom: theme.spacing.lg,
  },
  placeholderCard: {
    gap: theme.spacing.xs,
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.borderRadius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
  },
  placeholderValue: {
    ...theme.textStyles.bodyStrong,
  },
  bottomSpacer: {
    height: theme.layout.bottomSpacer,
  },
});
