import { Platform, TextStyle, ViewStyle } from 'react-native';

export const colors = {
  background: '#000000',
  surface: '#0D0D12',
  surfaceElevated: '#14141C',
  surfaceGlass: 'rgba(20, 20, 28, 0.72)',
  accent: '#FF2D8B',
  accentMuted: 'rgba(255, 45, 139, 0.24)',
  accentSoft: '#FF6BB3',
  gradientPurpleStart: '#6B2FD6',
  gradientPurpleEnd: '#3D1A78',
  gradientOverlay: 'rgba(0, 0, 0, 0.45)',
  textPrimary: '#FFFFFF',
  textSecondary: 'rgba(255, 255, 255, 0.82)',
  textMuted: 'rgba(255, 255, 255, 0.55)',
  textInverse: '#000000',
  border: 'rgba(255, 255, 255, 0.1)',
  borderGlass: 'rgba(255, 255, 255, 0.18)',
  borderAccent: 'rgba(255, 45, 139, 0.45)',
  overlay: 'rgba(0, 0, 0, 0.6)',
  success: '#34D399',
  warning: '#FBBF24',
  error: '#F87171',
  pending: '#A78BFA',
  disabled: 'rgba(255, 255, 255, 0.28)',
  tabBar: '#050508',
  tabBarActive: '#FF2D8B',
  tabBarInactive: 'rgba(255, 255, 255, 0.45)',
} as const;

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

/** 8pt spacing system — 4, 8, 12, 16, 24, 32, 40 */
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  '2xl': 32,
  '3xl': 40,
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
    shadowOpacity: 0.55,
    shadowRadius: 14,
    elevation: 10,
  },
} as const;

export const layout = {
  screenPaddingHorizontal: spacing.lg,
  screenPaddingVertical: spacing.xl,
  /** Vertical space between major screen sections */
  sectionGap: spacing['2xl'],
  /** Space between section title and its content */
  sectionHeaderGap: spacing.xl,
  /** Space between a title and its supporting body copy */
  textBlockGap: spacing.md,
  /** Inner padding for primary cards */
  cardPadding: spacing.xl,
  /** Inner padding for compact / list cards */
  cardPaddingCompact: spacing.lg,
  /** Space between stacked cards in a list */
  cardStackGap: spacing.lg,
  /** Default gap between list rows */
  listGap: spacing.md,
  /** Bottom safe scroll breathing room */
  bottomSpacer: spacing['2xl'],
  minTouchTarget: 44,
  buttonPrimaryHeight: 52,
  buttonSecondaryHeight: 48,
  buttonPaddingHorizontal: spacing['2xl'],
  buttonPaddingHorizontalSecondary: spacing.xl,
  buttonHitSlop: spacing.sm,
  /** Taller hero crop — nightlife poster feel */
  cardImageAspectRatio: 5 / 4,
  featuredImageHeight: 336,
  smallCardImageSize: 104,
  eventCardRadius: borderRadius['2xl'],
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
  tabBarHeight: 56,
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
