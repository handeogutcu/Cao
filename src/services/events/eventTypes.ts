import type { MockEvent } from '@/types/models';

export interface EventFilters {
  city?: string;
  category?: MockEvent['category'];
  hostId?: string;
  viewerUserId?: string | null;
  publicDiscoveryOnly?: boolean;
}

export interface InviteLinkResult {
  inviteCode: string;
  inviteLink: string;
  expiresAt: string;
}
