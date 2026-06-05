import { Platform, TextStyle, ViewStyle } from 'react-native';

import { brandGradients, brandPalette } from '@/constants/brandGradients';

export const colors = {
  background: '#050505',
  surface: '#111118',
  surfaceElevated: '#1E1F2B',
  surfaceGlass: 'rgba(23, 24, 36, 0.88)',
  surfaceFrost: 'rgba(255, 255, 255, 0.05)',
  accent: brandPalette.indigo,
  accentMuted: 'rgba(18, 181, 255, 0.12)',
  accentSoft: brandPalette.electricBlue,
  gradientPurpleStart: brandPalette.violet,
  gradientPurpleEnd: brandPalette.magenta,
  gradientOverlay: 'rgba(0, 0, 0, 0.45)',
  textPrimary: '#FFFFFF',
  textSecondary: 'rgba(255, 255, 255, 0.72)',
  textMuted: 'rgba(255, 255, 255, 0.55)',
  textInverse: '#000000',
  border: 'rgba(255, 255, 255, 0.1)',
  borderGlass: 'rgba(255, 255, 255, 0.12)',
  borderAccent: 'rgba(77, 93, 255, 0.22)',
  buttonSecondaryBg: 'rgba(255, 255, 255, 0.04)',
  buttonSecondaryBorder: 'rgba(255, 255, 255, 0.12)',
  overlay: 'rgba(0, 0, 0, 0.6)',
  success: '#34D399',
  warning: '#FBBF24',
  error: '#F87171',
  pending: '#A78BFA',
  disabled: 'rgba(255, 255, 255, 0.28)',
  tabBar: '#050508',
  tabBarActive: brandPalette.magenta,
  tabBarInactive: 'rgba(255, 255, 255, 0.55)',
  tabBarGlass: 'rgba(17, 17, 24, 0.88)',
  tabBarGlassBorder: 'rgba(255, 255, 255, 0.10)',
  tabActiveCapsuleBg: 'rgba(208, 0, 255, 0.12)',
  tabActiveCapsuleBorder: 'rgba(208, 0, 255, 0.28)',
  /** Event category tags — dark glass on cards */
  eventTagGlass: 'rgba(8, 10, 18, 0.62)',
  eventTagBorder: 'rgba(255, 255, 255, 0.14)',
  eventTagText: '#DEC5F7',
  eventTagShadow: 'rgba(208, 0, 255, 0.06)',
  /** Save / favorite control — circular glass on event cards */
  cardGlass: 'rgba(8, 10, 18, 0.30)',
  cardGlassBorder: 'rgba(255, 255, 255, 0.14)',
  cardGlassShadow: 'rgba(208, 0, 255, 0.03)',
} as const;

export { brandGradients };

/** Bottom nav cinematic fade — transparent → solid #050505 */
export const navBottomFadeColors = [
  'rgba(5, 5, 5, 0)',
  'rgba(5, 5, 5, 0.10)',
  'rgba(5, 5, 5, 0.30)',
  'rgba(5, 5, 5, 0.65)',
  'rgba(5, 5, 5, 0.88)',
  'rgba(5, 5, 5, 1)',
] as const;

export const navBottomFadeLocations = [0, 0.04, 0.1, 0.28, 0.5, 1] as const;

/** Horizontal carousel right-edge fade — softer than bottom nav so peek stays visible */
export const carouselRightFadeColors = [
  'rgba(5, 5, 5, 0)',
  'rgba(5, 5, 5, 0.06)',
  'rgba(5, 5, 5, 0.14)',
  'rgba(5, 5, 5, 0.26)',
  'rgba(5, 5, 5, 0.48)',
  'rgba(5, 5, 5, 0.65)',
] as const;

export const carouselRightFadeLocations = [0, 0.35, 0.48, 0.65, 0.85, 1] as const;

export const typography = {
  fontFamily: {
    regular: Platform.select({ ios: 'System', android: 'sans-serif', default: 'System' }),
    medium: Platform.select({ ios: 'System', android: 'sans-serif-medium', default: 'System' }),
    semibold: Platform.select({ ios: 'System', android: 'sans-serif-medium', default: 'System' }),
    bold: Platform.select({ ios: 'System', android: 'sans-serif', default: 'System' }),
    display: Platform.select({ ios: 'System', android: 'sans-serif', default: 'System' }),
  },
  sizes: {
    xs: 11,
    sm: 13,
    md: 16,
    lg: 18,
    xl: 22,
    '2xl': 28,
    '3xl': 32,
    '4xl': 36,
  },
  weights: {
    regular: '400' as TextStyle['fontWeight'],
    medium: '500' as TextStyle['fontWeight'],
    semibold: '600' as TextStyle['fontWeight'],
    bold: '700' as TextStyle['fontWeight'],
  },
  lineHeights: {
    tight: 1.12,
    snug: 1.22,
    normal: 1.45,
    relaxed: 1.55,
  },
  letterSpacing: {
    tight: -0.5,
    normal: 0,
    wide: 0.6,
    wider: 1.2,
  },
} as const;

const titleXL: TextStyle = {
  fontSize: typography.sizes['3xl'],
  fontWeight: typography.weights.bold,
  color: colors.textPrimary,
  letterSpacing: typography.letterSpacing.tight,
  lineHeight: typography.sizes['3xl'] * typography.lineHeights.tight,
};

const titleL: TextStyle = {
  fontSize: typography.sizes['2xl'],
  fontWeight: typography.weights.bold,
  color: colors.textPrimary,
  letterSpacing: typography.letterSpacing.tight,
  lineHeight: typography.sizes['2xl'] * typography.lineHeights.snug,
};

const sectionHeader: TextStyle = {
  fontSize: typography.sizes.lg,
  fontWeight: typography.weights.semibold,
  color: colors.textPrimary,
  letterSpacing: typography.letterSpacing.normal,
  lineHeight: typography.sizes.lg * typography.lineHeights.snug,
};

const body: TextStyle = {
  fontSize: typography.sizes.md,
  fontWeight: typography.weights.regular,
  color: colors.textSecondary,
  lineHeight: typography.sizes.md * typography.lineHeights.relaxed,
};

const caption: TextStyle = {
  fontSize: typography.sizes.sm,
  fontWeight: typography.weights.regular,
  color: colors.textMuted,
  lineHeight: typography.sizes.sm * typography.lineHeights.normal,
};

export const textStyles = {
  /** Hero screens, event detail titles, onboarding headlines */
  titleXL,
  /** Screen titles, featured card headlines, profile names */
  titleL,
  /** Section dividers and grouped content headers */
  sectionHeader,
  /** Primary readable copy */
  body,
  /** Metadata, timestamps, supporting labels */
  caption,
  bodyStrong: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semibold,
    color: colors.textPrimary,
    lineHeight: typography.sizes.md * typography.lineHeights.normal,
  },
  label: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semibold,
    color: colors.textMuted,
    letterSpacing: typography.letterSpacing.wide,
    textTransform: 'uppercase' as const,
    lineHeight: typography.sizes.xs * typography.lineHeights.normal,
  },
  cta: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
    letterSpacing: typography.letterSpacing.normal,
    lineHeight: typography.sizes.lg * typography.lineHeights.snug,
  },
  /** @deprecated Use titleXL */
  display: titleXL,
  /** @deprecated Use titleL */
  heading: titleL,
  /** @deprecated Use sectionHeader */
  subheading: sectionHeader,
} as const;

/** 4pt / 8pt grid — allowed: 4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 56, 64, 72, 80, 88 */
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  '2xl': 32,
  '3xl': 40,
  '4xl': 48,
  '5xl': 56,
  '6xl': 64,
  '7xl': 72,
  '8xl': 80,
  '9xl': 88,
} as const;

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  '2xl': 28,
  full: 9999,
} as const;

export const shadows = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  sm: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.35,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45,
    shadowRadius: 12,
    elevation: 6,
  },
  card: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 8,
  },
  glowAccent: {
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.275,
    shadowRadius: 10,
    elevation: 6,
  },
} as const;

export const layout = {
  screenPaddingHorizontal: spacing.xl,
  screenPaddingVertical: spacing.xl,
  /** Vertical space between major screen sections */
  sectionGap: spacing['2xl'],
  /** Space between section title and its content in feed / dashboard sections */
  sectionHeaderToContentGap: spacing.lg,
  /** Space between section title and its content */
  sectionHeaderGap: spacing.xl,
  /** Space between a title and its supporting body copy */
  textBlockGap: spacing.md,
  /** Inner padding for primary cards */
  cardPadding: spacing.lg,
  /** Inner padding for compact / list cards */
  cardPaddingCompact: spacing.md,
  /** Space between stacked cards in a list */
  cardStackGap: spacing.lg,
  /** Default gap between list rows */
  listGap: spacing.md,
  /** Bottom safe scroll breathing room */
  bottomSpacer: spacing['2xl'],
  /** Extra scroll padding below floating tab bar clearance */
  tabBarSafeBottomPadding: spacing.lg,
  /** Scroll padding clearing bottom fade + breathing room */
  screenBottomPaddingWithTab: 120 + spacing['2xl'],
  /** Sticky footer sits above floating tab bar */
  stickyFooterBottomOffset: 76 + 20,
  minTouchTarget: 44,
  buttonPrimaryHeight: 52,
  buttonSecondaryHeight: 48,
  buttonPaddingHorizontal: spacing['2xl'],
  buttonPaddingHorizontalSecondary: spacing.xl,
  buttonHitSlop: spacing.sm,
  /** Poster crop for category cards — compact browse rows */
  cardImageAspectRatio: 16 / 10,
  featuredImageHeight: 260,
  smallCardImageSize: 80,
  horizontalCardImageHeight: 96,
  profileEventCardWidth: 168,
  profileEventCardImageHeight: 112,
  eventCardRadius: borderRadius['2xl'],
  premiumCardRadius: 24,
  /** List / info cards (host, ticket, settings) */
  infoCardRadius: borderRadius.lg,
  /** Horizontal scroll card widths */
  featuredCardWidth: 320,
  categoryCardWidth: 304,
  horizontalCardWidth: 264,
  /** Screen hero imagery */
  coverImageHeight: 280,
  ticketCoverHeight: 144,
  detailCoverHeight: 224,
  mapPreviewWidth: 304,
  tabBarHeight: spacing['8xl'],
  /** Visible height of the floating tab bar pill */
  floatingTabBarHeight: 76,
  floatingTabBarRadius: 38,
  floatingTabBarWidthRatio: 0.74,
  /** Gap between pill bottom and home indicator / screen edge */
  floatingTabBarBottomGap: 20,
  /** Full-height bottom fade behind floating nav (excludes safe area) */
  floatingTabBarFadeHeight: 120,
  /** Right-edge fade width for horizontal home feed carousels */
  carouselRightFadeWidth: 32,
  eventTagBlurIntensity: 10,
  eventTagPaddingHorizontal: 10,
  eventTagPaddingVertical: spacing.xs,
  cardGlassSize: 36,
  cardGlassRadius: 18,
  cardGlassBlurIntensity: 7,
  tabActiveCapsuleWidth: 102,
  tabActiveCapsuleHeight: 58,
  tabActiveCapsuleRadius: 30,
  maxContentWidth: 428,
  headerHeight: 56,
  bottomCTAHeight: 80,
  iconSize: {
    sm: 18,
    md: 22,
    lg: 28,
  },
} as const;

export const opacity = {
  glass: 0.72,
  disabled: 0.45,
  pressed: 0.85,
} as const;

export const theme = {
  colors,
  typography,
  textStyles,
  spacing,
  borderRadius,
  shadows,
  layout,
  opacity,
} as const;

export type Theme = typeof theme;
export type ThemeColors = keyof typeof colors;
