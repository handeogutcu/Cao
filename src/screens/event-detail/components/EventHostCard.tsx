import { Ionicons } from '@expo/vector-icons';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { SecondaryButton } from '@/components';
import { ProfileBio } from '@/components/profile';
import { copy } from '@/constants/copy';
import { premiumLayout } from '@/constants/premiumTheme';
import { theme } from '@/constants/theme';
import type { MockUser } from '@/types/models';
import { formatUsername } from '@/utils/username';

import { eventDetailStyles } from './eventDetailStyles';

type EventHostCardProps = {
  host: MockUser;
  viewerUserId?: string | null;
  isFollowing?: boolean;
  onFollowPress?: () => void;
  onMorePress?: () => void;
};

export function EventHostCard({
  host,
  viewerUserId,
  isFollowing = false,
  onFollowPress,
  onMorePress,
}: EventHostCardProps) {
  const showActions = Boolean(
    onFollowPress && onMorePress && viewerUserId && host.id !== viewerUserId,
  );

  return (
    <>
      <Text style={eventDetailStyles.sectionLabel}>{copy.eventDetail.sections.host}</Text>
      <View style={[styles.card, eventDetailStyles.block]}>
        <View style={styles.topRow}>
          <Image source={{ uri: host.avatarUrl }} style={styles.avatar} />
          <View style={styles.contentColumn}>
            <Text style={styles.name}>{host.displayName}</Text>
            <Text numberOfLines={1} style={styles.username}>
              {formatUsername(host)}
            </Text>
            <ProfileBio
              bio={host.bio ?? ''}
              containerStyle={styles.bioContainer}
              textStyle={styles.bio}
              toggleTextStyle={styles.bioToggle}
            />
            {showActions ? (
              <View style={styles.actionRow}>
                <SecondaryButton
                  label={
                    isFollowing
                      ? copy.profile.following.followingLabel
                      : copy.profile.following.follow
                  }
                  onPress={onFollowPress!}
                  style={styles.followButton}
                />
                <View style={styles.actionSpacer} />
                <Pressable
                  accessibilityLabel={copy.profile.following.moreActions}
                  accessibilityRole="button"
                  hitSlop={8}
                  onPress={onMorePress}
                  style={({ pressed }) => [styles.moreButton, pressed && styles.pressed]}
                >
                  <Ionicons color={theme.colors.textMuted} name="ellipsis-horizontal" size={20} />
                </Pressable>
              </View>
            ) : null}
          </View>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: theme.layout.cardPadding,
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.layout.infoCardRadius,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: theme.spacing.lg,
  },
  avatar: {
    width: theme.spacing['3xl'],
    height: theme.spacing['3xl'],
    borderRadius: theme.borderRadius.full,
  },
  contentColumn: {
    flex: 1,
    gap: theme.spacing.sm,
    minWidth: 0,
  },
  name: {
    ...theme.textStyles.bodyStrong,
  },
  username: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
  },
  bioContainer: {
    marginTop: 0,
    marginBottom: 0,
  },
  bio: {
    ...theme.textStyles.caption,
    color: theme.colors.textSecondary,
  },
  bioToggle: {
    color: theme.colors.accent,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: theme.spacing.xs,
  },
  followButton: {
    alignSelf: 'flex-start',
  },
  actionSpacer: {
    flex: 1,
  },
  moreButton: {
    width: premiumLayout.iconButton,
    height: premiumLayout.iconButton,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
});
