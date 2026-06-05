import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type NativeSyntheticEvent,
  type StyleProp,
  type TextLayoutEventData,
  type TextStyle,
  type ViewStyle,
} from 'react-native';

import { copy } from '@/constants/copy';
import { premiumColors, premiumLayout, premiumTypography } from '@/constants/premiumTheme';

type ProfileBioProps = {
  bio: string;
  maxLines?: number;
  textStyle?: StyleProp<TextStyle>;
  toggleTextStyle?: StyleProp<TextStyle>;
  containerStyle?: StyleProp<ViewStyle>;
};

const DEFAULT_MAX_LINES = 3;

export function ProfileBio({
  bio,
  maxLines = DEFAULT_MAX_LINES,
  textStyle,
  toggleTextStyle,
  containerStyle,
}: ProfileBioProps) {
  const trimmedBio = bio.trim();
  const [expanded, setExpanded] = useState(false);
  const [measuredLines, setMeasuredLines] = useState(0);

  if (!trimmedBio) {
    return null;
  }

  const isTruncated = measuredLines > maxLines;
  const showToggle = isTruncated;

  const handleMeasureLayout = (event: NativeSyntheticEvent<TextLayoutEventData>) => {
    setMeasuredLines(event.nativeEvent.lines.length);
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <Text
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        onTextLayout={handleMeasureLayout}
        style={[styles.bio, textStyle, styles.measureText]}
      >
        {trimmedBio}
      </Text>

      <Text numberOfLines={expanded ? undefined : maxLines} style={[styles.bio, textStyle]}>
        {trimmedBio}
      </Text>

      {showToggle ? (
        <Pressable
          accessibilityRole="button"
          onPress={() => setExpanded((current) => !current)}
          style={({ pressed }) => [styles.toggleButton, pressed && styles.pressed]}
        >
          <Text style={[styles.toggleText, toggleTextStyle]}>
            {expanded ? copy.profile.bio.readLess : copy.profile.bio.readMore}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: premiumLayout.profileBioMarginTop,
    marginBottom: premiumLayout.profileBioMarginBottom,
  },
  bio: {
    ...premiumTypography.profileBio,
  },
  measureText: {
    position: 'absolute',
    opacity: 0,
    zIndex: -1,
    left: 0,
    right: 0,
  },
  toggleButton: {
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  toggleText: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
    color: premiumColors.accent,
  },
  pressed: {
    opacity: 0.88,
  },
});
