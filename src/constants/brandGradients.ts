/** Ćao brand palette — electric blue → violet (night luxury). */
export const brandPalette = {
  electricBlue: '#12B5FF',
  blue: '#258CFF',
  indigo: '#4D5DFF',
  violet: '#7A3FFF',
  purple: '#A61BFF',
  magenta: '#D000FF',
} as const;

export const brandGradients = {
  /** Per-letter wordmark gradients — chain blue → magenta */
  wordmarkAccent: [brandPalette.electricBlue, brandPalette.blue] as const,
  wordmarkC: [
    brandPalette.electricBlue,
    brandPalette.blue,
    brandPalette.indigo,
  ] as const,
  wordmarkCLocations: [0, 0.5, 1] as const,
  wordmarkA: [brandPalette.indigo, brandPalette.purple] as const,
  wordmarkO: [brandPalette.purple, brandPalette.magenta] as const,
  /** Full 6-stop spectrum — shared accents, tab labels, etc. */
  wordmark: [
    brandPalette.electricBlue,
    brandPalette.blue,
    brandPalette.indigo,
    brandPalette.violet,
    brandPalette.purple,
    brandPalette.magenta,
  ] as const,
  wordmarkLocations: [0, 0.2, 0.4, 0.6, 0.8, 1] as const,
  /** ✦ sparkle — matches logo diamond */
  sparkle: [brandPalette.purple, brandPalette.magenta] as const,
  /** Primary CTA — horizontal 3-stop */
  primaryButton: [brandPalette.electricBlue, brandPalette.indigo, brandPalette.magenta] as const,
  /** Tab indicator, avatar ring */
  horizontal: [brandPalette.electricBlue, brandPalette.magenta] as const,
  /** Chips, segmented control, diagonal accents */
  neon: [brandPalette.electricBlue, brandPalette.violet, brandPalette.magenta] as const,
} as const;
