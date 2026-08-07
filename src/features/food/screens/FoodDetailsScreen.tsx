import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';
import { MOCK_DISHES, Dish } from '@shared/constants/mockData';
import { colors, radius, shadows, spacing, typography } from '@shared/theme';
import {
  VegIndicator,
  RadioOption,
  CheckboxOption,
  QuantityStepper,
  IngredientTag,
  Button,
} from '@shared/components';

export interface FoodDetailsScreenProps {
  foodId?: number;
  onBack?: () => void;
  onAddToCart?: (item: any) => void;
}

export const FoodDetailsScreen = ({
  foodId = 1,
  onBack,
  onAddToCart = () => {},
}: FoodDetailsScreenProps) => {
  const dish: Dish =
    MOCK_DISHES.find((d) => d.id === foodId) || MOCK_DISHES[0];

  const [selectedSize, setSelectedSize] = useState<'Regular' | 'Family Pack'>(
    'Regular'
  );
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [quantity, setQuantity] = useState<number>(1);

  const sizeOptions = [
    { label: 'Regular', priceDelta: 0 },
    { label: 'Family Pack', priceDelta: 100 },
  ];

  const addonOptions = [
    { id: 'raita', label: 'Extra Raita', priceDelta: 30 },
    { id: 'salan', label: 'Extra Salan', priceDelta: 20 },
    { id: 'egg', label: 'Boiled Egg', priceDelta: 15 },
  ];

  const toggleAddon = (id: string) => {
    if (selectedAddons.includes(id)) {
      setSelectedAddons(selectedAddons.filter((a) => a !== id));
    } else {
      setSelectedAddons([...selectedAddons, id]);
    }
  };

  const calculateTotalPrice = (): number => {
    let base = dish.price;
    if (selectedSize === 'Family Pack') base += 100;

    const addonTotal = addonOptions
      .filter((opt) => selectedAddons.includes(opt.id))
      .reduce((sum, opt) => sum + opt.priceDelta, 0);

    return (base + addonTotal) * quantity;
  };

  const handleAdd = () => {
    onAddToCart({
      dish,
      size: selectedSize,
      addons: selectedAddons,
      quantity,
      totalPrice: calculateTotalPrice(),
    });
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Food Image Box */}
        <View style={[styles.heroBox, { backgroundColor: dish.gradient }]}>
          <Pressable
            style={styles.backBtn}
            onPress={onBack}
            accessibilityRole="button"
            accessibilityLabel="Go back">
            <Text style={styles.backIcon}>←</Text>
          </Pressable>

          <Text style={styles.heroEmoji}>🍲</Text>
        </View>

        {/* Dish Title & Rating */}
        <View style={styles.contentSection}>
          <View style={styles.titleRow}>
            <View style={styles.titleCol}>
              <View style={styles.vegRow}>
                <VegIndicator isVeg={dish.isVeg} size={16} />
                <Text style={styles.categoryText}>{dish.category}</Text>
              </View>
              <Text style={styles.dishName}>{dish.name}</Text>
              <Text style={styles.restaurantName}>by {dish.restaurant}</Text>
            </View>

            <View style={styles.priceCol}>
              <Text style={styles.priceText}>₹{dish.price}</Text>
              {dish.originalPrice && (
                <Text style={styles.origPriceText}>₹{dish.originalPrice}</Text>
              )}
            </View>
          </View>

          <Text style={styles.description}>{dish.description}</Text>

          {/* Ingredients Section */}
          {dish.ingredients && dish.ingredients.length > 0 && (
            <View style={styles.sectionBlock}>
              <Text style={styles.sectionTitle}>Ingredients</Text>
              <View style={styles.ingredientRow}>
                {dish.ingredients.map((ing) => (
                  <IngredientTag key={ing} name={ing} />
                ))}
              </View>
            </View>
          )}

          {/* Size Customization */}
          <View style={styles.sectionBlock}>
            <Text style={styles.sectionTitle}>Choose Size</Text>
            {sizeOptions.map((opt) => (
              <RadioOption
                key={opt.label}
                label={opt.label}
                priceDelta={opt.priceDelta}
                selected={selectedSize === opt.label}
                onSelect={() => setSelectedSize(opt.label as any)}
              />
            ))}
          </View>

          {/* Add-ons Customization */}
          <View style={styles.sectionBlock}>
            <Text style={styles.sectionTitle}>Extra Add-ons</Text>
            {addonOptions.map((opt) => (
              <CheckboxOption
                key={opt.id}
                label={opt.label}
                priceDelta={opt.priceDelta}
                checked={selectedAddons.includes(opt.id)}
                onToggle={() => toggleAddon(opt.id)}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Sticky Bottom Bar */}
      <View style={styles.stickyFooter}>
        <View style={styles.stepperCol}>
          <Text style={styles.stepperLabel}>Quantity</Text>
          <QuantityStepper
            value={quantity}
            onIncrement={() => setQuantity(quantity + 1)}
            onDecrement={() => setQuantity(Math.max(1, quantity - 1))}
          />
        </View>

        <Button
          title={`Add to Cart — ₹${calculateTotalPrice()}`}
          onPress={handleAdd}
          variant="primary"
          style={styles.addBtn}
        />
      </View>
    </View>
  );
};

export default FoodDetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  heroBox: {
    height: 220,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  backBtn: {
    position: 'absolute',
    top: spacing.lg,
    left: spacing.lg,
    width: 40,
    height: 40,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.sm,
  },
  backIcon: {
    fontSize: 20,
    color: colors.textPrimary,
    fontWeight: '700',
  },
  heroEmoji: {
    fontSize: 80,
  },
  contentSection: {
    padding: spacing.lg,
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    marginTop: -spacing.lg,
    paddingBottom: 100,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  titleCol: {
    flex: 1,
    paddingRight: spacing.md,
  },
  vegRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  categoryText: {
    ...typography.caption,
    color: colors.textSecondary,
    marginLeft: spacing.xs,
  },
  dishName: {
    ...typography.heading2,
    color: colors.textPrimary,
  },
  restaurantName: {
    ...typography.bodySm,
    color: colors.primary,
    marginTop: 2,
  },
  priceCol: {
    alignItems: 'flex-end',
  },
  priceText: {
    ...typography.heading2,
    color: colors.primary,
  },
  origPriceText: {
    ...typography.bodySm,
    color: colors.textTertiary,
    textDecorationLine: 'line-through',
  },
  description: {
    ...typography.bodyLg,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
  },
  sectionBlock: {
    marginTop: spacing.md,
  },
  sectionTitle: {
    ...typography.titleLg,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  ingredientRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: spacing.xs,
  },
  stickyFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    ...shadows.lg,
  },
  stepperCol: {
    marginRight: spacing.lg,
  },
  stepperLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: 2,
  },
  addBtn: {
    flex: 1,
  },
});
