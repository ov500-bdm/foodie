import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  Pressable,
  StyleSheet,
} from 'react-native';
import { colors, radius, shadows, spacing, typography } from '@shared/theme';
import {
  TopBar,
  Button,
  VegIndicator,
  QuantityStepper,
} from '@shared/components';
import { useCart } from '../context/CartContext';

export interface CartScreenProps {
  onProceedToCheckout?: () => void;
  onBrowseMenu?: () => void;
}

export const CartScreen = ({
  onProceedToCheckout = () => {},
  onBrowseMenu = () => {},
}: CartScreenProps) => {
  const {
    items,
    restaurant,
    coupon,
    itemSubtotal,
    tax,
    deliveryFee,
    discount,
    grandTotal,
    updateQuantity,
    removeItem,
    applyCoupon,
    removeCoupon,
  } = useCart();

  const [inputCoupon, setInputCoupon] = useState<string>('');
  const [couponMsg, setCouponMsg] = useState<{ text: string; isError: boolean } | null>(null);

  const handleApplyCoupon = () => {
    if (!inputCoupon) return;
    const res = applyCoupon(inputCoupon);
    setCouponMsg({ text: res.message, isError: !res.success });
  };

  if (items.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <TopBar title="My Cart" />
        <View style={styles.emptyContent}>
          <Text style={styles.emptyIcon}>🛒</Text>
          <Text style={styles.emptyTitle}>Your Cart is Empty</Text>
          <Text style={styles.emptySubtitle}>
            Looks like you haven't added any items to your cart yet.
          </Text>
          <Button
            title="Browse Restaurants"
            onPress={onBrowseMenu}
            variant="primary"
            style={styles.browseBtn}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TopBar title="My Cart" />

      <ScrollView showsVerticalScrollIndicator={false} style={styles.scroll}>
        {/* Restaurant Header */}
        {restaurant && (
          <View style={styles.restaurantCard}>
            <Text style={styles.restIcon}>🏪</Text>
            <View style={styles.restCol}>
              <Text style={styles.restName}>{restaurant.name}</Text>
              <Text style={styles.restCuisine}>{restaurant.cuisine}</Text>
            </View>
          </View>
        )}

        {/* Cart Items List */}
        <View style={styles.itemsSection}>
          <Text style={styles.sectionTitle}>Cart Items ({items.length})</Text>

          {items.map((item) => (
            <View key={item.id} style={styles.itemRow}>
              <View style={styles.itemInfoCol}>
                <View style={styles.titleRow}>
                  <VegIndicator isVeg={item.dish.isVeg} size={14} />
                  <Text style={styles.itemName}>{item.dish.name}</Text>
                </View>
                <Text style={styles.itemCustoms}>
                  Size: {item.size}
                  {item.addons.length > 0 ? ` • Addons: ${item.addons.join(', ')}` : ''}
                </Text>
                <Text style={styles.itemPrice}>₹{item.totalPrice}</Text>
              </View>

              <View style={styles.itemActionCol}>
                <QuantityStepper
                  value={item.quantity}
                  onIncrement={() => updateQuantity(item.id, item.quantity + 1)}
                  onDecrement={() => updateQuantity(item.id, item.quantity - 1)}
                />
                <Pressable
                  onPress={() => removeItem(item.id)}
                  style={styles.deleteBtn}
                  accessibilityRole="button"
                  accessibilityLabel={`Remove ${item.dish.name}`}>
                  <Text style={styles.deleteIcon}>🗑️</Text>
                </Pressable>
              </View>
            </View>
          ))}
        </View>

        {/* Coupon Section */}
        <View style={styles.couponSection}>
          <Text style={styles.sectionTitle}>Offers & Coupons</Text>
          {coupon ? (
            <View style={styles.appliedCouponBox}>
              <View style={styles.couponTextCol}>
                <Text style={styles.appliedCode}>🎉 {coupon.code}</Text>
                <Text style={styles.appliedDesc}>
                  You saved ₹{coupon.discountAmount} on this order
                </Text>
              </View>
              <Pressable onPress={removeCoupon}>
                <Text style={styles.removeCouponText}>Remove</Text>
              </Pressable>
            </View>
          ) : (
            <View style={styles.couponInputRow}>
              <TextInput
                style={styles.couponInput}
                placeholder="Enter coupon (e.g. WELCOME50)"
                placeholderTextColor={colors.textTertiary}
                value={inputCoupon}
                onChangeText={(text) => {
                  setInputCoupon(text);
                  if (couponMsg) setCouponMsg(null);
                }}
                autoCapitalize="characters"
                accessibilityLabel="Coupon code input"
              />
              <Pressable
                style={({ pressed }) => [
                  styles.applyBtn,
                  pressed && styles.pressed,
                ]}
                onPress={handleApplyCoupon}
                accessibilityRole="button"
                accessibilityLabel="Apply coupon code">
                <Text style={styles.applyBtnText}>Apply</Text>
              </Pressable>
            </View>
          )}

          {couponMsg && (
            <Text
              style={[
                styles.couponMsg,
                couponMsg.isError ? styles.couponErr : styles.couponSuccess,
              ]}>
              {couponMsg.text}
            </Text>
          )}
        </View>

        {/* Bill Breakdown Card */}
        <View style={styles.billSection}>
          <Text style={styles.sectionTitle}>Bill Details</Text>
          <View style={styles.billCard}>
            <View style={styles.billRow}>
              <Text style={styles.billLabel}>Item Total</Text>
              <Text style={styles.billVal}>₹{itemSubtotal}</Text>
            </View>

            <View style={styles.billRow}>
              <Text style={styles.billLabel}>Delivery Fee</Text>
              <Text style={styles.billVal}>
                {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
              </Text>
            </View>

            <View style={styles.billRow}>
              <Text style={styles.billLabel}>Taxes & Charges (5%)</Text>
              <Text style={styles.billVal}>₹{tax}</Text>
            </View>

            {discount > 0 && (
              <View style={styles.billRow}>
                <Text style={styles.discountLabel}>Coupon Discount</Text>
                <Text style={styles.discountVal}>-₹{discount}</Text>
              </View>
            )}

            <View style={styles.billDivider} />

            <View style={styles.billRow}>
              <Text style={styles.grandTotalLabel}>To Pay</Text>
              <Text style={styles.grandTotalVal}>₹{grandTotal}</Text>
            </View>
          </View>
        </View>

        <View style={styles.spacer} />
      </ScrollView>

      {/* Sticky Bottom Checkout CTA */}
      <View style={styles.stickyBar}>
        <View>
          <Text style={styles.stickyItemsLabel}>
            {items.reduce((s, i) => s + i.quantity, 0)} ITEMS
          </Text>
          <Text style={styles.stickyTotal}>₹{grandTotal}</Text>
        </View>

        <Button
          title="Proceed to Checkout →"
          onPress={onProceedToCheckout}
          variant="primary"
          style={styles.checkoutBtn}
        />
      </View>
    </View>
  );
};

export default CartScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  scroll: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  emptyContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: spacing.md,
  },
  emptyTitle: {
    ...typography.heading2,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  emptySubtitle: {
    ...typography.bodyMd,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  browseBtn: {
    minWidth: 220,
  },
  restaurantCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.md,
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  restIcon: {
    fontSize: 24,
    marginRight: spacing.sm,
  },
  restCol: {
    flex: 1,
  },
  restName: {
    ...typography.titleLg,
    color: colors.textPrimary,
  },
  restCuisine: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  itemsSection: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
  },
  sectionTitle: {
    ...typography.heading3,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: radius.md,
    marginBottom: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border,
  },
  itemInfoCol: {
    flex: 1,
    paddingRight: spacing.sm,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemName: {
    ...typography.titleSm,
    color: colors.textPrimary,
    marginLeft: spacing.xs,
  },
  itemCustoms: {
    ...typography.caption,
    color: colors.textTertiary,
    marginTop: 2,
  },
  itemPrice: {
    ...typography.titleSm,
    color: colors.textPrimary,
    fontWeight: '700',
    marginTop: 4,
  },
  itemActionCol: {
    alignItems: 'flex-end',
  },
  deleteBtn: {
    marginTop: spacing.xs,
    padding: 2,
  },
  deleteIcon: {
    fontSize: 14,
  },
  couponSection: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
  },
  couponInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingLeft: spacing.md,
    overflow: 'hidden',
  },
  couponInput: {
    flex: 1,
    ...typography.bodyLg,
    color: colors.textPrimary,
  },
  applyBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  applyBtnText: {
    color: colors.surface,
    fontWeight: '700',
    fontSize: 14,
  },
  appliedCouponBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F0FDF4',
    borderWidth: 1,
    borderColor: colors.success,
    padding: spacing.md,
    borderRadius: radius.md,
  },
  couponTextCol: {
    flex: 1,
  },
  appliedCode: {
    ...typography.titleSm,
    color: colors.success,
    fontWeight: '700',
  },
  appliedDesc: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
  removeCouponText: {
    ...typography.titleSm,
    color: colors.error,
    fontWeight: '600',
  },
  couponMsg: {
    ...typography.bodySm,
    marginTop: spacing.xs,
  },
  couponErr: {
    color: colors.error,
  },
  couponSuccess: {
    color: colors.success,
  },
  billSection: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
  },
  billCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  billRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  billLabel: {
    ...typography.bodyMd,
    color: colors.textSecondary,
  },
  billVal: {
    ...typography.titleSm,
    color: colors.textPrimary,
  },
  discountLabel: {
    ...typography.bodyMd,
    color: colors.success,
  },
  discountVal: {
    ...typography.titleSm,
    color: colors.success,
    fontWeight: '700',
  },
  billDivider: {
    height: 1,
    backgroundColor: colors.divider,
    marginVertical: spacing.xs,
  },
  grandTotalLabel: {
    ...typography.titleLg,
    color: colors.textPrimary,
  },
  grandTotalVal: {
    ...typography.heading3,
    color: colors.primary,
  },
  spacer: {
    height: 100,
  },
  stickyBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    ...shadows.lg,
  },
  stickyItemsLabel: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  stickyTotal: {
    ...typography.heading3,
    color: colors.primary,
  },
  checkoutBtn: {
    minWidth: 180,
  },
  pressed: {
    opacity: 0.8,
  },
});
