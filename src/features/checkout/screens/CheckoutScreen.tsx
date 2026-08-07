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
import { TopBar, Button, RadioOption } from '@shared/components';
import { useCart } from '@features/cart/context/CartContext';
import { useAuth } from '@features/auth';

export interface CheckoutScreenProps {
  onBack?: () => void;
  onOrderSuccess?: (orderId: string) => void;
}

export const CheckoutScreen = ({
  onBack,
  onOrderSuccess = () => { },
}: CheckoutScreenProps) => {
  const { grandTotal, clearCart } = useCart();
  const { user } = useAuth();

  const [selectedAddress, setSelectedAddress] = useState<'home' | 'office'>('home');
  const [phone, setPhone] = useState<string>(user?.phone || '9876543210');
  const [instructions, setInstructions] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'online' | 'cod'>('online');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handlePlaceOrder = async () => {
    setIsSubmitting(true);
    // Simulate order placement API call
    await new Promise<void>((resolve) => setTimeout(resolve, 1200));
    setIsSubmitting(false);

    const generatedOrderId = `FG-${Math.floor(10000 + Math.random() * 90000)}`;
    clearCart();
    onOrderSuccess(generatedOrderId);
  };

  return (
    <View style={styles.container}>
      <TopBar title="Checkout" onBackPress={onBack} />

      <ScrollView showsVerticalScrollIndicator={false} style={styles.scroll}>
        {/* Delivery Address Section */}
        <View style={styles.sectionBlock}>
          <Text style={styles.sectionTitle}>Delivery Address 📍</Text>

          <Pressable
            style={[
              styles.addressCard,
              selectedAddress === 'home' && styles.addressCardActive,
            ]}
            onPress={() => setSelectedAddress('home')}
            accessibilityRole="radio"
            accessibilityState={{ selected: selectedAddress === 'home' }}>
            <View style={styles.addressHeaderRow}>
              <Text style={styles.addressType}>🏠 Home</Text>
              <Text style={styles.defaultBadge}>Default</Text>
            </View>
            <Text style={styles.addressText}>
              42, Maple Street, Koramangala 4th Block, Bangalore 560034
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.addressCard,
              selectedAddress === 'office' && styles.addressCardActive,
            ]}
            onPress={() => setSelectedAddress('office')}
            accessibilityRole="radio"
            accessibilityState={{ selected: selectedAddress === 'office' }}>
            <View style={styles.addressHeaderRow}>
              <Text style={styles.addressType}>🏢 Office</Text>
            </View>
            <Text style={styles.addressText}>
              7th Floor, Tower B, Prestige Tech Park, Bangalore 560066
            </Text>
          </Pressable>
        </View>

        {/* Contact Phone */}
        <View style={styles.sectionBlock}>
          <Text style={styles.sectionTitle}>Contact Phone 📱</Text>
          <TextInput
            style={styles.phoneInput}
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            accessibilityLabel="Contact phone number"
          />
        </View>

        {/* Delivery Instructions */}
        <View style={styles.sectionBlock}>
          <Text style={styles.sectionTitle}>Delivery Instructions (Optional)</Text>
          <TextInput
            style={styles.textArea}
            placeholder="e.g. Leave at security desk, call upon arrival..."
            placeholderTextColor={colors.textTertiary}
            multiline
            numberOfLines={3}
            value={instructions}
            onChangeText={setInstructions}
            accessibilityLabel="Delivery instructions input"
          />
        </View>

        {/* Payment Method */}
        <View style={styles.sectionBlock}>
          <Text style={styles.sectionTitle}>Payment Method 💳</Text>

          <RadioOption
            label="Online Payment (UPI / Cards / NetBanking)"
            selected={paymentMethod === 'online'}
            onSelect={() => setPaymentMethod('online')}
          />

          <RadioOption
            label="Cash on Delivery (COD)"
            selected={paymentMethod === 'cod'}
            onSelect={() => setPaymentMethod('cod')}
          />
        </View>

        <View style={styles.spacer} />
      </ScrollView>

      {/* Sticky Place Order CTA */}
      <View style={styles.stickyFooter}>
        <View>
          <Text style={styles.totalLabel}>Total Payable</Text>
          <Text style={styles.totalVal}>₹{grandTotal}</Text>
        </View>

        <Button
          title={`Place Order — ₹${grandTotal}`}
          onPress={handlePlaceOrder}
          loading={isSubmitting}
          variant="primary"
          style={styles.placeOrderBtn}
        />
      </View>
    </View>
  );
};

export default CheckoutScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  scroll: {
    flex: 1,
  },
  sectionBlock: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
  },
  sectionTitle: {
    ...typography.heading3,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  addressCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.xs,
  },
  addressCardActive: {
    borderColor: colors.primary,
    backgroundColor: '#FFF5F3',
  },
  addressHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  addressType: {
    ...typography.titleSm,
    color: colors.textPrimary,
  },
  defaultBadge: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: '700',
    backgroundColor: '#FFE8E5',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: radius.sm,
  },
  addressText: {
    ...typography.bodySm,
    color: colors.textSecondary,
  },
  phoneInput: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    ...typography.titleMd,
    color: colors.textPrimary,
  },
  textArea: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    ...typography.bodyLg,
    color: colors.textPrimary,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  spacer: {
    height: 100,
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
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    ...shadows.lg,
  },
  totalLabel: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  totalVal: {
    ...typography.heading3,
    color: colors.primary,
  },
  placeOrderBtn: {
    minWidth: 190,
  },
});
