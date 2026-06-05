import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { ProfileAvatar } from '@/components/ProfileAvatar';
import { copy } from '@/constants/copy';
import { premiumColors, premiumGradients, premiumLayout, premiumTypography } from '@/constants/premiumTheme';
import type { MockUser } from '@/types/models';
import { formatUsername } from '@/utils/username';

type ProfileHeroProps = {
  profile: MockUser;
  eventsJoined: number;
  eventsHosted: number;
  eventsSaved: number;
  onEditPress: () => void;
  onJoinedPress?: () => void;
  onHostedPress?: () => void;
  onSavedPress?: () => void;
  style?: StyleProp<ViewStyle>;
};

export function ProfileHero({
  profile,
  eventsJoined,
  eventsHosted,
  eventsSaved,
  onEditPress,
  onJoinedPress,
  onHostedPress,
  onSavedPress,
  style,
}: ProfileHeroProps) {
  const username = formatUsername(profile);

  return (
    <View style={[styles.container, style]}>
      <View style={styles.avatarWrap}>
        <LinearGradient
          colors={[...premiumGradients.neon]}
          end={{ x: 1, y: 1 }}
          start={{ x: 0, y: 0 }}
          style={styles.avatarRing}
        >
          <View style={styles.avatarInner}>
            <ProfileAvatar showRing={false} size="profile" uri={profile.avatarUrl} />
          </View>
        </LinearGradient>
      </View>

      <View style={styles.infoColumn}>
        <View style={styles.nameRow}>
          <Text numberOfLines={2} style={styles.displayName}>
            {profile.displayName}
          </Text>
          <Pressable
            accessibilityLabel="Edit profile"
            accessibilityRole="button"
            onPress={onEditPress}
            style={({ pressed }) => [styles.editBadge, pressed && styles.pressed]}
          >
            <Ionicons color={premiumColors.textPrimary} name="pencil" size={14} />
          </Pressable>
        </View>
        <Text style={styles.username}>{username}</Text>

        <View style={styles.statsRow}>
          <Pressable
            accessibilityRole="button"
            disabled={!onJoinedPress}
            onPress={onJoinedPress}
            style={({ pressed }) => [styles.statColumn, pressed && onJoinedPress && styles.pressed]}
          >
            <Text style={styles.statValue}>{eventsJoined}</Text>
            <Text numberOfLines={1} style={styles.statLabel}>
              {copy.profile.stats.joined}
            </Text>
          </Pressable>

          <View style={styles.statDivider} />

          <Pressable
            accessibilityRole="button"
            disabled={!onHostedPress}
            onPress={onHostedPress}
            style={({ pressed }) => [styles.statColumn, pressed && onHostedPress && styles.pressed]}
          >
            <Text style={styles.statValue}>{eventsHosted}</Text>
            <Text numberOfLines={1} style={styles.statLabel}>
              {copy.profile.stats.hosted}
            </Text>
          </Pressable>

          <View style={styles.statDivider} />

          <Pressable
            accessibilityRole="button"
            disabled={!onSavedPress}
            onPress={onSavedPress}
            style={({ pressed }) => [styles.statColumn, pressed && onSavedPress && styles.pressed]}
          >
            <Text style={styles.statValue}>{eventsSaved}</Text>
            <Text numberOfLines={1} style={styles.statLabel}>
              {copy.profile.stats.saved}
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: premiumLayout.profileAvatarToName,
    marginTop: premiumLayout.profileAvatarOffset,
  },
  avatarWrap: {
    flexShrink: 0,
  },
  avatarRing: {
    width: premiumLayout.avatarProfile + premiumLayout.avatarRing * 2,
    height: premiumLayout.avatarProfile + premiumLayout.avatarRing * 2,
    borderRadius: (premiumLayout.avatarProfile + premiumLayout.avatarRing * 2) / 2,
    padding: premiumLayout.avatarRing,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInner: {
    borderRadius: premiumLayout.avatarProfile / 2,
    overflow: 'hidden',
    backgroundColor: premiumColors.background,
  },
  infoColumn: {
    flex: 1,
    paddingTop: 4,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: premiumLayout.editBadgeGap,
  },
  displayName: {
    ...premiumTypography.profileName,
    flexShrink: 1,
  },
  editBadge: {
    width: premiumLayout.editBadgeSize,
    height: premiumLayout.editBadgeSize,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  username: {
    ...premiumTypography.profileUsername,
    marginTop: premiumLayout.profileNameToUsername,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'stretch',
    marginTop: premiumLayout.profileUsernameToStats,
  },
  statColumn: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  statValue: {
    ...premiumTypography.profileStatValue,
  },
  statLabel: {
    ...premiumTypography.profileStatLabel,
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    height: premiumLayout.statDividerHeight,
    backgroundColor: premiumColors.divider,
    marginHorizontal: premiumLayout.profileStatDividerMarginH,
  },
  pressed: {
    opacity: 0.88,
  },
});
