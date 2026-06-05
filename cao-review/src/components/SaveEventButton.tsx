import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';

import { saveFavoriteAuthConfig } from '@/constants/authActions';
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
      <Text style={[styles.icon, isSaved && styles.iconSaved]}>{isSaved ? '♥' : '♡'}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: theme.layout.minTouchTarget,
    height: theme.layout.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.surfaceGlass,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.borderGlass,
  },
  icon: {
    fontSize: theme.typography.sizes.lg,
    color: theme.colors.textSecondary,
  },
  iconSaved: {
    color: theme.colors.accent,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
});
