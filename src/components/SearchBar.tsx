import { Ionicons } from '@expo/vector-icons';
import type { RefObject } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';

type SearchBarProps = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onClear?: () => void;
  inputRef?: RefObject<TextInput | null>;
  autoFocus?: boolean;
  style?: ViewStyle;
};

export function SearchBar({
  value,
  onChangeText,
  placeholder = copy.homeFeed.searchDefaultPlaceholder,
  onClear,
  inputRef,
  autoFocus,
  style,
}: SearchBarProps) {
  return (
    <View style={[styles.container, style]}>
      <Ionicons
        color={theme.colors.textMuted}
        name="search-outline"
        size={theme.layout.iconSize.sm}
      />
      <TextInput
        ref={inputRef}
        autoFocus={autoFocus}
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
