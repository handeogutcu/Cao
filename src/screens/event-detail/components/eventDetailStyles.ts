import { StyleSheet } from 'react-native';

import { colors, layout, spacing, textStyles } from '@/constants/theme';

export const eventDetailStyles = StyleSheet.create({
  screenBody: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scroll: {
    paddingBottom:
      layout.bottomCTAHeight + layout.stickyFooterBottomOffset + layout.tabBarSafeBottomPadding,
  },
  footerShell: {
    flexShrink: 0,
    zIndex: 2,
  },
  cover: {
    width: '100%',
    height: layout.coverImageHeight,
  },
  content: {
    paddingVertical: spacing.xl,
    gap: spacing.xl,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.md,
    marginBottom: spacing.xs,
  },
  title: {
    flex: 1,
  },
  meta: {
    ...textStyles.caption,
    color: colors.textSecondary,
  },
  sectionLabel: {
    ...textStyles.sectionHeader,
    marginTop: spacing.xl,
    marginBottom: spacing.xs,
  },
  block: {
    marginTop: spacing.lg,
  },
  statusBanner: {
    minHeight: layout.bottomCTAHeight,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceGlass,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  statusText: {
    ...textStyles.bodyStrong,
    color: colors.pending,
  },
});
