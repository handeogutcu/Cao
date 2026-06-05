import type { MockEvent } from '@/types/models';
import {
  EventCategory,
  EventStatus,
  EventType,
  EventVisibility,
} from '@/types/enums';
import { getUserById, mockCurrentUser } from '@/data/mockUsers';
import {
  filterDiscoverableEvents,
  type EventDiscoveryContext,
} from '@/utils/eventDiscovery';

const COVER_VILLA =
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&h=800&fit=crop';
const COVER_ROOFTOP =
  'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&h=800&fit=crop';
const COVER_BEACH =
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&h=800&fit=crop';
const COVER_YACHT =
  'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&h=800&fit=crop';
const COVER_GARDEN =
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&h=800&fit=crop';
const COVER_NETWORKING =
  'https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200&h=800&fit=crop';
const COVER_CONCERT =
  'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&h=800&fit=crop';
const COVER_POOL =
  'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&h=800&fit=crop';
const COVER_HOUSE =
  'https://images.unsplash.com/photo-1516455207990-7a41ce80f7fa?w=1200&h=800&fit=crop';

const GUEST_AVATARS = [
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop',
];

function requireHost(hostId: string) {
  const host = getUserById(hostId);
  if (!host) {
    throw new Error(`Mock host not found: ${hostId}`);
  }
  return host;
}

export const mockEvents: MockEvent[] = [
  {
    id: 'event-sunset-villa',
    title: 'Sunset Villa Party',
    category: EventCategory.VillaParty,
    eventType: EventType.InviteOnly,
    coverImage: COVER_VILLA,
    city: 'Mykonos',
    locationName: 'Aegean Cliff Villa',
    address: 'Agios Ioannis Diakoftis, Mykonos 846 00, Greece',
    latitude: 37.4162,
    longitude: 25.3962,
    addressHidden: true,
    addressUnlocked: false,
    autoUnlockHoursBefore: 4,
    addressManuallyUnlocked: false,
    date: '2026-06-14',
    startTime: '18:30',
    endTime: '02:00',
    host: requireHost('user-host-mykonos'),
    hostVerified: true,
    hostRating: 4.8,
    price: null,
    currency: 'EUR',
    capacity: 40,
    goingCount: 32,
    tags: ['villa-party', 'sunset', 'champagne', 'invite-only'],
    approvalRequired: true,
    visibility: EventVisibility.InviteOnly,
    status: EventStatus.Published,
    description:
      'Golden-hour villa gathering on the Aegean cliffs. Champagne welcome, curated guest list, and an after-dark DJ set as the sun dips below the horizon. Dress for the breeze — this is Mykonos at its most intimate.',
    dressCode: 'Resort chic — linen, silk, and statement sandals',
    ageLimit: 21,
    guestAvatars: GUEST_AVATARS.slice(0, 4),
    reEntryAllowed: false,
    qrRefreshIntervalSeconds: 45,
    maxScanCountPerTicket: 1,
    coHostIds: ['user-guest-lina'],
    invitedUserIds: [],
    feedVisible: false,
  },
  {
    id: 'event-yacht-party',
    title: 'Yacht Night',
    category: EventCategory.YachtParty,
    eventType: EventType.InviteOnly,
    coverImage: COVER_YACHT,
    city: 'Monaco',
    locationName: 'Port Hercule Marina',
    address: 'Quai Antoine 1er, 98000 Monaco',
    latitude: 43.7355,
    longitude: 7.4246,
    addressHidden: true,
    addressUnlocked: false,
    autoUnlockHoursBefore: null,
    addressManuallyUnlocked: false,
    date: '2026-07-05',
    startTime: '19:00',
    endTime: '02:30',
    host: requireHost('user-host-monaco'),
    hostVerified: true,
    hostRating: 5.0,
    price: null,
    currency: 'EUR',
    capacity: 30,
    goingCount: 28,
    tags: ['yacht-party', 'monaco', 'côte-d-azur', 'invite-only'],
    approvalRequired: true,
    visibility: EventVisibility.InviteOnly,
    status: EventStatus.Published,
    description:
      'Private departure from Port Hercule aboard a 45-meter yacht. Champagne service, Mediterranean sunset cruise, and a handpicked crowd of 30. Marina details unlock only for approved guests.',
    dressCode: 'Nautical elegance — blazer optional, no flip-flops',
    ageLimit: 21,
    guestAvatars: GUEST_AVATARS.slice(0, 3),
    reEntryAllowed: false,
    qrRefreshIntervalSeconds: 45,
    maxScanCountPerTicket: 1,
    invitedUserIds: ['user-current'],
    feedVisible: true,
  },
  {
    id: 'event-rooftop-party',
    title: 'Rooftop Dinner',
    category: EventCategory.RooftopParty,
    eventType: EventType.Free,
    coverImage: COVER_ROOFTOP,
    city: 'Dubai',
    locationName: 'Skyline Terrace — DIFC',
    address: 'Gate Village 10, DIFC, Dubai, UAE',
    latitude: 25.2138,
    longitude: 55.2825,
    addressHidden: false,
    addressUnlocked: true,
    autoUnlockHoursBefore: null,
    addressManuallyUnlocked: false,
    date: '2026-05-24',
    startTime: '20:00',
    endTime: '01:00',
    host: mockCurrentUser,
    hostVerified: true,
    hostRating: 4.9,
    price: null,
    currency: 'AED',
    capacity: 48,
    goingCount: 41,
    tags: ['rooftop-dinner', 'skyline', 'fine-dining', 'dubai'],
    approvalRequired: true,
    visibility: EventVisibility.Private,
    status: EventStatus.Live,
    description:
      'Elevated dining above DIFC with a four-course tasting menu, skyline views, and a late-night DJ set. Every seat is curated — request access and the host will review your profile before confirming.',
    dressCode: 'Smart evening — no sportswear or sneakers',
    ageLimit: 21,
    guestAvatars: GUEST_AVATARS,
    reEntryAllowed: true,
    qrRefreshIntervalSeconds: 60,
    maxScanCountPerTicket: 2,
  },
  {
    id: 'event-beach-club',
    title: 'Beach Club Evening',
    category: EventCategory.BeachEvent,
    eventType: EventType.Free,
    coverImage: COVER_BEACH,
    city: 'Ibiza',
    locationName: 'Cala Comte Beach Club',
    address: 'Carrer de Cala Comte, 07829 Sant Josep de sa Talaia, Spain',
    latitude: 38.9587,
    longitude: 1.2142,
    addressHidden: false,
    addressUnlocked: true,
    autoUnlockHoursBefore: 2,
    addressManuallyUnlocked: false,
    date: '2026-06-21',
    startTime: '17:00',
    endTime: '01:00',
    host: requireHost('user-host-ibiza'),
    hostVerified: true,
    hostRating: 4.7,
    price: null,
    currency: 'EUR',
    capacity: 120,
    goingCount: 98,
    tags: ['beach-club', 'sunset', 'pool', 'ibiza'],
    approvalRequired: true,
    visibility: EventVisibility.Private,
    status: EventStatus.Published,
    description:
      'Open-air beach club takeover with pool access, Balearic sunset DJs, and re-entry for approved guests. Arrive before golden hour for the best tables — your QR is your pass.',
    dressCode: 'Beach glam — swimwear with cover-up required',
    ageLimit: 18,
    guestAvatars: GUEST_AVATARS.slice(0, 5),
    reEntryAllowed: true,
    qrRefreshIntervalSeconds: 30,
    maxScanCountPerTicket: 3,
  },
  {
    id: 'event-networking-night',
    title: 'Private Networking Night',
    category: EventCategory.Networking,
    eventType: EventType.Free,
    coverImage: COVER_NETWORKING,
    city: 'New York',
    locationName: 'SoHo Founder Loft',
    address: '72 Spring St, New York, NY 10012, USA',
    latitude: 40.7223,
    longitude: -73.9972,
    addressHidden: false,
    addressUnlocked: true,
    autoUnlockHoursBefore: null,
    addressManuallyUnlocked: false,
    date: '2026-05-30',
    startTime: '18:00',
    endTime: '22:00',
    host: requireHost('user-host-nyc'),
    hostVerified: true,
    hostRating: 4.8,
    price: null,
    currency: 'USD',
    capacity: 60,
    goingCount: 44,
    tags: ['networking', 'founders', 'private', 'soho'],
    approvalRequired: false,
    visibility: EventVisibility.Public,
    status: EventStatus.Published,
    description:
      'An intimate founder mixer in a private SoHo loft. Lightning intros, curated attendees, and no approval gate — walk in, grab a drink, and leave with three new connections.',
    dressCode: 'Smart casual — polished but relaxed',
    ageLimit: 18,
    guestAvatars: GUEST_AVATARS.slice(1, 5),
    reEntryAllowed: true,
    qrRefreshIntervalSeconds: 90,
    maxScanCountPerTicket: 2,
  },
  {
    id: 'event-concert-afterparty',
    title: 'Concert Afterparty',
    category: EventCategory.ConcertAfterparty,
    eventType: EventType.Free,
    coverImage: COVER_CONCERT,
    city: 'Los Angeles',
    locationName: 'Hollywood Warehouse Loft',
    address: '1640 N Cahuenga Blvd, Los Angeles, CA 90028, USA',
    latitude: 34.1016,
    longitude: -118.3294,
    addressHidden: false,
    addressUnlocked: true,
    autoUnlockHoursBefore: 1,
    addressManuallyUnlocked: false,
    date: '2026-05-23',
    startTime: '23:30',
    endTime: '04:00',
    host: requireHost('user-host-la'),
    hostVerified: true,
    hostRating: 4.7,
    price: null,
    currency: 'USD',
    capacity: 200,
    goingCount: 167,
    tags: ['concert-afterparty', 'warehouse', 'live-dj', 'la'],
    approvalRequired: true,
    visibility: EventVisibility.Private,
    status: EventStatus.Live,
    description:
      'The show ends — the night begins. Post-show warehouse afterparty with live DJ, dynamic QR check-in, and re-entry tokens for approved guests. All black encouraged.',
    dressCode: 'All black encouraged',
    ageLimit: 21,
    guestAvatars: GUEST_AVATARS,
    reEntryAllowed: true,
    qrRefreshIntervalSeconds: 30,
    maxScanCountPerTicket: 3,
  },
  {
    id: 'event-secret-garden-dinner',
    title: 'Secret Garden Dinner',
    category: EventCategory.PrivateDinner,
    eventType: EventType.Free,
    coverImage: COVER_GARDEN,
    city: 'London',
    locationName: 'Hidden Mayfair Garden',
    address: '45 Park Lane, Mayfair, London W1K 1PN, UK',
    latitude: 51.5089,
    longitude: -0.1524,
    addressHidden: true,
    addressUnlocked: false,
    autoUnlockHoursBefore: 24,
    addressManuallyUnlocked: false,
    date: '2026-06-07',
    startTime: '20:00',
    endTime: '23:30',
    host: requireHost('user-host-london'),
    hostVerified: true,
    hostRating: 4.9,
    price: null,
    currency: 'GBP',
    capacity: 16,
    goingCount: 12,
    tags: ['secret-garden', 'private-dinner', 'mayfair', 'chef-table'],
    approvalRequired: true,
    visibility: EventVisibility.Private,
    status: EventStatus.Published,
    description:
      'Sixteen seats at a candlelit garden table in Mayfair. Seasonal tasting menu, natural wine pairing, and a vetted guest list. The exact address reveals only after the host approves your request.',
    dressCode: 'Black tie optional — elegant evening wear',
    ageLimit: 21,
    guestAvatars: GUEST_AVATARS.slice(0, 4),
    reEntryAllowed: false,
    qrRefreshIntervalSeconds: 60,
    maxScanCountPerTicket: 1,
  },
  {
    id: 'event-private-house',
    title: 'Penthouse House Party',
    category: EventCategory.HouseParty,
    eventType: EventType.InviteOnly,
    coverImage: COVER_HOUSE,
    city: 'Dubai',
    locationName: 'Downtown Penthouse',
    address: 'Boulevard Plaza, Downtown Dubai, UAE',
    latitude: 25.1972,
    longitude: 55.2744,
    addressHidden: true,
    addressUnlocked: false,
    autoUnlockHoursBefore: 3,
    addressManuallyUnlocked: false,
    date: '2026-05-25',
    startTime: '21:00',
    endTime: '03:00',
    host: mockCurrentUser,
    hostVerified: true,
    hostRating: 4.8,
    price: null,
    currency: 'AED',
    capacity: 25,
    goingCount: 0,
    tags: ['house-party', 'penthouse', 'invite-only', 'dubai'],
    approvalRequired: true,
    visibility: EventVisibility.InviteOnly,
    status: EventStatus.Published,
    description:
      'An invite-only penthouse gathering above Downtown Dubai. Curated guest list, skyline views, and host approval required.',
    dressCode: 'Smart casual',
    ageLimit: 21,
    guestAvatars: GUEST_AVATARS.slice(0, 3),
    reEntryAllowed: false,
    qrRefreshIntervalSeconds: 45,
    maxScanCountPerTicket: 1,
    invitedUserIds: ['user-current'],
    feedVisible: false,
  },
  {
    id: 'event-house-social',
    title: 'Loft House Social',
    category: EventCategory.HouseParty,
    eventType: EventType.Free,
    coverImage: COVER_HOUSE,
    city: 'London',
    locationName: 'Shoreditch Loft',
    address: '145 Shoreditch High St, London E1 6JE, UK',
    latitude: 51.5245,
    longitude: -0.0789,
    addressHidden: false,
    addressUnlocked: true,
    autoUnlockHoursBefore: null,
    addressManuallyUnlocked: false,
    date: '2026-06-12',
    startTime: '20:00',
    endTime: '01:00',
    host: requireHost('user-host-london'),
    hostVerified: true,
    hostRating: 4.7,
    price: null,
    currency: 'GBP',
    capacity: 40,
    goingCount: 0,
    tags: ['house-party', 'loft', 'shoreditch'],
    approvalRequired: true,
    visibility: EventVisibility.Public,
    status: EventStatus.Published,
    description:
      'A relaxed house social in a Shoreditch loft. Request access and meet the host before you arrive.',
    dressCode: 'Casual chic',
    ageLimit: 18,
    guestAvatars: GUEST_AVATARS.slice(0, 4),
    reEntryAllowed: true,
    qrRefreshIntervalSeconds: 60,
    maxScanCountPerTicket: 2,
  },
  {
    id: 'event-poolside-social',
    title: 'Poolside Social',
    category: EventCategory.VillaParty,
    eventType: EventType.Free,
    coverImage: COVER_POOL,
    city: 'Dubai',
    locationName: 'Palm Jumeirah Villa',
    address: 'Frond M, Palm Jumeirah, Dubai, UAE',
    latitude: 25.1124,
    longitude: 55.139,
    addressHidden: true,
    addressUnlocked: false,
    autoUnlockHoursBefore: 2,
    addressManuallyUnlocked: false,
    date: '2026-05-28',
    startTime: '16:00',
    endTime: '22:00',
    host: mockCurrentUser,
    hostVerified: true,
    hostRating: 4.6,
    price: null,
    currency: 'AED',
    capacity: 35,
    goingCount: 22,
    tags: ['poolside', 'villa', 'day-party', 'dubai'],
    approvalRequired: true,
    visibility: EventVisibility.Public,
    status: EventStatus.Published,
    description:
      'Afternoon poolside social at a private Palm villa. Sun loungers, curated playlist, and a guest list kept intentionally small. Request access — the host reviews every profile.',
    dressCode: 'Resort casual — swimwear welcome with cover-up',
    ageLimit: 21,
    guestAvatars: GUEST_AVATARS.slice(0, 3),
    reEntryAllowed: true,
    qrRefreshIntervalSeconds: 60,
    maxScanCountPerTicket: 2,
  },
];

export function getEventById(id: string): MockEvent | undefined {
  return mockEvents.find((event) => event.id === id);
}

export function getEventsByHost(hostId: string): MockEvent[] {
  return mockEvents.filter((event) => event.host.id === hostId);
}

export function getTrendingEvents(context: EventDiscoveryContext = {}): MockEvent[] {
  const tonight = '2026-05-23';
  const trending = [...mockEvents]
    .filter(
      (event) => event.date === tonight || event.status === EventStatus.Live,
    )
    .sort((a, b) => a.date.localeCompare(b.date));

  return filterDiscoverableEvents(trending, context);
}

export function getEventsByCity(
  city: string,
  context: EventDiscoveryContext = {},
): MockEvent[] {
  const events = mockEvents.filter(
    (event) => event.city.toLowerCase() === city.toLowerCase(),
  );

  return filterDiscoverableEvents(events, context);
}

export function getEventsByCategory(
  category: MockEvent['category'],
  context: EventDiscoveryContext = {},
): MockEvent[] {
  const events = mockEvents.filter((event) => event.category === category);
  return filterDiscoverableEvents(events, context);
}

export function getDiscoverableEvents(context: EventDiscoveryContext = {}): MockEvent[] {
  return filterDiscoverableEvents(mockEvents, context);
}
