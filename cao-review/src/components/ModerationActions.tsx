import { StyleSheet, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';

import { PrimaryButton } from './PrimaryButton';
import { SecondaryButton } from './SecondaryButton';

type ModerationActionsProps = {
  onApprove?: () => void;
  onReject?: () => void;
  approveLoading?: boolean;
  rejectLoading?: boolean;
  style?: ViewStyle;
};

export function ModerationActions({
  onApprove,
  onReject,
  approveLoading = false,
  rejectLoading = false,
  style,
}: ModerationActionsProps) {
  return (
    <View style={[styles.container, style]}>
      {onReject ? (
        <SecondaryButton
          label={copy.common.reject}
          loading={rejectLoading}
          onPress={onReject}
          style={styles.button}
        />
      ) : null}
      {onApprove ? (
        <PrimaryButton
          label={copy.common.approve}
          loading={approveLoading}
          onPress={onApprove}
          style={styles.button}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  button: {
    flex: 1,
  },
});
