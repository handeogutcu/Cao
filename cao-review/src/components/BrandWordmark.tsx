import { StyleSheet, Text, View, ViewStyle } from 'react-native';



import { copy } from '@/constants/copy';

import { theme } from '@/constants/theme';



type BrandWordmarkProps = {

  size?: 'sm' | 'md' | 'lg';

  showTagline?: boolean;

  style?: ViewStyle;

};



const SIZES = {

  sm: theme.typography.sizes['2xl'],

  md: theme.typography.sizes['3xl'],

  lg: theme.typography.sizes['4xl'],

} as const;



export function BrandWordmark({ size = 'md', showTagline = false, style }: BrandWordmarkProps) {

  return (

    <View style={[styles.container, style]}>

      <Text style={[styles.wordmark, { fontSize: SIZES[size] }]}>{copy.brand.name}</Text>

      {showTagline ? <Text style={styles.tagline}>{copy.brand.tagline}</Text> : null}

    </View>

  );

}



const styles = StyleSheet.create({

  container: {

    alignItems: 'center',

    gap: theme.spacing.xs,

  },

  wordmark: {

    fontWeight: theme.typography.weights.bold,

    color: theme.colors.accent,

    letterSpacing: theme.typography.letterSpacing.wider,

  },

  tagline: {

    ...theme.textStyles.caption,

    color: theme.colors.textMuted,

    letterSpacing: theme.typography.letterSpacing.wide,

  },

});


