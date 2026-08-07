import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Dish } from '@shared/constants/mockData';
import { colors, radius, spacing, typography } from '@shared/theme';
import { VegIndicator } from '@shared/components';

export interface FoodCardHorizontalProps {
  dish: Dish;
  onPress: (id: number) => void;
  onAddPress: (dish: Dish) => void;
}

export const FoodCardHorizontal = ({
  dish,
  onPress,
  onAddPress,
}: FoodCardHorizontalProps) => {
  return (
    <Pressable
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
      onPress={() => onPress(dish.id)}
      accessibilityRole="button"
      accessibilityLabel={`${dish.name}, ₹${dish.price}`}>
      <View style={styles.leftCol}>
        <View style={styles.typeRow}>
          <VegIndicator isVeg={dish.isVeg} size={14} />
          <View style={styles.ratingBadge}>
            <Text style={styles.star}>★</Text>
            <Text style={styles.rating}>{dish.rating}</Text>
          </View>
        </View>

        <Text style={styles.name}>{dish.name}</Text>
        <Text style={styles.price}>
          ₹{dish.price}
          {dish.originalPrice ? (
            <Text style={styles.origPrice}> ₹{dish.originalPrice}</Text>
          ) : null}
        </Text>
        <Text style={styles.desc} numberOfLines={2}>
          {dish.description}
        </Text>
      </View>

      <View style={styles.rightCol}>
        <View style={[styles.imageBox, { backgroundColor: dish.gradient }]}>
          <Text style={styles.dishEmoji}>🍲</Text>
        </View>

        <Pressable
          style={({ pressed }) => [styles.addBtn, pressed && styles.addPressed]}
          onPress={() => onAddPress(dish)}
          accessibilityRole="button"
          accessibilityLabel={`Add ${dish.name}`}>
          <Text style={styles.addBtnText}>ADD</Text>
        </Pressable>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: radius.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pressed: {
    opacity: 0.9,
  },
  leftCol: {
    flex: 1,
    paddingRight: spacing.md,
  },
  typeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: spacing.sm,
  },
  star: {
    color: colors.accent,
    fontSize: 10,
    marginRight: 2,
  },
  rating: {
    ...typography.caption,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  name: {
    ...typography.titleLg,
    color: colors.textPrimary,
  },
  price: {
    ...typography.titleSm,
    color: colors.textPrimary,
    fontWeight: '700',
    marginTop: 2,
  },
  origPrice: {
    ...typography.caption,
    color: colors.textTertiary,
    textDecorationLine: 'line-through',
  },
  desc: {
    ...typography.bodySm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  rightCol: {
    alignItems: 'center',
    position: 'relative',
    width: 100,
  },
  imageBox: {
    width: 100,
    height: 90,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dishEmoji: {
    fontSize: 36,
  },
  addBtn: {
    position: 'absolute',
    bottom: -10,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: 4,
    borderRadius: radius.sm,
    elevation: 2,
  },
  addPressed: {
    backgroundColor: colors.primary,
  },
  addBtnText: {
    color: colors.primary,
    fontWeight: '700',
    fontSize: 12,
  },
});
