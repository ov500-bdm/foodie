import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

export interface RadioOptionProps {
  label: string;
  priceDelta?: number;
  selected: boolean;
  onSelect: () => void;
}

export const RadioOption = ({
  label,
  priceDelta = 0,
  selected,
  onSelect,
}: RadioOptionProps) => {
  return (
    <Pressable
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
      onPress={onSelect}
      accessibilityRole="radio"
      accessibilityState={{ selected }}>
      <View style={styles.leftGroup}>
        <View style={[styles.outerCircle, selected && styles.activeCircle]}>
          {selected && <View style={styles.innerDot} />}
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
  outerCircle: {
    width: 20,
    height: 20,
    borderRadius: radius.full,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  activeCircle: {
    borderColor: colors.primary,
  },
  innerDot: {
    width: 10,
    height: 10,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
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
