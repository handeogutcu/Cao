import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';

type ApprovalNoticeProps = {
  message?: string;
  style?: ViewStyle;
};

export function ApprovalNotice({
  message = copy.eventDetail.approvalNotice,
  style,
}: ApprovalNoticeProps) {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.icon}>!</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: theme.spacing.md,
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.accentMuted,
    borderRadius: theme.borderRadius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.borderAccent,
  },
  icon: {
    ...theme.textStyles.bodyStrong,
    color: theme.colors.accent,
    width: theme.layout.iconSize.sm,
    textAlign: 'center',
  },
  message: {
    ...theme.textStyles.body,
    flex: 1,
    color: theme.colors.textPrimary,
  },
});
