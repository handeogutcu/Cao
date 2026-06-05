import { StyleSheet } from 'react-native';

import { borderRadius, colors, layout, spacing, textStyles } from '@/constants/theme';

export const createEventStepStyles = StyleSheet.create({
  stepContent: {
    gap: spacing.xl,
  },
  stepSubtitle: {
    ...textStyles.body,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  multilineInput: {
    minHeight: 96,
    textAlignVertical: 'top',
  },
  coverPlaceholder: {
    borderRadius: borderRadius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    backgroundColor: colors.surfaceElevated,
    padding: spacing.lg,
    gap: spacing.xs,
  },
  coverLabel: {
    ...textStyles.label,
  },
  coverHint: {
    ...textStyles.caption,
    color: colors.textMuted,
  },
  helperText: {
    ...textStyles.caption,
    color: colors.textMuted,
    marginTop: -spacing.sm,
  },
});

export const createEventScreenStyles = StyleSheet.create({
  screenBody: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  footerShell: {
    flexShrink: 0,
    zIndex: 2,
  },
  header: {
    gap: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.lg,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  stepTitle: {
    ...textStyles.sectionHeader,
    color: colors.accentSoft,
  },
  scroll: {
    gap: spacing.xl,
    paddingBottom:
      layout.bottomCTAHeight + layout.stickyFooterBottomOffset + layout.tabBarSafeBottomPadding,
  },
  footer: {
    gap: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: layout.stickyFooterBottomOffset + layout.tabBarSafeBottomPadding,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    backgroundColor: colors.surfaceGlass,
  },
  publishActions: {
    gap: spacing.md,
  },
  stepNav: {
    paddingTop: spacing.lg,
    paddingBottom: layout.stickyFooterBottomOffset + layout.tabBarSafeBottomPadding,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    backgroundColor: colors.surfaceGlass,
  },
});
