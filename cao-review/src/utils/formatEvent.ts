import { format, parseISO } from 'date-fns';

import { copy, formatCopy } from '@/constants/copy';
import { EventType } from '@/types/enums';
import type { MockEvent } from '@/types/models';

export function formatEventType(eventType: MockEvent['eventType']): string {
  switch (eventType) {
    case EventType.Free:
      return copy.eventType.free;
    case EventType.Paid:
      return copy.eventType.paid;
    case EventType.InviteOnly:
      return copy.eventType.inviteOnly;
    default:
      return copy.eventType.fallback;
  }
}

export function formatPrice(price: number | null, currency: string): string {
  if (price == null || price === 0) {
    return copy.common.free;
  }

  try {
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(price);
  } catch {
    return `${currency} ${price}`;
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
