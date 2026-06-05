import { format, parseISO } from 'date-fns';

import { copy, formatCopy } from '@/constants/copy';
import { EventType } from '@/types/enums';
import type { MockEvent } from '@/types/models';

export function formatEventType(eventType: MockEvent['eventType']): string {
  switch (eventType) {
    case EventType.InviteOnly:
      return copy.eventType.inviteOnly;
    default:
      return copy.eventType.fallback;
  }
}

export function formatGoingCount(goingCount: number, capacity?: number): string {
  if (capacity != null) {
    return formatCopy(copy.eventDetail.goingCount.withCapacity, {
      going: goingCount,
      capacity,
    });
  }

  return formatCopy(copy.eventDetail.goingCount.only, { going: goingCount });
}

export function formatDateTime(date: string, startTime: string, endTime?: string): string {
  const dateLabel = format(parseISO(date), 'EEE, MMM d');
  const timeLabel = endTime ? `${startTime} – ${endTime}` : startTime;
  return `${dateLabel} · ${timeLabel}`;
}

export function formatEventCardLocationTime(event: MockEvent): string {
  return formatCopy(copy.eventCard.locationTime, {
    city: event.city,
    time: event.startTime,
  });
}

export function formatEventCardHost(event: MockEvent): string {
  return formatCopy(copy.eventCard.host, { name: event.host.displayName });
}
