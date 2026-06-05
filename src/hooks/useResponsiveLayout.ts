import { useWindowDimensions } from 'react-native';

import { computeResponsiveMetrics, type ResponsiveMetrics } from '@/utils/responsiveLayout';

export function useResponsiveLayout(): ResponsiveMetrics {
  const { width: screenWidth } = useWindowDimensions();
  return computeResponsiveMetrics(screenWidth);
}
