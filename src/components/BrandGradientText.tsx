import MaskedView from '@react-native-masked-view/masked-view';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, type StyleProp, type TextProps, type TextStyle } from 'react-native';

import { brandGradients } from '@/constants/brandGradients';

type BrandGradientTextProps = TextProps & {
  children: string;
  style?: StyleProp<TextStyle>;
  colors?: readonly [string, string, ...string[]];
  locations?: readonly [number, number, ...number[]];
  gradientStart?: { x: number; y: number };
  gradientEnd?: { x: number; y: number };
};

const HORIZONTAL_GRADIENT_START = { x: 0, y: 0.5 } as const;
const HORIZONTAL_GRADIENT_END = { x: 1, y: 0.5 } as const;

export function BrandGradientText({
  children,
  style,
  colors = brandGradients.primaryButton,
  locations,
  gradientStart = HORIZONTAL_GRADIENT_START,
  gradientEnd = HORIZONTAL_GRADIENT_END,
  ...textProps
}: BrandGradientTextProps) {
  return (
    <MaskedView
      maskElement={
        <Text {...textProps} style={[styles.text, style]}>
          {children}
        </Text>
      }
    >
      <LinearGradient
        colors={[...colors]}
        end={gradientEnd}
        locations={locations ? [...locations] : undefined}
        start={gradientStart}
      >
        <Text {...textProps} style={[styles.text, style, styles.hidden]}>
          {children}
        </Text>
      </LinearGradient>
    </MaskedView>
  );
}

const styles = StyleSheet.create({
  text: {
    backgroundColor: 'transparent',
  },
  hidden: {
    opacity: 0,
  },
});
