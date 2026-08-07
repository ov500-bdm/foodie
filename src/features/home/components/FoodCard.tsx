import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Dish } from '@shared/constants/mockData';
import { colors, radius, shadows, spacing, typography } from '@shared/theme';
import { VegIndicator } from '@shared/components';

export interface FoodCardProps {
  dish: Dish;
  onPress: (id: number) => void;
  onAddPress: (dish: Dish) => void;
}

export const FoodCard = ({ dish, onPress, onAddPress }: FoodCardProps) => {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={() => onPress(dish.id)}
      accessibilityRole="button"
      accessibilityLabel={`${dish.name}, ₹${dish.price}`}>
      <View style={[styles.imageBox, { backgroundColor: dish.gradient }]}>
        <Text style={styles.dishEmoji}>🍲</Text>
        <View style={styles.vegTag}>
          <VegIndicator isVeg={dish.isVeg} size={14} />
        </View>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.name} numberOfLines={1}>
          {dish.name}
        </Text>
        <Text style={styles.restaurant} numberOfLines={1}>
          {dish.restaurant}
        </Text>

        <View style={styles.bottomRow}>
          <View style={styles.priceColumn}>
            <Text style={styles.price}>₹{dish.price}</Text>
            {dish.originalPrice && (
              <Text style={styles.originalPrice}>₹{dish.originalPrice}</Text>
            )}
          </View>

          <Pressable
            style={({ pressed }) => [styles.addBtn, pressed && styles.addPressed]}
            onPress={() => onAddPress(dish)}
            accessibilityRole="button"
            accessibilityLabel={`Add ${dish.name} to cart`}>
            <Text style={styles.addBtnText}>ADD</Text>
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 170,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    overflow: 'hidden',
    marginRight: spacing.md,
    ...shadows.sm,
  },
  pressed: {
    opacity: 0.9,
  },
  imageBox: {
    height: 100,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  dishEmoji: {
    fontSize: 40,
  },
  vegTag: {
    position: 'absolute',
    top: spacing.xs,
    left: spacing.xs,
    backgroundColor: colors.surface,
    padding: 3,
    borderRadius: radius.sm,
  },
  infoBox: {
    padding: spacing.sm,
  },
  name: {
    ...typography.titleSm,
    color: colors.textPrimary,
  },
  restaurant: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 1,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  priceColumn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  price: {
    ...typography.titleSm,
    color: colors.textPrimary,
    fontWeight: '700',
  },
  originalPrice: {
    ...typography.caption,
    color: colors.textTertiary,
    textDecorationLine: 'line-through',
    marginLeft: 4,
  },
  addBtn: {
    backgroundColor: '#FFF5F3',
    borderWidth: 1,
    borderColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    borderRadius: radius.sm,
  },
  addPressed: {
    backgroundColor: colors.primary,
  },
  addBtnText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '700',
  },
});
