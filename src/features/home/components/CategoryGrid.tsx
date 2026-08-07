import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Category } from '@shared/constants/mockData';
import { colors, radius, spacing, typography } from '@shared/theme';

export interface CategoryGridProps {
  categories: Category[];
  onCategoryPress: (category: Category) => void;
}

export const CategoryGrid = ({
  categories,
  onCategoryPress,
}: CategoryGridProps) => {
  return (
    <View style={styles.grid}>
      {categories.map((item) => (
        <Pressable
          key={item.id}
          style={({ pressed }) => [styles.item, pressed && styles.pressed]}
          onPress={() => onCategoryPress(item)}
          accessibilityRole="button"
          accessibilityLabel={`${item.name} category`}>
          <View style={styles.iconCircle}>
            <Text style={styles.emoji}>{item.emoji}</Text>
          </View>
          <Text style={styles.label} numberOfLines={1}>
            {item.name}
          </Text>
        </Pressable>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.md,
  },
  item: {
    width: '25%',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  pressed: {
    opacity: 0.7,
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.xs,
  },
  emoji: {
    fontSize: 26,
  },
  label: {
    ...typography.bodySm,
    color: colors.textPrimary,
    fontWeight: '500',
    textAlign: 'center',
  },
});
