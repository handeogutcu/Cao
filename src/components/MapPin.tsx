import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View, ViewStyle } from 'react-native';

import { premiumColors } from '@/constants/premiumTheme';
import { theme } from '@/constants/theme';

type MapPinProps = {
  selected?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
};

export function MapPin({ selected = false, onPress, style }: MapPinProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => [
        styles.wrapper,
        selected && styles.wrapperSelected,
        pressed && onPress && styles.pressed,
        style,
      ]}
    >
      <View style={[styles.pinBody, selected && styles.pinBodySelected]}>
        <Ionicons
          color={selected ? premiumColors.textPrimary : theme.colors.accentSoft}
          name={selected ? 'location' : 'location-outline'}
          size={selected ? 22 : 18}
        />
      </View>
      {selected ? <View style={styles.pinTail} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
  },
  wrapperSelected: {
    transform: [{ scale: 1.08 }],
  },
  pinBody: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.surfaceGlass,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.borderGlass,
    ...theme.shadows.sm,
  },
  pinBodySelected: {
    backgroundColor: theme.colors.accent,
    borderColor: premiumColors.borderAccent,
    ...theme.shadows.glowAccent,
  },
  pinTail: {
    width: 2,
    height: 8,
    marginTop: -1,
    borderRadius: 1,
    backgroundColor: theme.colors.accent,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
});
