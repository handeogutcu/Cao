import { layout } from '@/constants/theme';

/** Fresh style object for tab-stack scroll content (never mutate a shared constant). */
export function createTabScreenScrollPaddingStyle() {
  return {
    paddingBottom: layout.screenBottomPaddingWithTab,
  };
}

/** Fresh style object for scroll areas above an in-screen sticky footer. */
export function createScrollPaddingAboveStickyFooterStyle() {
  return {
    paddingBottom:
      layout.bottomCTAHeight +
      layout.stickyFooterBottomOffset +
      layout.tabBarSafeBottomPadding,
  };
}
