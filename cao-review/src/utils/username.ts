import type { MockUser } from '@/types/models';

export function formatUsername(user: Pick<MockUser, 'id' | 'displayName'>): string {
  const slug = user.displayName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '')
    .slice(0, 20);

  if (slug.length > 0) {
    return `@${slug}`;
  }

  return `@${user.id.replace(/^user-/, '')}`;
}
