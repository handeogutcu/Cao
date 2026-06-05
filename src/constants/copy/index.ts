import { commonCopy } from './commonCopy';
import { createEventCopy } from './createEventCopy';
import { emptyStateCopy } from './emptyStateCopy';
import { eventCopy } from './eventCopy';
import { homeCopy } from './homeCopy';
import { hostCopy, profileHostCopy } from './hostCopy';
import { notificationCopy } from './notificationCopy';
import { profileBaseCopy } from './profileCopy';
import { ticketCopy } from './ticketCopy';

export { formatCopy } from './commonCopy';

export const copy = {
  ...commonCopy,
  ...createEventCopy,
  ...homeCopy,
  ...eventCopy,
  ...ticketCopy,
  ...hostCopy,
  ...notificationCopy,
  ...emptyStateCopy,
  profile: {
    ...profileBaseCopy,
    ...profileHostCopy,
  },
} as const;

export type Copy = typeof copy;

export { commonCopy } from './commonCopy';
export { homeCopy } from './homeCopy';
export { eventCopy } from './eventCopy';
export { createEventCopy } from './createEventCopy';
export { ticketCopy } from './ticketCopy';
export { profileBaseCopy } from './profileCopy';
export { hostCopy, profileHostCopy } from './hostCopy';
export { emptyStateCopy } from './emptyStateCopy';
export { notificationCopy } from './notificationCopy';
