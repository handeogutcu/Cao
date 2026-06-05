import { create } from 'zustand';

import { getUserById, mockCurrentUser } from '@/data/mockUsers';
import type { MockUser } from '@/types/models';

const SEED_FOLLOWING_IDS = [
  'user-host-mykonos',
  'user-host-ibiza',
  'user-host-monaco',
  'user-host-london',
  'user-guest-lina',
  'user-guest-noah',
  'user-guest-amira',
  'user-guest-luca',
];

type FollowingState = {
  followingByUser: Record<string, string[]>;
  blockedByUser: Record<string, string[]>;
  follow: (userId: string, targetUserId: string) => void;
  unfollow: (userId: string, targetUserId: string) => void;
  blockUser: (userId: string, targetUserId: string) => void;
  unblockUser: (userId: string, targetUserId: string) => void;
  isFollowing: (userId: string | null | undefined, targetUserId: string) => boolean;
  isBlocked: (userId: string | null | undefined, targetUserId: string) => boolean;
  getFollowingUsers: (userId: string | null | undefined, limit?: number) => MockUser[];
  getBlockedUsers: (userId: string | null | undefined) => MockUser[];
};

export const useFollowingStore = create<FollowingState>((set, get) => ({
  followingByUser: {
    [mockCurrentUser.id]: [...SEED_FOLLOWING_IDS],
  },
  blockedByUser: {},
  follow: (userId, targetUserId) => {
    if (userId === targetUserId || get().isBlocked(userId, targetUserId)) {
      return;
    }

    set((state) => {
      const current = state.followingByUser[userId] ?? [];

      if (current.includes(targetUserId)) {
        return state;
      }

      return {
        followingByUser: {
          ...state.followingByUser,
          [userId]: [...current, targetUserId],
        },
      };
    });
  },
  unfollow: (userId, targetUserId) => {
    set((state) => {
      const current = state.followingByUser[userId] ?? [];
      return {
        followingByUser: {
          ...state.followingByUser,
          [userId]: current.filter((id) => id !== targetUserId),
        },
      };
    });
  },
  blockUser: (userId, targetUserId) => {
    set((state) => {
      const currentFollowing = state.followingByUser[userId] ?? [];
      const currentBlocked = state.blockedByUser[userId] ?? [];

      return {
        followingByUser: {
          ...state.followingByUser,
          [userId]: currentFollowing.filter((id) => id !== targetUserId),
        },
        blockedByUser: {
          ...state.blockedByUser,
          [userId]: currentBlocked.includes(targetUserId)
            ? currentBlocked
            : [...currentBlocked, targetUserId],
        },
      };
    });
  },
  unblockUser: (userId, targetUserId) => {
    set((state) => {
      const currentBlocked = state.blockedByUser[userId] ?? [];

      return {
        blockedByUser: {
          ...state.blockedByUser,
          [userId]: currentBlocked.filter((id) => id !== targetUserId),
        },
      };
    });
  },
  isFollowing: (userId, targetUserId) => {
    if (!userId) {
      return false;
    }

    return (get().followingByUser[userId] ?? []).includes(targetUserId);
  },
  isBlocked: (userId, targetUserId) => {
    if (!userId) {
      return false;
    }

    return (get().blockedByUser[userId] ?? []).includes(targetUserId);
  },
  getFollowingUsers: (userId, limit = 12) => {
    if (!userId) {
      return [];
    }

    const followingIds = get().followingByUser[userId] ?? [];
    const blockedIds = new Set(get().blockedByUser[userId] ?? []);

    return followingIds
      .filter((id) => !blockedIds.has(id))
      .map((id) => getUserById(id))
      .filter((user): user is MockUser => user != null)
      .slice(0, limit);
  },
  getBlockedUsers: (userId) => {
    if (!userId) {
      return [];
    }

    return (get().blockedByUser[userId] ?? [])
      .map((id) => getUserById(id))
      .filter((user): user is MockUser => user != null);
  },
}));
