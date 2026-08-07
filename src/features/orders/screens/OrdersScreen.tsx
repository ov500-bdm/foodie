import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';
import { colors, radius, shadows, spacing, typography } from '@shared/theme';
import { TopBar, Button, VegIndicator } from '@shared/components';
import { useCart } from '@features/cart/context/CartContext';
import { orderService } from '../services/orderService';
import { OrderRecord, OrderStatus } from '../types/order.types';

export interface OrdersScreenProps {
  onReorderPress?: () => void;
}

type TabType = 'ongoing' | 'past';

export const OrdersScreen = ({ onReorderPress }: OrdersScreenProps) => {
  const [activeTab, setActiveTab] = useState<TabType>('ongoing');
  const { addItem } = useCart();

  const ongoingOrders = orderService.getOngoingOrders();
  const pastOrders = orderService.getPastOrders();

  const displayOrders = activeTab === 'ongoing' ? ongoingOrders : pastOrders;

  const renderStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'preparing':
        return (
          <View style={[styles.statusBadge, styles.badgePreparing]}>
            <Text style={styles.badgeTextPreparing}>⏳ Preparing</Text>
          </View>
        );
      case 'delivered':
        return (
          <View style={[styles.statusBadge, styles.badgeDelivered]}>
            <Text style={styles.badgeTextDelivered}>✅ Delivered</Text>
          </View>
        );
      case 'cancelled':
        return (
          <View style={[styles.statusBadge, styles.badgeCancelled]}>
            <Text style={styles.badgeTextCancelled}>✕ Cancelled</Text>
          </View>
        );
    }
  };

  const handleReorder = (order: OrderRecord) => {
    // Re-add items into cart
    order.items.forEach((item) => {
      addItem(
        {
          id: Math.floor(Math.random() * 1000),
          name: item.name,
          restaurant: order.restaurant,
          restaurantId: order.restaurantId,
          price: item.price,
          originalPrice: null,
          isVeg: item.isVeg,
          rating: 4.5,
          description: item.name,
          ingredients: [],
          category: 'Main',
          gradient: '#FF6B35',
        },
        'Regular',
        [],
        item.qty
      );
    });

    if (onReorderPress) {
      onReorderPress();
    }
  };

  return (
    <View style={styles.container}>
      <TopBar title="My Orders" />

      {/* Tab Switcher */}
      <View style={styles.tabContainer}>
        <Pressable
          style={[styles.tabBtn, activeTab === 'ongoing' && styles.tabBtnActive]}
          onPress={() => setActiveTab('ongoing')}
          accessibilityRole="tab"
          accessibilityState={{ selected: activeTab === 'ongoing' }}>
          <Text
            style={[
              styles.tabText,
              activeTab === 'ongoing' && styles.tabTextActive,
            ]}>
            Ongoing ({ongoingOrders.length})
          </Text>
        </Pressable>

        <Pressable
          style={[styles.tabBtn, activeTab === 'past' && styles.tabBtnActive]}
          onPress={() => setActiveTab('past')}
          accessibilityRole="tab"
          accessibilityState={{ selected: activeTab === 'past' }}>
          <Text
            style={[
              styles.tabText,
              activeTab === 'past' && styles.tabTextActive,
            ]}>
            Past Orders ({pastOrders.length})
          </Text>
        </Pressable>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.scroll}>
        {displayOrders.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyIcon}>📋</Text>
            <Text style={styles.emptyTitle}>No Orders Found</Text>
            <Text style={styles.emptySubtitle}>
              {activeTab === 'ongoing'
                ? 'You have no active orders right now.'
                : 'You have no past order history.'}
            </Text>
          </View>
        ) : (
          displayOrders.map((order) => (
            <View key={order.id} style={styles.orderCard}>
              {/* Header */}
              <View style={styles.cardHeader}>
                <View style={styles.restCol}>
                  <Text style={styles.restName}>{order.restaurant}</Text>
                  <Text style={styles.dateText}>
                    {order.date} • {order.id}
                  </Text>
                </View>
                {renderStatusBadge(order.status)}
              </View>

              <View style={styles.divider} />

              {/* Items List */}
              <View style={styles.itemsList}>
                {order.items.map((item, idx) => (
                  <View key={idx} style={styles.itemRow}>
                    <View style={styles.itemNameGroup}>
                      <VegIndicator isVeg={item.isVeg} size={12} />
                      <Text style={styles.itemQty}>{item.qty}x</Text>
                      <Text style={styles.itemName}>{item.name}</Text>
                    </View>
                    <Text style={styles.itemPrice}>₹{item.price * item.qty}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.divider} />

              {/* Footer Total & Reorder Action */}
              <View style={styles.cardFooter}>
                <View>
                  <Text style={styles.totalLabel}>Total Amount</Text>
                  <Text style={styles.totalVal}>₹{order.total}</Text>
                </View>

                {order.status === 'delivered' && (
                  <Button
                    title="Reorder"
                    onPress={() => handleReorder(order)}
                    variant="secondary"
                    size="small"
                  />
                )}
              </View>
            </View>
          ))
        )}

        <View style={styles.spacer} />
      </ScrollView>
    </View>
  );
};

export default OrdersScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: spacing.md,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabBtnActive: {
    borderBottomColor: colors.primary,
  },
  tabText: {
    ...typography.titleSm,
    color: colors.textSecondary,
  },
  tabTextActive: {
    color: colors.primary,
    fontWeight: '700',
  },
  scroll: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  emptyBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing['4xl'],
  },
  emptyIcon: {
    fontSize: 56,
    marginBottom: spacing.md,
  },
  emptyTitle: {
    ...typography.heading2,
    color: colors.textPrimary,
  },
  emptySubtitle: {
    ...typography.bodyMd,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  orderCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.sm,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  restCol: {
    flex: 1,
  },
  restName: {
    ...typography.titleLg,
    color: colors.textPrimary,
  },
  dateText: {
    ...typography.caption,
    color: colors.textTertiary,
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.full,
  },
  badgePreparing: {
    backgroundColor: '#FFFBEB',
    borderWidth: 1,
    borderColor: colors.warning,
  },
  badgeTextPreparing: {
    color: colors.warning,
    fontSize: 11,
    fontWeight: '700',
  },
  badgeDelivered: {
    backgroundColor: '#F0FDF4',
    borderWidth: 1,
    borderColor: colors.success,
  },
  badgeTextDelivered: {
    color: colors.success,
    fontSize: 11,
    fontWeight: '700',
  },
  badgeCancelled: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: colors.error,
  },
  badgeTextCancelled: {
    color: colors.error,
    fontSize: 11,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: colors.divider,
    marginVertical: spacing.md,
  },
  itemsList: {},
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  itemNameGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  itemQty: {
    ...typography.titleSm,
    color: colors.textPrimary,
    marginHorizontal: spacing.xs,
    fontWeight: '700',
  },
  itemName: {
    ...typography.bodyMd,
    color: colors.textPrimary,
  },
  itemPrice: {
    ...typography.titleSm,
    color: colors.textSecondary,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  totalLabel: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  totalVal: {
    ...typography.titleLg,
    color: colors.textPrimary,
    fontWeight: '700',
  },
  spacer: {
    height: 60,
  },
});
