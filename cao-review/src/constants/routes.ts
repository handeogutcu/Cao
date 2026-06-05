export const ROUTES = {
  Splash: 'Splash',
  Onboarding: 'Onboarding',
  Auth: 'Auth',
  Main: 'Main',
  HomeTab: 'HomeTab',
  CreateTab: 'CreateTab',
  TicketsTab: 'TicketsTab',
  ProfileTab: 'ProfileTab',
  HomeFeed: 'HomeFeed',
  ExploreMap: 'ExploreMap',
  CreateEvent: 'CreateEvent',
  Tickets: 'Tickets',
  Profile: 'Profile',
  EventDetail: 'EventDetail',
  TicketDetail: 'TicketDetail',
  Notifications: 'Notifications',
  WalletPlaceholder: 'WalletPlaceholder',
  HostDashboard: 'HostDashboard',
  GuestList: 'GuestList',
  TicketScannerPlaceholder: 'TicketScannerPlaceholder',
  MyEvents: 'MyEvents',
  Invite: 'Invite',
  EditEvent: 'EditEvent',
  RSVPConfirmation: 'RSVPConfirmation',
  Subscription: 'Subscription',
  Billing: 'Billing',
} as const;

export type RouteName = (typeof ROUTES)[keyof typeof ROUTES];

export const ROOT_ROUTES = [
  ROUTES.Splash,
  ROUTES.Onboarding,
  ROUTES.Auth,
  ROUTES.Main,
] as const;

export const MAIN_TAB_ROUTES = [
  ROUTES.HomeTab,
  ROUTES.CreateTab,
  ROUTES.TicketsTab,
  ROUTES.ProfileTab,
] as const;

export const HOME_STACK_ROUTES = [
  ROUTES.HomeFeed,
  ROUTES.EventDetail,
  ROUTES.ExploreMap,
  ROUTES.Notifications,
  ROUTES.RSVPConfirmation,
] as const;

export const CREATE_STACK_ROUTES = [ROUTES.CreateEvent, ROUTES.EditEvent] as const;

export const TICKETS_STACK_ROUTES = [
  ROUTES.Tickets,
  ROUTES.TicketDetail,
  ROUTES.WalletPlaceholder,
] as const;

export const PROFILE_STACK_ROUTES = [
  ROUTES.Profile,
  ROUTES.HostDashboard,
  ROUTES.GuestList,
  ROUTES.TicketScannerPlaceholder,
  ROUTES.MyEvents,
  ROUTES.Subscription,
  ROUTES.Billing,
  ROUTES.Invite,
] as const;
