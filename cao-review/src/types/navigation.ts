import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { ROUTES } from '@/constants/routes';

export type RootStackParamList = {
  [ROUTES.Splash]: undefined;
  [ROUTES.Onboarding]: undefined;
  [ROUTES.Auth]: { mode?: 'login' | 'signup' } | undefined;
  [ROUTES.Main]: NavigatorScreenParams<MainTabParamList>;
};

export type HomeStackParamList = {
  [ROUTES.HomeFeed]: undefined;
  [ROUTES.EventDetail]: { eventId: string };
  [ROUTES.ExploreMap]: undefined;
  [ROUTES.Notifications]: undefined;
  [ROUTES.RSVPConfirmation]: { eventId: string; mode?: 'pending' | 'confirmed' };
};

export type CreateStackParamList = {
  [ROUTES.CreateEvent]: undefined;
  [ROUTES.EditEvent]: { eventId: string };
};

export type TicketsStackParamList = {
  [ROUTES.Tickets]: undefined;
  [ROUTES.TicketDetail]: { ticketId: string };
  [ROUTES.WalletPlaceholder]: { ticketId: string };
};

export type ProfileStackParamList = {
  [ROUTES.Profile]: undefined;
  [ROUTES.HostDashboard]: undefined;
  [ROUTES.GuestList]: { eventId: string };
  [ROUTES.TicketScannerPlaceholder]: { eventId: string };
  [ROUTES.MyEvents]: undefined;
  [ROUTES.Subscription]: undefined;
  [ROUTES.Billing]: undefined;
  [ROUTES.Invite]: { eventId: string };
};

export type MainTabParamList = {
  [ROUTES.HomeTab]: NavigatorScreenParams<HomeStackParamList>;
  [ROUTES.CreateTab]: NavigatorScreenParams<CreateStackParamList>;
  [ROUTES.TicketsTab]: NavigatorScreenParams<TicketsStackParamList>;
  [ROUTES.ProfileTab]: NavigatorScreenParams<ProfileStackParamList>;
};

export type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;

export type HomeStackScreenProps<T extends keyof HomeStackParamList> =
  NativeStackScreenProps<HomeStackParamList, T>;

export type CreateStackScreenProps<T extends keyof CreateStackParamList> =
  NativeStackScreenProps<CreateStackParamList, T>;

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

export type CreateTabScreenProps<T extends keyof CreateStackParamList> = CompositeScreenProps<
  CreateStackScreenProps<T>,
  BottomTabScreenProps<MainTabParamList, typeof ROUTES.CreateTab>
>;

export type TicketsTabScreenProps<T extends keyof TicketsStackParamList> = CompositeScreenProps<
  TicketsStackScreenProps<T>,
  BottomTabScreenProps<MainTabParamList, typeof ROUTES.TicketsTab>
>;

export type ProfileTabScreenProps<T extends keyof ProfileStackParamList> = CompositeScreenProps<
  ProfileStackScreenProps<T>,
  BottomTabScreenProps<MainTabParamList, typeof ROUTES.ProfileTab>
>;

export type SplashScreenProps = RootStackScreenProps<typeof ROUTES.Splash>;
export type OnboardingScreenProps = RootStackScreenProps<typeof ROUTES.Onboarding>;
export type AuthScreenProps = RootStackScreenProps<typeof ROUTES.Auth>;

export type HomeFeedScreenProps = HomeStackScreenProps<typeof ROUTES.HomeFeed>;
export type ExploreMapScreenProps = HomeStackScreenProps<typeof ROUTES.ExploreMap>;
export type EventDetailScreenProps = HomeStackScreenProps<typeof ROUTES.EventDetail>;
export type NotificationsScreenProps = HomeStackScreenProps<typeof ROUTES.Notifications>;
export type RSVPConfirmationScreenProps = HomeStackScreenProps<typeof ROUTES.RSVPConfirmation>;

export type CreateEventScreenProps = CreateStackScreenProps<typeof ROUTES.CreateEvent>;
export type EditEventScreenProps = CreateStackScreenProps<typeof ROUTES.EditEvent>;

export type TicketsScreenProps = TicketsStackScreenProps<typeof ROUTES.Tickets>;
export type TicketDetailScreenProps = TicketsStackScreenProps<typeof ROUTES.TicketDetail>;
export type WalletPlaceholderScreenProps = TicketsStackScreenProps<typeof ROUTES.WalletPlaceholder>;

export type ProfileScreenProps = ProfileStackScreenProps<typeof ROUTES.Profile>;
export type HostDashboardScreenProps = ProfileStackScreenProps<typeof ROUTES.HostDashboard>;
export type GuestListScreenProps = ProfileStackScreenProps<typeof ROUTES.GuestList>;
export type TicketScannerPlaceholderScreenProps =
  ProfileStackScreenProps<typeof ROUTES.TicketScannerPlaceholder>;
export type MyEventsScreenProps = ProfileStackScreenProps<typeof ROUTES.MyEvents>;
export type InviteScreenProps = ProfileStackScreenProps<typeof ROUTES.Invite>;
export type SubscriptionScreenProps = ProfileStackScreenProps<typeof ROUTES.Subscription>;
export type BillingScreenProps = ProfileStackScreenProps<typeof ROUTES.Billing>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
