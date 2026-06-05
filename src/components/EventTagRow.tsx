import { BlurView } from 'expo-blur';
import { Platform, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { theme } from '@/constants/theme';

type EventTagRowProps = {
  tags: string[];
  style?: ViewStyle;
  maxTags?: number;
  singleLine?: boolean;
  showHash?: boolean;
};

function EventTag({ tag, singleLine, showHash }: { tag: string; singleLine?: boolean; showHash: boolean }) {
  return (
    <View style={[styles.tagShell, singleLine && styles.tagSingleLine]}>
      {Platform.OS !== 'web' ? (
        <BlurView
          intensity={theme.layout.eventTagBlurIntensity}
          pointerEvents="none"
          tint="dark"
          style={StyleSheet.absoluteFill}
        />
      ) : null}
      <View pointerEvents="none" style={styles.glassTint} />
      <Text numberOfLines={singleLine ? 1 : undefined} style={styles.tagText}>
        {showHash ? `#${tag}` : tag}
      </Text>
    </View>
  );
}

export function EventTagRow({
  tags,
  style,
  maxTags,
  singleLine,
  showHash = true,
}: EventTagRowProps) {
  const visibleTags = maxTags != null ? tags.slice(0, maxTags) : tags;

  if (visibleTags.length === 0) {
    return null;
  }

  return (
    <View style={[styles.tagRow, singleLine && styles.tagRowSingleLine, style]}>
      {visibleTags.map((tag) => (
        <EventTag key={tag} showHash={showHash} singleLine={singleLine} tag={tag} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  tagRowSingleLine: {
    flexWrap: 'nowrap',
    overflow: 'hidden',
  },
  tagShell: {
    overflow: 'hidden',
    borderRadius: theme.borderRadius.full,
    borderWidth: 1,
    borderColor: theme.colors.eventTagBorder,
    paddingHorizontal: theme.layout.eventTagPaddingHorizontal,
    paddingVertical: theme.layout.eventTagPaddingVertical,
    shadowColor: theme.colors.eventTagShadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 3,
    elevation: 1,
  },
  tagSingleLine: {
    flexShrink: 1,
    maxWidth: '100%',
  },
  glassTint: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: theme.colors.eventTagGlass,
  },
  tagText: {
    fontSize: 12,
    lineHeight: 18,
    fontWeight: theme.typography.weights.medium,
    color: theme.colors.eventTagText,
  },
});
