/** User-facing brand name (Unicode). */
export const BRAND_NAME = 'Ćao';

/** ASCII-safe brand identifier for code, URLs, and wallet payloads. */
export const BRAND_NAME_ASCII = 'Cao';

export const BRAND_TAGLINE = 'Discover. Connect. Experience.';

export const BRAND_PILLARS = 'Private • Trusted • Curated';

/** Base URL for legacy invite links (ASCII-safe). */
export const BRAND_INVITE_BASE_URL = 'https://cao.app/invite';

/** Base URL for event deep links (ASCII-safe). */
export const BRAND_EVENT_BASE_URL = 'https://cao.app';

export function buildEventInviteLink(eventId: string, inviteCode: string): string {
  const encodedCode = encodeURIComponent(inviteCode);
  return `${BRAND_EVENT_BASE_URL}/event/${eventId}?invite=${encodedCode}`;
}
