import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { ROUTES } from '@/constants/routes';

export type SearchOriginTab =
  | typeof ROUTES.HomeTab
  | typeof ROUTES.ProfileTab
  | typeof ROUTES.ExploreTab;

export type RootStackParamList = {
  [ROUTES.Splash]: undefined;
  [ROUTES.Onboarding]: undefined;
  [ROUTES.Auth]: { mode?: 'login' | 'signup' } | undefined;
  [ROUTES.JoinCao]: undefined;
  [ROUTES.Main]: NavigatorScreenParams<MainTabParamList>;
};

export type HomeStackParamList = {
  [ROUTES.HomeFeed]: undefined;
  [ROUTES.EventDetail]: { eventId: string; invite?: string };
  [ROUTES.ExploreMap]: undefined;
  [ROUTES.Notifications]: undefined;
  [ROUTES.Search]: { originTab?: SearchOriginTab } | undefined;
  [ROUTES.RSVPConfirmation]: {
    eventId: string;
    mode?: 'pending' | 'confirmed';
    source?: 'invite_link_guest';
  };
};

export type ExploreStackParamList = {
  [ROUTES.ExploreMap]: undefined;
  [ROUTES.EventDetail]: { eventId: string; invite?: string };
};

export type CreateStackParamList = {
  [ROUTES.CreateHub]: undefined;
  [ROUTES.CreateEvent]: undefined;
  [ROUTES.EditEvent]: { eventId: string };
  [ROUTES.GuestList]: { eventId: string };
  [ROUTES.HostGuests]: undefined;
  [ROUTES.TicketScannerPlaceholder]: { eventId: string };
  [ROUTES.Invite]: { eventId: string };
};

export type ProfileStackParamList = {
  [ROUTES.Profile]: undefined;
  [ROUTES.JoinCao]: undefined;
  [ROUTES.EditProfile]: undefined;
  [ROUTES.ProfileEvents]: { initialTab?: 'joined' | 'hosted' | 'saved' };
  [ROUTES.ProfilePrivacy]: undefined;
  [ROUTES.ProfileBlockedUsers]: undefined;
  [ROUTES.TicketDetail]: { ticketId: string };
  [ROUTES.WalletPlaceholder]: { ticketId: string };
};

export type MainTabParamList = {
  [ROUTES.HomeTab]: NavigatorScreenParams<HomeStackParamList>;
  [ROUTES.ExploreTab]: NavigatorScreenParams<ExploreStackParamList>;
  [ROUTES.CreateTab]: NavigatorScreenParams<CreateStackParamList>;
  [ROUTES.ProfileTab]: NavigatorScreenParams<ProfileStackParamList>;
};

export type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;

export type HomeStackScreenProps<T extends keyof HomeStackParamList> =
  NativeStackScreenProps<HomeStackParamList, T>;

export type ExploreStackScreenProps<T extends keyof ExploreStackParamList> =
  NativeStackScreenProps<ExploreStackParamList, T>;

export type CreateStackScreenProps<T extends keyof CreateStackParamList> =
  NativeStackScreenProps<CreateStackParamList, T>;

export type TicketsStackParamList = {
  [ROUTES.Tickets]: undefined;
  [ROUTES.TicketDetail]: { ticketId: string };
  [ROUTES.WalletPlaceholder]: { ticketId: string };
};

export type TicketsStackScreenProps<T extends keyof TicketsStackParamList> =
  NativeStackScreenProps<TicketsStackParamList, T>;

export type ProfileStackScreenProps<T extends keyof ProfileStackParamList> =
  NativeStackScreenProps<ProfileStackParamList, T>;

export type MainTabScreenProps<T extends keyof MainTabParamList> = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, T>,
  RootStackScreenProps<typeof ROUTES.Main>
>;

export type HomeTabScreenProps<T extends keyof HomeStackParamList> = CompositeScreenProps<
  HomeStackScreenProps<T>,
  BottomTabScreenProps<MainTabParamList, typeof ROUTES.HomeTab>
>;

export type ExploreTabScreenProps<T extends keyof ExploreStackParamList> = CompositeScreenProps<
  ExploreStackScreenProps<T>,
  BottomTabScreenProps<MainTabParamList, typeof ROUTES.ExploreTab>
>;

export type CreateTabScreenProps<T extends keyof CreateStackParamList> = CompositeScreenProps<
  CreateStackScreenProps<T>,
  BottomTabScreenProps<MainTabParamList, typeof ROUTES.CreateTab>
>;

export type TicketsTabScreenProps<T extends keyof TicketsStackParamList> =
  TicketsStackScreenProps<T>;

export type ProfileTabScreenProps<T extends keyof ProfileStackParamList> = CompositeScreenProps<
  ProfileStackScreenProps<T>,
  BottomTabScreenProps<MainTabParamList, typeof ROUTES.ProfileTab>
>;

export type SplashScreenProps = RootStackScreenProps<typeof ROUTES.Splash>;
export type OnboardingScreenProps = RootStackScreenProps<typeof ROUTES.Onboarding>;
export type AuthScreenProps = RootStackScreenProps<typeof ROUTES.Auth>;

export type HomeFeedScreenProps = HomeStackScreenProps<typeof ROUTES.HomeFeed>;
export type ExploreMapScreenProps = ExploreStackScreenProps<typeof ROUTES.ExploreMap>;
export type ExploreMapHomeScreenProps = HomeStackScreenProps<typeof ROUTES.ExploreMap>;
export type EventDetailScreenProps = HomeStackScreenProps<typeof ROUTES.EventDetail>;
export type NotificationsScreenProps = HomeStackScreenProps<typeof ROUTES.Notifications>;
export type SearchScreenProps = HomeStackScreenProps<typeof ROUTES.Search>;
export type RSVPConfirmationScreenProps = HomeStackScreenProps<typeof ROUTES.RSVPConfirmation>;

export type CreateEventScreenProps = CreateStackScreenProps<typeof ROUTES.CreateEvent>;
export type CreateHubScreenProps = CreateStackScreenProps<typeof ROUTES.CreateHub>;
export type EditEventScreenProps = CreateStackScreenProps<typeof ROUTES.EditEvent>;
export type GuestListScreenProps = CreateStackScreenProps<typeof ROUTES.GuestList>;
export type HostGuestsScreenProps = CreateStackScreenProps<typeof ROUTES.HostGuests>;
export type TicketScannerPlaceholderScreenProps =
  CreateStackScreenProps<typeof ROUTES.TicketScannerPlaceholder>;
export type InviteScreenProps = CreateStackScreenProps<typeof ROUTES.Invite>;

export type TicketsScreenProps = TicketsStackScreenProps<typeof ROUTES.Tickets>;
export type TicketDetailScreenProps = ProfileStackScreenProps<typeof ROUTES.TicketDetail>;
export type WalletPlaceholderScreenProps = ProfileStackScreenProps<typeof ROUTES.WalletPlaceholder>;

export type ProfileScreenProps = ProfileStackScreenProps<typeof ROUTES.Profile>;
export type JoinCaoScreenProps = ProfileStackScreenProps<typeof ROUTES.JoinCao>;
export type EditProfileScreenProps = ProfileStackScreenProps<typeof ROUTES.EditProfile>;
export type ProfileEventsScreenProps = ProfileStackScreenProps<typeof ROUTES.ProfileEvents>;
export type ProfilePrivacyScreenProps = ProfileStackScreenProps<typeof ROUTES.ProfilePrivacy>;
export type ProfileBlockedUsersScreenProps =
  ProfileStackScreenProps<typeof ROUTES.ProfileBlockedUsers>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
