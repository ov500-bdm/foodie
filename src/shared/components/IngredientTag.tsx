import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

export interface IngredientTagProps {
  name: string;
}

export const IngredientTag = ({ name }: IngredientTagProps) => {
  return (
    <View style={styles.tag}>
      <Text style={styles.icon}>🌿</Text>
      <Text style={styles.text}>{name}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bg,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: spacing.xs,
    marginBottom: spacing.xs,
  },
  icon: {
    fontSize: 12,
    marginRight: 4,
  },
  text: {
    ...typography.bodySm,
    color: colors.textSecondary,
  },
});
