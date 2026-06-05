export const ROUTES = {
  Splash: 'Splash',
  Onboarding: 'Onboarding',
  Auth: 'Auth',
  Main: 'Main',
  HomeTab: 'HomeTab',
  ExploreTab: 'ExploreTab',
  CreateTab: 'CreateTab',
  ProfileTab: 'ProfileTab',
  HomeFeed: 'HomeFeed',
  ExploreMap: 'ExploreMap',
  CreateHub: 'CreateHub',
  CreateEvent: 'CreateEvent',
  Tickets: 'Tickets',
  Profile: 'Profile',
  EditProfile: 'EditProfile',
  ProfileEvents: 'ProfileEvents',
  ProfilePrivacy: 'ProfilePrivacy',
  ProfileBlockedUsers: 'ProfileBlockedUsers',
  EventDetail: 'EventDetail',
  TicketDetail: 'TicketDetail',
  Notifications: 'Notifications',
  Search: 'Search',
  WalletPlaceholder: 'WalletPlaceholder',
  GuestList: 'GuestList',
  HostGuests: 'HostGuests',
  TicketScannerPlaceholder: 'TicketScannerPlaceholder',
  Invite: 'Invite',
  EditEvent: 'EditEvent',
  RSVPConfirmation: 'RSVPConfirmation',
  JoinCao: 'JoinCao',
} as const;

export type RouteName = (typeof ROUTES)[keyof typeof ROUTES];

export const ROOT_ROUTES = [
  ROUTES.Splash,
  ROUTES.Onboarding,
  ROUTES.Auth,
  ROUTES.JoinCao,
  ROUTES.Main,
] as const;

export const MAIN_TAB_ROUTES = [
  ROUTES.HomeTab,
  ROUTES.ExploreTab,
  ROUTES.CreateTab,
  ROUTES.ProfileTab,
] as const;

export const HOME_STACK_ROUTES = [
  ROUTES.HomeFeed,
  ROUTES.EventDetail,
  ROUTES.ExploreMap,
  ROUTES.Notifications,
  ROUTES.Search,
  ROUTES.RSVPConfirmation,
] as const;

export const EXPLORE_STACK_ROUTES = [
  ROUTES.ExploreMap,
  ROUTES.EventDetail,
] as const;

export const CREATE_STACK_ROUTES = [
  ROUTES.CreateHub,
  ROUTES.CreateEvent,
  ROUTES.EditEvent,
  ROUTES.GuestList,
  ROUTES.HostGuests,
  ROUTES.TicketScannerPlaceholder,
  ROUTES.Invite,
] as const;

export const TICKETS_STACK_ROUTES = [
  ROUTES.Tickets,
  ROUTES.TicketDetail,
  ROUTES.WalletPlaceholder,
] as const;

export const PROFILE_STACK_ROUTES = [
  ROUTES.Profile,
  ROUTES.JoinCao,
  ROUTES.EditProfile,
  ROUTES.ProfileEvents,
  ROUTES.ProfilePrivacy,
  ROUTES.ProfileBlockedUsers,
  ROUTES.TicketDetail,
  ROUTES.WalletPlaceholder,
] as const;
