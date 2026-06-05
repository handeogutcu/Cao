import { Image, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { theme } from '@/constants/theme';

type OnboardingSlideProps = {
  title: string;
  description: string;
  imageUri?: string;
  style?: ViewStyle;
};

export function OnboardingSlide({ title, description, imageUri, style }: OnboardingSlideProps) {
  return (
    <View style={[styles.container, style]}>
      {imageUri ? (
        <Image source={{ uri: imageUri }} style={styles.image} />
      ) : (
        <View style={styles.placeholder}>
          <Text style={styles.placeholderIcon}>✦</Text>
        </View>
      )}
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.layout.screenPaddingHorizontal,
    gap: theme.spacing.xl,
  },
  image: {
    width: '100%',
    height: theme.layout.featuredImageHeight,
    borderRadius: theme.borderRadius.xl,
  },
  placeholder: {
    width: '100%',
    height: theme.layout.featuredImageHeight,
    borderRadius: theme.borderRadius.xl,
    backgroundColor: theme.colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
  },
  placeholderIcon: {
    fontSize: theme.typography.sizes['3xl'],
    color: theme.colors.accent,
  },
  title: {
    ...theme.textStyles.titleXL,
    textAlign: 'center',
  },
  description: {
    ...theme.textStyles.body,
    textAlign: 'center',
    maxWidth: 320,
  },
});
