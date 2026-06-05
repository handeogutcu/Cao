import { useCallback, useEffect, useState } from 'react';

import { buildEventInviteLink } from '@/constants/brand';
import { copy } from '@/constants/copy';
import { createInviteLink, getEventInviteCode } from '@/services/eventService';

type InviteLinkState = {
  inviteCode: string | null;
  inviteLink: string | null;
  expiresAt: string | null;
};

export function useEventInviteCode(eventId: string, enabled: boolean) {
  const [state, setState] = useState<InviteLinkState>({
    inviteCode: null,
    inviteLink: null,
    expiresAt: null,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadInviteCode = useCallback(async () => {
    if (!enabled) {
      return;
    }

    setIsLoading(true);
    setError(null);

    const result = await getEventInviteCode(eventId);
    setIsLoading(false);

    if (result.error) {
      setError(result.error.message);
      return;
    }

    const inviteCode = result.data;
    setState({
      inviteCode,
      inviteLink: inviteCode ? buildEventInviteLink(eventId, inviteCode) : null,
      expiresAt: null,
    });
  }, [enabled, eventId]);

  useEffect(() => {
    void loadInviteCode();
  }, [loadInviteCode]);

  const regenerateInviteCode = useCallback(async () => {
    if (!enabled) {
      return { success: false as const, error: copy.errors.eventNotFound };
    }

    setIsGenerating(true);
    setError(null);

    const result = await createInviteLink(eventId);
    setIsGenerating(false);

    if (result.error || !result.data) {
      const message = result.error?.message ?? copy.errors.eventNotFound;
      setError(message);
      return { success: false as const, error: message };
    }

    setState({
      inviteCode: result.data.inviteCode,
      inviteLink: result.data.inviteLink,
      expiresAt: result.data.expiresAt,
    });

    return { success: true as const };
  }, [enabled, eventId]);

  return {
    ...state,
    isLoading,
    isGenerating,
    error,
    refresh: loadInviteCode,
    regenerateInviteCode,
  };
}
