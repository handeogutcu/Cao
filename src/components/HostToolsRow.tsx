import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { theme } from '@/constants/theme';

type HostTool = {
  id: string;
  label: string;
  icon?: string;
};

type HostToolsRowProps = {
  tools: HostTool[];
  onToolPress?: (toolId: string) => void;
  style?: ViewStyle;
};

export function HostToolsRow({ tools, onToolPress, style }: HostToolsRowProps) {
  return (
    <View style={[styles.row, style]}>
      {tools.map((tool) => (
        <Pressable
          key={tool.id}
          accessibilityRole="button"
          disabled={!onToolPress}
          onPress={() => onToolPress?.(tool.id)}
          style={({ pressed }) => [styles.tool, pressed && onToolPress && styles.pressed]}
        >
          <Text style={styles.icon}>{tool.icon ?? '◆'}</Text>
          <Text style={styles.label}>{tool.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  tool: {
    flex: 1,
    alignItems: 'center',
    gap: theme.spacing.sm,
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.borderRadius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
    minHeight: theme.layout.minTouchTarget,
  },
  icon: {
    fontSize: theme.typography.sizes.xl,
    color: theme.colors.accent,
  },
  label: {
    ...theme.textStyles.caption,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    fontWeight: theme.typography.weights.semibold,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
});
