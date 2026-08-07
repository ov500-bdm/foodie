import React from 'react';
import { Text, Pressable, StyleSheet } from 'react-native';
import { colors, radius, spacing, typography } from '@shared/theme';

export interface FilterChipProps {
  label: string;
  active: boolean;
  onToggle: () => void;
}

export const FilterChip = ({ label, active, onToggle }: FilterChipProps) => {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.chip,
        active ? styles.activeChip : styles.inactiveChip,
        pressed && styles.pressed,
      ]}
      onPress={onToggle}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: active }}
      accessibilityLabel={`Filter by ${label}`}>
      <Text
        style={[
          styles.text,
          active ? styles.activeText : styles.inactiveText,
        ]}>
        {label}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    borderWidth: 1,
    marginRight: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeChip: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  inactiveChip: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
  },
  pressed: {
    opacity: 0.8,
  },
  text: {
    ...typography.titleSm,
  },
  activeText: {
    color: colors.surface,
    fontWeight: '600',
  },
  inactiveText: {
    color: colors.textSecondary,
  },
});
