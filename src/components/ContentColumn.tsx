import type { ReactNode } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';

import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';

type ContentColumnProps = {
  children: ReactNode;
  style?: ViewStyle;
};

/** Centers feed/profile content on tablet with a max-width column; full width on phone. */
export function ContentColumn({ children, style }: ContentColumnProps) {
  const { contentWidth, contentMarginHorizontal } = useResponsiveLayout();

  return (
    <View
      style={[
        styles.column,
        {
          width: contentWidth,
          marginHorizontal: contentMarginHorizontal,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  column: {
    alignSelf: 'center',
  },
});
