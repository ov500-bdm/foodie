import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';
import {
  MOCK_RESTAURANTS,
  MOCK_DISHES,
  Restaurant,
  Dish,
} from '@shared/constants/mockData';
import { colors, radius, spacing, typography } from '@shared/theme';
import { TopBar } from '@shared/components';
import { RestaurantCard } from '@features/home/components/RestaurantCard';
import { FoodCardHorizontal } from '@features/restaurant/components/FoodCardHorizontal';

export interface WishlistScreenProps {
  onBack?: () => void;
  onSelectRestaurant?: (id: number) => void;
  onSelectFood?: (id: number) => void;
}

export const WishlistScreen = ({
  onBack,
  onSelectRestaurant = () => {},
  onSelectFood = () => {},
}: WishlistScreenProps) => {
  const [activeTab, setActiveTab] = useState<'restaurants' | 'dishes'>('restaurants');
  const [favoriteRestaurants, setFavoriteRestaurants] = useState<Restaurant[]>(
    MOCK_RESTAURANTS.filter((r) => r.isFavorite || r.id === 2 || r.id === 6)
  );
  const [favoriteDishes] = useState<Dish[]>(
    MOCK_DISHES.filter((d) => d.rating >= 4.6)
  );

  return (
    <View style={styles.container}>
      <TopBar title="My Wishlist ❤️" onBackPress={onBack} />

      {/* Tabs */}
      <View style={styles.tabContainer}>
        <Pressable
          style={[styles.tabBtn, activeTab === 'restaurants' && styles.tabBtnActive]}
          onPress={() => setActiveTab('restaurants')}
          accessibilityRole="tab"
          accessibilityState={{ selected: activeTab === 'restaurants' }}>
          <Text
            style={[
              styles.tabText,
              activeTab === 'restaurants' && styles.tabTextActive,
            ]}>
            Restaurants ({favoriteRestaurants.length})
          </Text>
        </Pressable>

        <Pressable
          style={[styles.tabBtn, activeTab === 'dishes' && styles.tabBtnActive]}
          onPress={() => setActiveTab('dishes')}
          accessibilityRole="tab"
          accessibilityState={{ selected: activeTab === 'dishes' }}>
          <Text
            style={[
              styles.tabText,
              activeTab === 'dishes' && styles.tabTextActive,
            ]}>
            Dishes ({favoriteDishes.length})
          </Text>
        </Pressable>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.scroll}>
        {activeTab === 'restaurants' ? (
          favoriteRestaurants.length === 0 ? (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyIcon}>💔</Text>
              <Text style={styles.emptyTitle}>No Favorite Restaurants</Text>
              <Text style={styles.emptySubtitle}>
                Tap the heart icon on any restaurant to add it to your wishlist.
              </Text>
            </View>
          ) : (
            favoriteRestaurants.map((rest) => (
              <RestaurantCard
                key={rest.id}
                restaurant={rest}
                onPress={onSelectRestaurant}
                variant="vertical"
              />
            ))
          )
        ) : favoriteDishes.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyIcon}>💔</Text>
            <Text style={styles.emptyTitle}>No Favorite Dishes</Text>
            <Text style={styles.emptySubtitle}>
              Tap the heart icon on any dish to save it here.
            </Text>
          </View>
        ) : (
          favoriteDishes.map((dish) => (
            <FoodCardHorizontal
              key={dish.id}
              dish={dish}
              onPress={onSelectFood}
              onAddPress={() => {}}
            />
          ))
        )}

        <View style={styles.spacer} />
      </ScrollView>
    </View>
  );
};

export default WishlistScreen;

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
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  spacer: {
    height: 60,
  },
});
