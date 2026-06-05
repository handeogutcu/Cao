import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { premiumColors, premiumGradients, premiumLayout, premiumShadow, premiumTypography } from '@/constants/premiumTheme';

type HostDashboardCardProps = {
  onPress: () => void;
  style?: ViewStyle;
};

export function HostDashboardCard({ onPress, style }: HostDashboardCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.wrap, pressed && styles.pressed, style]}
    >
      <LinearGradient
        colors={[...premiumGradients.neon]}
        end={{ x: 1, y: 1 }}
        start={{ x: 0, y: 0 }}
        style={styles.card}
      >
        <View style={styles.iconBadge}>
          <Ionicons color={premiumColors.textPrimary} name="ribbon" size={22} />
        </View>
        <View style={styles.copy}>
          <Text style={styles.title}>{copy.profile.hostDashboardCard.title}</Text>
          <Text style={styles.subtitle}>{copy.profile.hostDashboardCard.subtitle}</Text>
        </View>
        <Ionicons color={premiumColors.textPrimary} name="chevron-forward" size={22} />
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: {
    borderRadius: premiumLayout.cardRadius,
    ...premiumShadow.card,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: premiumLayout.rowGap,
    minHeight: 88,
    paddingHorizontal: premiumLayout.screenPadding,
    paddingVertical: premiumLayout.screenPadding,
    borderRadius: premiumLayout.cardRadius,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: premiumColors.borderAccent,
  },
  iconBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
  },
  copy: {
    flex: 1,
    gap: 4,
  },
  title: {
    ...premiumTypography.cardTitle,
    fontSize: 17,
  },
  subtitle: {
    ...premiumTypography.body,
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.82)',
  },
  pressed: {
    opacity: 0.92,
  },
});
