import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { premiumColors, premiumGradients, premiumLayout, premiumShadow, premiumTypography } from '@/constants/premiumTheme';

export type SegmentedControlOption<T extends string> = {
  id: T;
  label: string;
};

type SegmentedControlProps<T extends string> = {
  options: readonly SegmentedControlOption<T>[];
  value: T;
  onChange: (value: T) => void;
  variant?: 'default' | 'compact';
  style?: ViewStyle;
};

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  variant = 'default',
  style,
}: SegmentedControlProps<T>) {
  const compact = variant === 'compact';

  return (
    <View style={[styles.track, compact && styles.trackCompact, style]}>
      {options.map((option) => {
        const selected = option.id === value;

        if (selected) {
          return (
            <Pressable
              key={option.id}
              accessibilityRole="button"
              accessibilityState={{ selected: true }}
              onPress={() => onChange(option.id)}
              style={styles.segmentPressable}
            >
              <LinearGradient
                colors={[...premiumGradients.neon]}
                end={{ x: 1, y: 1 }}
                start={{ x: 0, y: 0 }}
                style={[styles.segment, compact && styles.segmentCompact, styles.segmentSelected]}
              >
                <Text
                  numberOfLines={1}
                  style={[styles.labelSelected, compact && styles.labelCompact]}
                >
                  {option.label}
                </Text>
              </LinearGradient>
            </Pressable>
          );
        }

        return (
          <Pressable
            key={option.id}
            accessibilityRole="button"
            accessibilityState={{ selected: false }}
            onPress={() => onChange(option.id)}
            style={[styles.segment, compact && styles.segmentCompact, styles.segmentInactive]}
          >
            <Text numberOfLines={1} style={[styles.labelInactive, compact && styles.labelCompact]}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: premiumLayout.rowGap,
    padding: 4,
    borderRadius: premiumLayout.pillRadius,
    backgroundColor: premiumColors.surfaceGraphite,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: premiumColors.borderGlass,
  },
  trackCompact: {
    justifyContent: 'space-between',
    gap: 8,
  },
  segmentPressable: {
    flex: 1,
    borderRadius: premiumLayout.pillRadius,
    ...premiumShadow.glow,
  },
  segment: {
    flex: 1,
    minHeight: premiumLayout.pillHeight,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: premiumLayout.pillRadius,
    paddingHorizontal: 12,
  },
  segmentCompact: {
    paddingHorizontal: 6,
  },
  segmentSelected: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: premiumColors.borderAccent,
  },
  segmentInactive: {
    backgroundColor: 'transparent',
  },
  labelSelected: {
    ...premiumTypography.caption,
    color: premiumColors.textPrimary,
    fontSize: 13,
  },
  labelInactive: {
    ...premiumTypography.caption,
    color: premiumColors.textMuted,
    fontSize: 13,
  },
  labelCompact: {
    fontSize: 12,
  },
});
