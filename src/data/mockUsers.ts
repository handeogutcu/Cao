import type { MockUser } from '@/types/models';
import { BlacklistStatus, UserRole } from '@/types/enums';

const AVATAR_MALE_1 =
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop';
const AVATAR_FEMALE_1 =
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop';
const AVATAR_MALE_2 =
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop';
const AVATAR_FEMALE_2 =
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop';
const AVATAR_MALE_3 =
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop';
const AVATAR_FEMALE_3 =
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop';
const AVATAR_MALE_4 =
  'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=200&h=200&fit=crop';
const AVATAR_FEMALE_4 =
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200&h=200&fit=crop';

export const mockFriends: string[] = [
  AVATAR_FEMALE_1,
  AVATAR_MALE_2,
  AVATAR_FEMALE_2,
  AVATAR_MALE_3,
  AVATAR_FEMALE_3,
  AVATAR_MALE_4,
];

export const mockCurrentUser: MockUser = {
  id: 'user-current',
  displayName: 'Omar Al Khaleeji',
  username: 'omarkhaleeji',
  avatarUrl: AVATAR_MALE_1,
  role: UserRole.Host,
  bio: 'Curated nightlife host in Dubai. Villa parties, rooftops, and invite-only experiences.',
  city: 'Dubai',
  instagram: '@omarkhaleeji',
  tiktok: '@omarkhaleeji',
  verified: true,
  rating: 4.9,
  reputationScore: 92,
  trustScore: 96,
  reportsCount: 0,
  blacklistStatus: BlacklistStatus.None,
  eventsJoined: 24,
  eventsHosted: 11,
  eventsSaved: 18,
  friendsCount: 128,
  ticketsCount: 8,
};

const hostElena: MockUser = {
  id: 'user-host-mykonos',
  displayName: 'Elena Papadaki',
  avatarUrl: AVATAR_FEMALE_4,
  role: UserRole.Host,
  bio: 'Mykonos villa experiences and sunset gatherings.',
  city: 'Mykonos',
  verified: true,
  rating: 4.8,
  reputationScore: 88,
  trustScore: 91,
  reportsCount: 0,
  blacklistStatus: BlacklistStatus.None,
  eventsJoined: 18,
  eventsHosted: 9,
  friendsCount: 84,
  ticketsCount: 0,
};

const hostMarco: MockUser = {
  id: 'user-host-ibiza',
  displayName: 'Marco Silva',
  avatarUrl: AVATAR_MALE_3,
  role: UserRole.Host,
  bio: 'Beach club nights and Balearic energy.',
  city: 'Ibiza',
  verified: true,
  rating: 4.7,
  reputationScore: 85,
  trustScore: 89,
  reportsCount: 0,
  blacklistStatus: BlacklistStatus.None,
  eventsJoined: 31,
  eventsHosted: 14,
  friendsCount: 210,
  ticketsCount: 0,
};

const hostClaire: MockUser = {
  id: 'user-host-monaco',
  displayName: 'Claire Dubois',
  avatarUrl: AVATAR_FEMALE_2,
  role: UserRole.Host,
  bio: 'Yacht soirées on the Côte d\'Azur.',
  city: 'Monaco',
  verified: true,
  rating: 5.0,
  reputationScore: 95,
  trustScore: 94,
  reportsCount: 0,
  blacklistStatus: BlacklistStatus.None,
  eventsJoined: 12,
  eventsHosted: 7,
  friendsCount: 56,
  ticketsCount: 0,
};

const hostJames: MockUser = {
  id: 'user-host-london',
  displayName: 'James Whitmore',
  username: 'jameswhitmore',
  avatarUrl: AVATAR_MALE_2,
  role: UserRole.Host,
  bio: 'Intimate private dinners and members-only tables. Hosting invitation-only experiences, curated evenings, and private gatherings across London. Every table is hand-picked, every guest vetted, and every night designed to feel effortlessly exclusive. From Mayfair townhouses to Shoreditch lofts, each venue is chosen for atmosphere, privacy, and the kind of crowd that makes the room feel alive without trying too hard.',
  city: 'London',
  verified: true,
  rating: 4.9,
  reputationScore: 90,
  trustScore: 93,
  reportsCount: 0,
  blacklistStatus: BlacklistStatus.None,
  eventsJoined: 22,
  eventsHosted: 8,
  friendsCount: 67,
  ticketsCount: 0,
};

const hostSofia: MockUser = {
  id: 'user-host-nyc',
  displayName: 'Sofia Martinez',
  avatarUrl: AVATAR_FEMALE_3,
  role: UserRole.Host,
  bio: 'Founder circles and curated networking nights.',
  city: 'New York',
  verified: true,
  rating: 4.8,
  reputationScore: 87,
  trustScore: 90,
  reportsCount: 0,
  blacklistStatus: BlacklistStatus.None,
  eventsJoined: 40,
  eventsHosted: 16,
  friendsCount: 312,
  ticketsCount: 0,
};

const hostTyler: MockUser = {
  id: 'user-host-la',
  displayName: 'Tyler Brooks',
  avatarUrl: AVATAR_MALE_4,
  role: UserRole.Host,
  bio: 'Concert afterparties and LA nightlife.',
  city: 'Los Angeles',
  verified: true,
  rating: 4.7,
  reputationScore: 83,
  trustScore: 88,
  reportsCount: 0,
  blacklistStatus: BlacklistStatus.None,
  eventsJoined: 28,
  eventsHosted: 12,
  friendsCount: 145,
  ticketsCount: 0,
};

const guestLina: MockUser = {
  id: 'user-guest-lina',
  displayName: 'Lina Chen',
  avatarUrl: AVATAR_FEMALE_1,
  role: UserRole.Guest,
  bio: 'Always chasing the next rooftop sunset.',
  city: 'Dubai',
  verified: false,
  rating: 4.6,
  reputationScore: 72,
  trustScore: 88,
  reportsCount: 0,
  blacklistStatus: BlacklistStatus.None,
  eventsJoined: 9,
  eventsHosted: 0,
  friendsCount: 42,
  ticketsCount: 3,
};

const guestNoah: MockUser = {
  id: 'user-guest-noah',
  displayName: 'Noah Williams',
  avatarUrl: AVATAR_MALE_2,
  role: UserRole.Guest,
  bio: 'Yacht weekends and invite-only dinners.',
  city: 'London',
  verified: true,
  rating: 4.5,
  reputationScore: 68,
  trustScore: 85,
  reportsCount: 0,
  blacklistStatus: BlacklistStatus.None,
  eventsJoined: 14,
  eventsHosted: 0,
  friendsCount: 89,
  ticketsCount: 2,
};

const guestAmira: MockUser = {
  id: 'user-guest-amira',
  displayName: 'Amira Hassan',
  avatarUrl: AVATAR_FEMALE_3,
  role: UserRole.Guest,
  bio: 'Beach clubs and villa parties.',
  city: 'Dubai',
  verified: true,
  rating: 4.7,
  reputationScore: 79,
  trustScore: 92,
  reportsCount: 0,
  blacklistStatus: BlacklistStatus.None,
  eventsJoined: 17,
  eventsHosted: 0,
  friendsCount: 103,
  ticketsCount: 4,
};

const guestLuca: MockUser = {
  id: 'user-guest-luca',
  displayName: 'Luca Romano',
  avatarUrl: AVATAR_MALE_3,
  role: UserRole.Guest,
  bio: 'Networking and founders events.',
  city: 'New York',
  verified: false,
  rating: 4.4,
  reputationScore: 65,
  trustScore: 82,
  reportsCount: 0,
  blacklistStatus: BlacklistStatus.None,
  eventsJoined: 6,
  eventsHosted: 0,
  friendsCount: 28,
  ticketsCount: 1,
};

const guestZoe: MockUser = {
  id: 'user-guest-zoe',
  displayName: 'Zoe Park',
  avatarUrl: AVATAR_FEMALE_2,
  role: UserRole.Guest,
  bio: 'Concert afterparties and late-night vibes.',
  city: 'Los Angeles',
  verified: false,
  rating: 4.3,
  reputationScore: 61,
  trustScore: 80,
  reportsCount: 0,
  blacklistStatus: BlacklistStatus.None,
  eventsJoined: 11,
  eventsHosted: 0,
  friendsCount: 55,
  ticketsCount: 2,
};

const guestAlexis: MockUser = {
  id: 'user-guest-alexis',
  displayName: 'Alexis Voss',
  avatarUrl: AVATAR_FEMALE_4,
  role: UserRole.Guest,
  bio: 'VIP guest — villa parties and yacht weekends.',
  city: 'Monaco',
  verified: true,
  rating: 4.9,
  reputationScore: 91,
  trustScore: 97,
  reportsCount: 0,
  blacklistStatus: BlacklistStatus.None,
  eventsJoined: 32,
  eventsHosted: 0,
  friendsCount: 178,
  ticketsCount: 8,
};

const guestMarcus: MockUser = {
  id: 'user-guest-marcus',
  displayName: 'Marcus Cole',
  avatarUrl: AVATAR_MALE_4,
  role: UserRole.Guest,
  bio: 'Regular on the Dubai rooftop circuit.',
  city: 'Dubai',
  verified: true,
  rating: 4.8,
  reputationScore: 86,
  trustScore: 94,
  reportsCount: 0,
  blacklistStatus: BlacklistStatus.None,
  eventsJoined: 21,
  eventsHosted: 0,
  friendsCount: 94,
  ticketsCount: 5,
};

export const mockHosts: MockUser[] = [
  mockCurrentUser,
  hostElena,
  hostMarco,
  hostClaire,
  hostJames,
  hostSofia,
  hostTyler,
];

export const mockUsers: MockUser[] = [
  mockCurrentUser,
  hostElena,
  hostMarco,
  hostClaire,
  hostJames,
  hostSofia,
  hostTyler,
  guestLina,
  guestNoah,
  guestAmira,
  guestLuca,
  guestZoe,
  guestAlexis,
  guestMarcus,
];

export function getUserById(id: string): MockUser | undefined {
  return mockUsers.find((user) => user.id === id);
}
