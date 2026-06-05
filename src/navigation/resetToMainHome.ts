import { CommonActions, type NavigationProp } from '@react-navigation/native';

import { ROUTES } from '@/constants/routes';
import type { RootStackParamList } from '@/types/navigation';

import { navigationRef } from './navigationRef';

type MainResetOptions = {
  tab?:
    | typeof ROUTES.HomeTab
    | typeof ROUTES.ExploreTab
    | typeof ROUTES.CreateTab
    | typeof ROUTES.ProfileTab;
  homeStack?: {
    screen: typeof ROUTES.HomeFeed | typeof ROUTES.EventDetail;
    params?: { eventId: string };
  };
  exploreStack?: {
    screen: typeof ROUTES.ExploreMap | typeof ROUTES.EventDetail;
    params?: { eventId: string };
  };
  createStack?: {
    screen: typeof ROUTES.CreateHub | typeof ROUTES.CreateEvent;
  };
  profileStack?: {
    screen: typeof ROUTES.Profile | typeof ROUTES.TicketDetail;
    params?: { ticketId: string };
  };
};

export function buildMainResetAction(options: MainResetOptions = {}) {
  const tab = options.tab ?? ROUTES.HomeTab;

  let homeRoutes: Array<
    | { name: typeof ROUTES.HomeFeed }
    | { name: typeof ROUTES.EventDetail; params: { eventId: string } }
  > = [{ name: ROUTES.HomeFeed }];

  if (options.homeStack?.screen === ROUTES.EventDetail && options.homeStack.params) {
    homeRoutes = [
      { name: ROUTES.HomeFeed },
      { name: ROUTES.EventDetail, params: options.homeStack.params },
    ];
  }

  const homeState = {
    index: homeRoutes.length - 1,
    routes: homeRoutes,
  };

  let exploreRoutes: Array<
    | { name: typeof ROUTES.ExploreMap }
    | { name: typeof ROUTES.EventDetail; params: { eventId: string } }
  > = [{ name: ROUTES.ExploreMap }];

  if (options.exploreStack?.screen === ROUTES.EventDetail && options.exploreStack.params) {
    exploreRoutes = [
      { name: ROUTES.ExploreMap },
      { name: ROUTES.EventDetail, params: options.exploreStack.params },
    ];
  } else if (options.exploreStack?.screen === ROUTES.ExploreMap) {
    exploreRoutes = [{ name: ROUTES.ExploreMap }];
  }

  const exploreState = {
    index: exploreRoutes.length - 1,
    routes: exploreRoutes,
  };

  const createState = {
    index: 0,
    routes: [{ name: options.createStack?.screen ?? ROUTES.CreateHub }],
  };

  const profileRoutes =
    options.profileStack?.screen === ROUTES.TicketDetail && options.profileStack.params
      ? [{ name: ROUTES.TicketDetail, params: options.profileStack.params }]
      : [{ name: options.profileStack?.screen ?? ROUTES.Profile }];

  const profileState = {
    index: 0,
    routes: profileRoutes,
  };

  const tabRoutes = [
    { name: ROUTES.HomeTab, state: homeState },
    { name: ROUTES.ExploreTab, state: exploreState },
    { name: ROUTES.CreateTab, state: createState },
    { name: ROUTES.ProfileTab, state: profileState },
  ];

  const tabIndex =
    tab === ROUTES.ExploreTab
      ? 1
      : tab === ROUTES.CreateTab
        ? 2
        : tab === ROUTES.ProfileTab
          ? 3
          : 0;

  return CommonActions.reset({
    index: 0,
    routes: [
      {
        name: ROUTES.Main,
        state: {
          index: tabIndex,
          routes: tabRoutes,
        },
      },
    ],
  });
}

export function resetToMainHome(navigation: NavigationProp<RootStackParamList>) {
  navigation.dispatch(buildMainResetAction());
}

export function resetNavigationToMainHome() {
  if (!navigationRef.isReady()) {
    return;
  }

  navigationRef.dispatch(buildMainResetAction());
}

export function resetNavigationToMain(options: MainResetOptions = {}) {
  if (!navigationRef.isReady()) {
    return;
  }

  navigationRef.dispatch(buildMainResetAction(options));
}

export function resetNavigationToAuth() {
  if (!navigationRef.isReady()) {
    return;
  }

  navigationRef.dispatch(
    CommonActions.reset({
      index: 0,
      routes: [{ name: ROUTES.Auth }],
    }),
  );
}
