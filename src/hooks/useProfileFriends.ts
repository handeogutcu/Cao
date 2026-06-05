import { useMemo } from 'react';

import { useAuthStore } from '@/store/authStore';
import { useFollowingStore } from '@/store/followingStore';

export function useProfileFriends(limit = 12) {
  const currentUserId = useAuthStore((state) => state.user?.id);
  const followingByUser = useFollowingStore((state) => state.followingByUser);
  const blockedByUser = useFollowingStore((state) => state.blockedByUser);
  const getFollowingUsers = useFollowingStore((state) => state.getFollowingUsers);

  return useMemo(
    () => getFollowingUsers(currentUserId, limit),
    [blockedByUser, currentUserId, followingByUser, getFollowingUsers, limit],
  );
}
