import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, radius, shadows, spacing, typography } from '@shared/theme';
import { Button } from '@shared/components';

export interface OrderSuccessScreenProps {
  orderId?: string;
  onTrackOrder?: () => void;
  onContinueShopping?: () => void;
}

export const OrderSuccessScreen = ({
  orderId = 'FG-28472',
  onTrackOrder = () => {},
  onContinueShopping = () => {},
}: OrderSuccessScreenProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.badgeCircle}>
          <Text style={styles.checkIcon}>🎉</Text>
        </View>

        <Text style={styles.title}>Order Placed!</Text>
        <Text style={styles.subtitle}>
          Your order has been sent to the restaurant and is being prepared.
        </Text>

        <View style={styles.orderCard}>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Order ID</Text>
            <Text style={styles.value}>{orderId}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoRow}>
            <Text style={styles.label}>Estimated Delivery</Text>
            <Text style={styles.valueHighlight}>25 - 30 mins 🚀</Text>
          </View>
        </View>

        <Button
          title="Track Order"
          onPress={onTrackOrder}
          variant="primary"
          style={styles.actionBtn}
        />

        <Button
          title="Continue Shopping"
          onPress={onContinueShopping}
          variant="ghost"
          style={styles.actionBtn}
        />
      </View>
    </View>
  );
};

export default OrderSuccessScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  content: {
    width: '100%',
    alignItems: 'center',
  },
  badgeCircle: {
    width: 80,
    height: 80,
    borderRadius: radius.full,
    backgroundColor: '#F0FDF4',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
    borderWidth: 2,
    borderColor: colors.success,
  },
  checkIcon: {
    fontSize: 40,
  },
  title: {
    ...typography.heading1,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.bodyLg,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  orderCard: {
    width: '100%',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.xl,
    ...shadows.sm,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    ...typography.bodyMd,
    color: colors.textSecondary,
  },
  value: {
    ...typography.titleLg,
    color: colors.textPrimary,
  },
  valueHighlight: {
    ...typography.titleLg,
    color: colors.success,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: colors.divider,
    marginVertical: spacing.md,
  },
  actionBtn: {
    width: '100%',
    marginBottom: spacing.xs,
  },
});
