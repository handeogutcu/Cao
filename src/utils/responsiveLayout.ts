import { uiConfig } from '@/config/uiConfig';
import { breakpoints } from '@/constants/breakpoints';

export type ResponsiveMetrics = {
  screenWidth: number;
  isTablet: boolean;
  contentWidth: number;
  contentMarginHorizontal: number;
  carouselCardWidth: number;
  /** Full column width inside home section padding — matches Create hub event cards */
  carouselFullWidthCardWidth: number;
};

export function computeResponsiveMetrics(screenWidth: number): ResponsiveMetrics {
  const isTablet = screenWidth >= breakpoints.tablet;
  const contentWidth = isTablet ? Math.min(screenWidth, breakpoints.contentMaxWidth) : screenWidth;
  const contentMarginHorizontal = isTablet ? (screenWidth - contentWidth) / 2 : 0;

  const horizontalPadding = uiConfig.homeScreenPaddingHorizontal;
  const peek = uiConfig.carouselPeekWidth;
  const rawCarouselWidth = contentWidth - horizontalPadding - peek;
  const carouselCap = isTablet
    ? uiConfig.carousel.cardMaxWidthTablet
    : uiConfig.carousel.cardMaxWidthPhone;
  const carouselCardWidth = Math.min(
    carouselCap,
    Math.max(uiConfig.carousel.cardMinWidth, rawCarouselWidth),
  );
  const carouselFullWidthCardWidth = contentWidth - 2 * horizontalPadding;

  return {
    screenWidth,
    isTablet,
    contentWidth,
    contentMarginHorizontal,
    carouselCardWidth,
    carouselFullWidthCardWidth,
  };
}
