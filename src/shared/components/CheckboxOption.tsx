import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

export interface CheckboxOptionProps {
  label: string;
  priceDelta?: number;
  checked: boolean;
  onToggle: () => void;
}

export const CheckboxOption = ({
  label,
  priceDelta = 0,
  checked,
  onToggle,
}: CheckboxOptionProps) => {
  return (
    <Pressable
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
      onPress={onToggle}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}>
      <View style={styles.leftGroup}>
        <View style={[styles.box, checked && styles.activeBox]}>
          {checked && <Text style={styles.checkMark}>✓</Text>}
        </View>
        <Text style={styles.label}>{label}</Text>
      </View>

      {priceDelta > 0 && (
        <Text style={styles.price}>+₹{priceDelta}</Text>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  pressed: {
    opacity: 0.7,
  },
  leftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  box: {
    width: 20,
    height: 20,
    borderRadius: radius.sm,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  activeBox: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  checkMark: {
    color: colors.surface,
    fontSize: 12,
    fontWeight: '800',
  },
  label: {
    ...typography.bodyLg,
    color: colors.textPrimary,
  },
  price: {
    ...typography.titleSm,
    color: colors.textSecondary,
  },
});
