import { Pressable, StyleSheet, Text, TextInput, View, ViewStyle } from 'react-native';
import type { RefObject } from 'react';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';

type SearchBarProps = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onClear?: () => void;
  inputRef?: RefObject<TextInput | null>;
  style?: ViewStyle;
};

export function SearchBar({
  value,
  onChangeText,
  placeholder = copy.homeFeed.searchDefaultPlaceholder,
  onClear,
  inputRef,
  style,
}: SearchBarProps) {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.icon}>⌕</Text>
      <TextInput
        ref={inputRef}
        clearButtonMode="never"
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.textMuted}
        returnKeyType="search"
        style={styles.input}
        value={value}
      />
      {value.length > 0 && onClear ? (
        <Pressable
          accessibilityRole="button"
          hitSlop={{
            top: theme.layout.buttonHitSlop,
            bottom: theme.layout.buttonHitSlop,
            left: theme.layout.buttonHitSlop,
            right: theme.layout.buttonHitSlop,
          }}
          onPress={onClear}
          style={({ pressed }) => [styles.clearButton, pressed && styles.clearPressed]}
        >
          <Text style={styles.clear}>✕</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: theme.layout.minTouchTarget,
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.borderRadius.full,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
    paddingHorizontal: theme.spacing.lg,
    gap: theme.spacing.sm,
  },
  icon: {
    ...theme.textStyles.body,
    color: theme.colors.textMuted,
  },
  input: {
    flex: 1,
    ...theme.textStyles.body,
    color: theme.colors.textPrimary,
    paddingVertical: theme.spacing.sm,
  },
  clearButton: {
    minWidth: theme.layout.minTouchTarget,
    minHeight: theme.layout.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clear: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
  },
  clearPressed: {
    opacity: theme.opacity.pressed,
  },
});
