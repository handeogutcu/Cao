import type { CreateEventForm, MockEvent } from '@/types/models';

export function mockEventToCreateEventForm(event: MockEvent): CreateEventForm {
  return {
    eventType: event.eventType,
    category: event.category,
    title: event.title,
    description: event.description,
    coverImage: event.coverImage,
    date: event.date,
    startTime: event.startTime,
    endTime: event.endTime,
    city: event.city,
    locationName: event.locationName,
    address: event.address,
    hideAddressUntilApproval: event.addressHidden,
    autoUnlockHoursBefore: event.autoUnlockHoursBefore,
    capacity: event.capacity,
    dressCode: event.dressCode,
    ageLimit: event.ageLimit,
    visibility: event.visibility,
    feedVisible: event.feedVisible ?? true,
    approvalRequired: event.approvalRequired,
    reEntryAllowed: event.reEntryAllowed,
    tags: event.tags,
    guestNote: '',
  };
}
