import type { TextStyle } from 'react-native';

import { theme } from '@/constants/theme';

export const brandDiamondIcon = '✦';
export const brandDiamondIconOutline = '✧';

export const brandDiamondIconTextStyle: TextStyle = {
  fontSize: theme.typography.sizes.xl,
  fontWeight: theme.typography.weights.bold,
};
