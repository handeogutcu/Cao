import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import {
  CurrentPlanBanner,
  LoadingState,
  PrimaryButton,
  ScreenContainer,
  ScreenHeader,
  SecondaryButton,
  SubscriptionPlanCard,
} from '@/components';
import { copy } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import { theme } from '@/constants/theme';
import { useSubscription } from '@/hooks/useSubscription';
import { HostPlanId } from '@/types/enums';
import type { SubscriptionScreenProps } from '@/types/navigation';

export function SubscriptionScreen({ navigation }: SubscriptionScreenProps) {
  const { subscription, plans, isLoading } = useSubscription();
  const [selectedPlanId, setSelectedPlanId] = useState<HostPlanId | null>(
    subscription?.planId ?? HostPlanId.YearlyUnlimited,
  );

  const openBilling = () => {
    navigation.navigate(ROUTES.Billing);
  };

  const handleUpgrade = () => {
    openBilling();
  };

  if (isLoading) {
    return (
      <ScreenContainer>
        <LoadingState message={copy.common.loading} />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer scrollable>
      <ScreenHeader title={copy.profile.subscriptionScreen.title} onBack={() => navigation.goBack()} />
      <Text style={styles.subtitle}>{copy.profile.subscriptionScreen.subtitle}</Text>

      {subscription ? (
        <CurrentPlanBanner
          subscription={subscription}
          style={styles.block}
        />
      ) : null}

      <View style={styles.plans}>
        {plans.map((plan) => (
          <SubscriptionPlanCard
            key={plan.id}
            plan={plan}
            selected={selectedPlanId === plan.id}
            onSelect={() => {
              setSelectedPlanId(plan.id);
              openBilling();
            }}
          />
        ))}
      </View>

      <PrimaryButton
        label={copy.common.upgrade}
        onPress={handleUpgrade}
        style={styles.upgradeButton}
      />
      <SecondaryButton label={copy.common.managePlan} onPress={openBilling} />
      <View style={styles.bottomSpacer} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  subtitle: {
    ...theme.textStyles.body,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.sm,
    marginBottom: theme.spacing.lg,
  },
  block: {
    marginBottom: theme.spacing.lg,
  },
  plans: {
    gap: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
  },
  upgradeButton: {
    marginBottom: theme.spacing.lg,
  },
  bottomSpacer: {
    height: theme.layout.bottomSpacer,
  },
});
