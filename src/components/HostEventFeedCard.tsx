import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Image, Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { uiConfig } from '@/config/uiConfig';
import { theme } from '@/constants/theme';
import type { MockEvent } from '@/types/models';
import { formatEventCardLocationTime } from '@/utils/formatEvent';

import { HostDashboardEventBadge, type HostDashboardSection } from './HostDashboardEventBadge';

type HostEventFeedCardProps = {
  event: MockEvent;
  dashboardSection?: HostDashboardSection;
  onPress?: () => void;
  onOpenEventDetail?: () => void;
  onGuestsPress?: () => void;
  onScanPress?: () => void;
  onEditPress?: () => void;
  style?: ViewStyle;
};

const ICON_SIZE = 20;
const CARD_PADDING = theme.spacing.md;
const CONTENT_TO_ACTIONS_GAP = theme.spacing.sm;
const CARD_MIN_HEIGHT = uiConfig.card.large.height + 56;

export function HostEventFeedCard({
  event,
  dashboardSection,
  onPress,
  onOpenEventDetail,
  onGuestsPress,
  onScanPress,
  onEditPress,
  style,
}: HostEventFeedCardProps) {
  const handleCardPress = onPress ?? onOpenEventDetail;
  const hasActions = Boolean(onGuestsPress || onScanPress || onEditPress);

  return (
    <View style={[styles.card, style]}>
      <Pressable
        accessibilityRole="button"
        disabled={!handleCardPress}
        onPress={handleCardPress}
        style={({ pressed }) => [styles.backgroundPressable, pressed && handleCardPress && styles.pressed]}
      >
        <Image source={{ uri: event.coverImage }} style={styles.image} />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.55)', theme.colors.background]}
          locations={[0.25, 0.65, 1]}
          style={styles.gradient}
        />
      </Pressable>

      {dashboardSection ? (
        <View pointerEvents="none" style={styles.badgeWrap}>
          <HostDashboardEventBadge event={event} section={dashboardSection} />
        </View>
      ) : null}

      <View pointerEvents="box-none" style={styles.foreground}>
        <View style={styles.textBlock}>
          <Text numberOfLines={2} style={styles.title}>
            {event.title}
          </Text>
          <Text numberOfLines={1} style={styles.meta}>
            {formatEventCardLocationTime(event)}
          </Text>
          <Text numberOfLines={2} style={styles.description}>
            {event.description}
          </Text>
        </View>

        {hasActions ? (
          <View style={styles.actions}>
            {onGuestsPress ? (
              <Pressable
                accessibilityLabel={copy.profile.host.guestList}
                accessibilityRole="button"
                hitSlop={8}
                onPress={onGuestsPress}
                style={({ pressed }) => [styles.actionButton, pressed && styles.pressed]}
              >
                <Ionicons color={theme.colors.textPrimary} name="people-outline" size={ICON_SIZE} />
              </Pressable>
            ) : null}
            {onScanPress ? (
              <Pressable
                accessibilityLabel={copy.dashboard.scanQr}
                accessibilityRole="button"
                hitSlop={8}
                onPress={onScanPress}
                style={({ pressed }) => [styles.actionButton, pressed && styles.pressed]}
              >
                <Ionicons color={theme.colors.textPrimary} name="qr-code-outline" size={ICON_SIZE} />
              </Pressable>
            ) : null}
            {onEditPress ? (
              <Pressable
                accessibilityLabel={copy.profile.myEventsActions.editEvent}
                accessibilityRole="button"
                hitSlop={8}
                onPress={onEditPress}
                style={({ pressed }) => [styles.actionButton, pressed && styles.pressed]}
              >
                <Ionicons color={theme.colors.textPrimary} name="create-outline" size={ICON_SIZE} />
              </Pressable>
            ) : null}
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: CARD_MIN_HEIGHT,
    borderRadius: uiConfig.eventCardBorderRadius,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
    ...theme.shadows.sm,
  },
  backgroundPressable: {
    ...StyleSheet.absoluteFillObject,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
  image: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
  },
  badgeWrap: {
    position: 'absolute',
    top: CARD_PADDING,
    left: CARD_PADDING,
    right: CARD_PADDING,
  },
  foreground: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    padding: CARD_PADDING,
    gap: CONTENT_TO_ACTIONS_GAP,
  },
  textBlock: {
    gap: theme.spacing.xs,
  },
  title: {
    ...theme.textStyles.titleL,
    fontSize: theme.typography.sizes.lg,
  },
  meta: {
    ...theme.textStyles.caption,
    color: theme.colors.textSecondary,
  },
  description: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: theme.spacing.sm,
  },
  actionButton: {
    width: theme.layout.minTouchTarget - 4,
    height: theme.layout.minTouchTarget - 4,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.surfaceGlass,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.borderGlass,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
