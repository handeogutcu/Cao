/**
 * Cao UI tuning — edit layout numbers here without hunting through components.
 * Card sizes: Large (hero) · Medium (category) · Small (near you / compact rows)
 */
import { layout } from '@/constants/theme';

export const uiConfig = {
  card: {
    large: {
      width: 320,
      height: 168,
    },
    medium: {
      width: 208,
      aspectRatio: 16 / 9,
    },
    small: {
      width: 184,
      height: 103,
      imageHeight: 66,
    },
  },
  homeSectionSpacing: layout.sectionGap,
  homeHeaderPaddingTop: 12,
  homeHeaderPaddingBottom: 12,
  homeScreenPaddingHorizontal: layout.screenPaddingHorizontal,
  homeSectionHeaderGap: layout.sectionHeaderToContentGap,
  filterChipHeight: 40,
  eventCardBorderRadius: 18,
  carouselGap: 12,
  /** Fixed peek of the next carousel card (px). */
  carouselPeekWidth: 40,
  carousel: {
    cardMinWidth: 280,
    cardMaxWidthPhone: 340,
    cardMaxWidthTablet: 480,
  },
  imageAspectRatio: 16 / 9,
} as const;

export type UiConfig = typeof uiConfig;
