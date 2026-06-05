import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { EmptyState, ContentColumn, ScreenContainer, ScreenHeader } from '@/components';
import { ProfileBlockedUserRow } from '@/components/profile';
import { copy } from '@/constants/copy';
import { premiumColors, premiumLayout, premiumTypography } from '@/constants/premiumTheme';
import { screenLayoutStyles } from '@/constants/screenLayout';
import { layout } from '@/constants/theme';
import { getUserById } from '@/data/mockUsers';
import { useAuthStore } from '@/store/authStore';
import { useFollowingStore } from '@/store/followingStore';
import type { MockUser } from '@/types/models';
import type { ProfileBlockedUsersScreenProps } from '@/types/navigation';

const EMPTY_BLOCKED_IDS: string[] = [];

export function ProfileBlockedUsersScreen({ navigation }: ProfileBlockedUsersScreenProps) {
  const userId = useAuthStore((state) => state.user?.id ?? null);
  const blockedUserIds = useFollowingStore((state) =>
    userId ? (state.blockedByUser[userId] ?? EMPTY_BLOCKED_IDS) : EMPTY_BLOCKED_IDS,
  );
  const unblockUser = useFollowingStore((state) => state.unblockUser);

  const blockedUsers = blockedUserIds
    .map((id) => getUserById(id))
    .filter((user): user is MockUser => user != null);

  return (
    <ScreenContainer padded={false} style={styles.screen}>
      <ScreenHeader title={copy.profile.blockedUsers.title} onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <ContentColumn style={screenLayoutStyles.contentColumn}>
          <Text style={styles.description}>{copy.profile.blockedUsers.description}</Text>

          {blockedUsers.length === 0 ? (
            <EmptyState compact title={copy.profile.blockedUsers.empty} style={styles.emptyState} />
          ) : (
            <View style={styles.list}>
              {blockedUsers.map((user) => (
                <ProfileBlockedUserRow
                  key={user.id}
                  user={user}
                  onUnblock={() => {
                    if (!userId) {
                      return;
                    }

                    unblockUser(userId, user.id);
                  }}
                />
              ))}
            </View>
          )}
        </ContentColumn>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: premiumColors.background,
  },
  scroll: {
    paddingBottom: layout.screenBottomPaddingWithTab,
  },
  description: {
    ...premiumTypography.body,
    color: premiumColors.textMuted,
  },
  list: {
    gap: premiumLayout.rowGap,
  },
  emptyState: {
    marginTop: premiumLayout.rowGap,
  },
});
