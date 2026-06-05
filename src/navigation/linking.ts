import type { LinkingOptions } from '@react-navigation/native';

import { BRAND_EVENT_BASE_URL } from '@/constants/brand';
import { ROUTES } from '@/constants/routes';
import type { RootStackParamList } from '@/types/navigation';

const eventDetailLinkConfig = {
  path: 'event/:eventId',
  parse: {
    eventId: String,
    invite: String,
  },
};

export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: [BRAND_EVENT_BASE_URL, 'cao://'],
  config: {
    screens: {
      [ROUTES.Main]: {
        screens: {
          [ROUTES.HomeTab]: {
            screens: {
              [ROUTES.EventDetail]: eventDetailLinkConfig,
            },
          },
          [ROUTES.ExploreTab]: {
            screens: {
              [ROUTES.EventDetail]: eventDetailLinkConfig,
            },
          },
        },
      },
    },
  },
};
