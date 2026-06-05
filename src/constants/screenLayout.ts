import { StyleSheet } from 'react-native';

import { premiumLayout } from '@/constants/premiumTheme';
import { layout, spacing } from '@/constants/theme';

/** Space from header chrome to first content block (12px header padding + 4px inset = 16). */
export const headerToContentGap = spacing.lg;

/** Extra inset after header paddingBottom; pairs with screenHeaderLayout.paddingBottom. */
export const headerContentInset = spacing.xs;

/** Shared inset for all top chrome: Home, Explore, Profile, Create, stack headers. */
export const screenHeaderLayout = {
  paddingHorizontal: premiumLayout.screenPadding,
  paddingTop: spacing.md,
  paddingBottom: spacing.md,
} as const;

/** Shared horizontal inset for stack screens. Use with ContentColumn for tablet centering. */
export const screenLayoutStyles = StyleSheet.create({
  body: {
    paddingHorizontal: layout.screenPaddingHorizontal,
    gap: spacing.lg,
  },
  contentColumn: {
    paddingHorizontal: layout.screenPaddingHorizontal,
    gap: spacing.lg,
    width: '100%',
  },
});
