import { BlurView } from 'expo-blur';
import { Platform, Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { BrandGradientText } from './BrandGradientText';
import { saveFavoriteAuthConfig } from '@/constants/authActions';
import {
  brandDiamondIcon,
  brandDiamondIconOutline,
  brandDiamondIconTextStyle,
} from '@/constants/brandIcons';
import { brandGradients, brandPalette } from '@/constants/brandGradients';
import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';
import { useAuthGuard } from '@/hooks/useAuthGuard';
import { useAuthStore } from '@/store/authStore';
import { useSavedEventsStore } from '@/store/savedEventsStore';

type SaveEventButtonProps = {
  eventId: string;
  eventTitle: string;
  style?: ViewStyle;
};

export function SaveEventButton({ eventId, eventTitle, style }: SaveEventButtonProps) {
  const isAuthenticated = useAuthStore((state) => state.user != null);
  const { requireAuth } = useAuthGuard();
  const isSaved = useSavedEventsStore((s) => s.isSaved(eventId));
  const toggleSaved = useSavedEventsStore((s) => s.toggleSaved);

  const handlePress = () => {
    if (!isAuthenticated) {
      requireAuth(saveFavoriteAuthConfig(eventTitle, eventId), () => toggleSaved(eventId));
      return;
    }

    toggleSaved(eventId);
  };

  return (
    <Pressable
      accessibilityLabel={isSaved ? copy.save.remove : copy.save.save}
      accessibilityRole="button"
      accessibilityState={{ selected: isSaved }}
      hitSlop={theme.spacing.sm}
      onPress={(event) => {
        if (typeof event.stopPropagation === 'function') {
          event.stopPropagation();
        }
        handlePress();
      }}
      style={({ pressed }) => [styles.button, pressed && styles.pressed, style]}
    >
      {Platform.OS !== 'web' ? (
        <BlurView
          intensity={theme.layout.cardGlassBlurIntensity}
          pointerEvents="none"
          tint="dark"
          style={StyleSheet.absoluteFill}
        />
      ) : null}
      <View pointerEvents="none" style={styles.glassTint} />
      {isSaved ? (
        <BrandGradientText colors={brandGradients.sparkle} style={styles.icon}>
          {brandDiamondIcon}
        </BrandGradientText>
      ) : (
        <Text style={styles.iconOutline}>{brandDiamondIconOutline}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: theme.layout.cardGlassSize,
    height: theme.layout.cardGlassSize,
    borderRadius: theme.layout.cardGlassRadius,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.cardGlassBorder,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: theme.colors.cardGlassShadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 0,
  },
  glassTint: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: theme.colors.cardGlass,
  },
  icon: {
    ...brandDiamondIconTextStyle,
    fontSize: theme.typography.sizes.lg,
  },
  iconOutline: {
    ...brandDiamondIconTextStyle,
    fontSize: theme.typography.sizes.lg,
    color: brandPalette.magenta,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
});
