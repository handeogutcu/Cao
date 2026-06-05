import { StyleSheet, ViewStyle } from 'react-native';

import { borderRadius, colors, opacity, shadows, spacing } from '@/constants/theme';

export type GlassStyleOptions = {
  rounded?: keyof typeof borderRadius;
  padding?: keyof typeof spacing;
  withBorder?: boolean;
  withShadow?: boolean;
};

const defaultOptions: Required<GlassStyleOptions> = {
  rounded: 'lg',
  padding: 'lg',
  withBorder: true,
  withShadow: true,
};

export function createGlassStyle(options: GlassStyleOptions = {}): ViewStyle {
  const resolved = { ...defaultOptions, ...options };

  return {
    backgroundColor: colors.surfaceGlass,
    borderRadius: borderRadius[resolved.rounded],
    padding: spacing[resolved.padding],
    overflow: 'hidden',
    ...(resolved.withBorder
      ? { borderWidth: StyleSheet.hairlineWidth, borderColor: colors.borderGlass }
      : {}),
    ...(resolved.withShadow ? shadows.sm : {}),
  };
}

export const glassStyles = StyleSheet.create({
  base: createGlassStyle(),
  pill: createGlassStyle({ rounded: 'full', padding: 'md' }),
  card: createGlassStyle({ rounded: 'xl', padding: 'lg', withShadow: true }),
  header: {
    ...createGlassStyle({ rounded: 'lg', padding: 'md', withShadow: false }),
    backgroundColor: `rgba(13, 13, 18, ${opacity.glass})`,
  },
  overlay: {
    ...createGlassStyle({ rounded: 'xl', padding: 'xl' }),
    backgroundColor: colors.overlay,
  },
});
