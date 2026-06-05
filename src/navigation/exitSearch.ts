import { CommonActions } from '@react-navigation/native';
import type { NavigationProp } from '@react-navigation/native';

import { ROUTES } from '@/constants/routes';
import type { HomeStackParamList, SearchOriginTab } from '@/types/navigation';

const ORIGIN_TAB_ROOT_SCREEN = {
  [ROUTES.HomeTab]: ROUTES.HomeFeed,
  [ROUTES.ProfileTab]: ROUTES.Profile,
  [ROUTES.ExploreTab]: ROUTES.ExploreMap,
} as const satisfies Record<SearchOriginTab, string>;

export function exitSearchScreen(
  navigation: NavigationProp<HomeStackParamList>,
  originTab: SearchOriginTab = ROUTES.HomeTab,
) {
  if (originTab === ROUTES.HomeTab) {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate(ROUTES.HomeFeed);
    }
    return;
  }

  navigation.dispatch(
    CommonActions.reset({
      index: 0,
      routes: [{ name: ROUTES.HomeFeed }],
    }),
  );

  navigation.getParent()?.navigate(originTab, {
    screen: ORIGIN_TAB_ROOT_SCREEN[originTab],
  });
}
