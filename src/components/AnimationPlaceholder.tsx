import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';

type AnimationPlaceholderProps = {
  icon?: string;
  title: string;
  description?: string;
  footnote?: string;
  style?: ViewStyle;
};

export function AnimationPlaceholder({
  icon = '◆',
  title,
  description,
  footnote = copy.polish.animationFootnote,
  style,
}: AnimationPlaceholderProps) {
  const pulse = useRef(new Animated.Value(0.35)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 1400,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0.35,
          duration: 1400,
          useNativeDriver: true,
        }),
      ]),
    );

    animation.start();
    return () => {
      animation.stop();
    };
  }, [pulse]);

  const ringScale = pulse.interpolate({
    inputRange: [0.35, 1],
    outputRange: [1, 1.4],
  });

  return (
    <View style={[styles.container, style]}>
      <View style={styles.iconWrap}>
        <Animated.View
          style={[
            styles.pulseRing,
            {
              opacity: pulse,
              transform: [{ scale: ringScale }],
            },
          ]}
        />
        <Text style={styles.icon}>{icon}</Text>
      </View>
      <Text style={styles.title}>{title}</Text>
      {description ? <Text style={styles.description}>{description}</Text> : null}
      {footnote ? <Text style={styles.footnote}>{footnote}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: theme.spacing.lg,
    paddingVertical: theme.spacing['2xl'],
    paddingHorizontal: theme.layout.screenPaddingHorizontal,
  },
  iconWrap: {
    width: theme.spacing['3xl'],
    height: theme.spacing['3xl'],
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseRing: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: theme.borderRadius.full,
    borderWidth: 2,
    borderColor: theme.colors.accent,
    backgroundColor: theme.colors.accentMuted,
  },
  icon: {
    fontSize: theme.typography.sizes['2xl'],
    color: theme.colors.accentSoft,
    fontWeight: theme.typography.weights.bold,
  },
  title: {
    ...theme.textStyles.titleL,
    textAlign: 'center',
  },
  description: {
    ...theme.textStyles.body,
    textAlign: 'center',
    maxWidth: 300,
  },
  footnote: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
    textAlign: 'center',
    marginTop: theme.spacing.sm,
  },
});
