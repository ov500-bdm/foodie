import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

export interface QuantityStepperProps {
  value: number;
  onIncrement: () => void;
  onDecrement: () => void;
  min?: number;
  max?: number;
}

export const QuantityStepper = ({
  value,
  onIncrement,
  onDecrement,
  min = 1,
  max = 99,
}: QuantityStepperProps) => {
  return (
    <View style={styles.container}>
      <Pressable
        style={({ pressed }) => [
          styles.btn,
          value <= min && styles.btnDisabled,
          pressed && value > min && styles.pressed,
        ]}
        onPress={onDecrement}
        disabled={value <= min}
        accessibilityRole="button"
        accessibilityLabel="Decrease quantity">
        <Text style={[styles.btnText, value <= min && styles.btnTextDisabled]}>
          −
        </Text>
      </Pressable>

      <Text style={styles.valText}>{value}</Text>

      <Pressable
        style={({ pressed }) => [
          styles.btn,
          value >= max && styles.btnDisabled,
          pressed && value < max && styles.pressed,
        ]}
        onPress={onIncrement}
        disabled={value >= max}
        accessibilityRole="button"
        accessibilityLabel="Increase quantity">
        <Text style={[styles.btnText, value >= max && styles.btnTextDisabled]}>
          +
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF5F3',
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: radius.md,
    height: 36,
    paddingHorizontal: spacing.xs,
  },
  btn: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.sm,
  },
  btnDisabled: {
    opacity: 0.4,
  },
  pressed: {
    backgroundColor: colors.primaryLight,
  },
  btnText: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.primary,
  },
  btnTextDisabled: {
    color: colors.textTertiary,
  },
  valText: {
    ...typography.titleSm,
    color: colors.primary,
    fontWeight: '700',
    minWidth: 24,
    textAlign: 'center',
  },
});
