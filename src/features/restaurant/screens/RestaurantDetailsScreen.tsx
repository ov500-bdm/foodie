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
  Dish,
} from '@shared/constants/mockData';
import { colors, radius, shadows, spacing, typography } from '@shared/theme';
import { TopBar, ReviewItem } from '@shared/components';
import { FoodCardHorizontal } from '../components/FoodCardHorizontal';

export interface RestaurantDetailsScreenProps {
  restaurantId?: number;
  onBack?: () => void;
  onSelectFood?: (id: number) => void;
  onWriteReview?: () => void;
}

const CATEGORIES = ['All', 'Starters', 'Main Course', 'Biryani', 'Breads', 'Desserts'];

export const RestaurantDetailsScreen = ({
  restaurantId = 1,
  onBack,
  onSelectFood = () => {},
  onWriteReview,
}: RestaurantDetailsScreenProps) => {
  const restaurant =
    MOCK_RESTAURANTS.find((r) => r.id === restaurantId) || MOCK_RESTAURANTS[0];

  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [vegOnly, setVegOnly] = useState<boolean>(false);
  const [isFav, setIsFav] = useState<boolean>(restaurant.isFavorite);

  const mockReviews = [
    {
      id: 1,
      name: 'Priya M.',
      avatar: 'PM',
      rating: 5,
      text: 'The food was absolutely divine! Perfect blend of spices and fresh ingredients.',
      date: '2 days ago',
    },
    {
      id: 2,
      name: 'Rahul K.',
      avatar: 'RK',
      rating: 4,
      text: 'Good portions and prompt delivery. Highly recommended!',
      date: '1 week ago',
    },
  ];

  const getFilteredDishes = (): Dish[] => {
    return MOCK_DISHES.filter((dish) => {
      const categoryMatch =
        activeCategory === 'All' || dish.category === activeCategory;
      const vegMatch = !vegOnly || dish.isVeg;
      return categoryMatch && vegMatch;
    });
  };

  return (
    <View style={styles.container}>
      <TopBar
        title={restaurant.name}
        onBackPress={onBack}
        rightAction={
          <Pressable onPress={() => setIsFav(!isFav)}>
            <Text style={styles.favIcon}>{isFav ? '❤️' : '🤍'}</Text>
          </Pressable>
        }
      />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Cover Hero Banner */}
        <View
          style={[
            styles.heroCover,
            { backgroundColor: restaurant.gradient || colors.primary },
          ]}>
          <Text style={styles.heroEmoji}>🍔</Text>
          {restaurant.offer && (
            <View style={styles.offerBadge}>
              <Text style={styles.offerText}>🏷️ {restaurant.offer}</Text>
            </View>
          )}
        </View>

        {/* Restaurant Header Info Card */}
        <View style={styles.infoCard}>
          <Text style={styles.name}>{restaurant.name}</Text>
          <Text style={styles.cuisine}>{restaurant.cuisine}</Text>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <View style={styles.ratingBadge}>
                <Text style={styles.starText}>★</Text>
                <Text style={styles.ratingText}>{restaurant.rating}</Text>
              </View>
              <Text style={styles.statLabel}>
                {restaurant.ratingCount}+ ratings
              </Text>
            </View>

            <View style={styles.dividerVertical} />

            <View style={styles.statBox}>
              <Text style={styles.statValue}>⏱️ {restaurant.deliveryTime}</Text>
              <Text style={styles.statLabel}>Delivery Time</Text>
            </View>

            <View style={styles.dividerVertical} />

            <View style={styles.statBox}>
              <Text style={styles.statValue}>{restaurant.priceRange}</Text>
              <Text style={styles.statLabel}>Average Cost</Text>
            </View>
          </View>
        </View>

        {/* Veg Toggle Bar */}
        <View style={styles.filterSection}>
          <View style={styles.toggleRow}>
            <Text style={styles.toggleLabel}>Veg Only</Text>
            <Pressable
              style={[styles.switchTrack, vegOnly && styles.switchTrackActive]}
              onPress={() => setVegOnly(!vegOnly)}
              accessibilityRole="switch"
              accessibilityState={{ checked: vegOnly }}>
              <View
                style={[styles.switchThumb, vegOnly && styles.switchThumbActive]}
              />
            </Pressable>
          </View>

          {/* Categories Tab Scroll */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryScroll}>
            {CATEGORIES.map((cat) => (
              <Pressable
                key={cat}
                style={[
                  styles.catChip,
                  activeCategory === cat && styles.activeCatChip,
                ]}
                onPress={() => setActiveCategory(cat)}>
                <Text
                  style={[
                    styles.catText,
                    activeCategory === cat && styles.activeCatText,
                  ]}>
                  {cat}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* Menu Items List */}
        <View style={styles.menuList}>
          <Text style={styles.menuSectionTitle}>
            Menu Items ({getFilteredDishes().length})
          </Text>

          {getFilteredDishes().map((dish) => (
            <FoodCardHorizontal
              key={dish.id}
              dish={dish}
              onPress={onSelectFood}
              onAddPress={() => {}}
            />
          ))}
        </View>

        {/* Customer Reviews Section */}
        <View style={styles.reviewsSection}>
          <View style={styles.reviewHeaderRow}>
            <Text style={styles.reviewsTitle}>Customer Reviews</Text>
            <Pressable onPress={onWriteReview}>
              <Text style={styles.writeReviewText}>Write a Review</Text>
            </Pressable>
          </View>

          {mockReviews.map((rev) => (
            <ReviewItem key={rev.id} review={rev} />
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default RestaurantDetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  favIcon: {
    fontSize: 20,
  },
  heroCover: {
    height: 160,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  heroEmoji: {
    fontSize: 64,
  },
  offerBadge: {
    position: 'absolute',
    bottom: spacing.md,
    left: spacing.lg,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    ...shadows.sm,
  },
  offerText: {
    ...typography.titleSm,
    color: colors.primary,
    fontWeight: '700',
  },
  infoCard: {
    backgroundColor: colors.surface,
    marginHorizontal: spacing.lg,
    marginTop: -spacing.xl,
    borderRadius: radius.lg,
    padding: spacing.lg,
    ...shadows.md,
  },
  name: {
    ...typography.heading2,
    color: colors.textPrimary,
  },
  cuisine: {
    ...typography.bodyMd,
    color: colors.textSecondary,
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },
  statBox: {
    alignItems: 'center',
    flex: 1,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.success,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.sm,
    marginBottom: 2,
  },
  starText: {
    color: colors.surface,
    fontSize: 12,
    marginRight: 2,
  },
  ratingText: {
    color: colors.surface,
    fontWeight: '700',
    fontSize: 12,
  },
  statValue: {
    ...typography.titleSm,
    color: colors.textPrimary,
  },
  statLabel: {
    ...typography.caption,
    color: colors.textTertiary,
    marginTop: 2,
  },
  dividerVertical: {
    width: 1,
    height: 30,
    backgroundColor: colors.divider,
  },
  filterSection: {
    marginVertical: spacing.md,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },
  toggleLabel: {
    ...typography.titleSm,
    color: colors.textPrimary,
  },
  switchTrack: {
    width: 44,
    height: 24,
    borderRadius: radius.full,
    backgroundColor: colors.border,
    padding: 2,
    justifyContent: 'center',
  },
  switchTrackActive: {
    backgroundColor: colors.success,
  },
  switchThumb: {
    width: 20,
    height: 20,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
  },
  switchThumbActive: {
    alignSelf: 'flex-end',
  },
  categoryScroll: {
    paddingHorizontal: spacing.lg,
  },
  catChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: spacing.xs,
  },
  activeCatChip: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  catText: {
    ...typography.titleSm,
    color: colors.textSecondary,
  },
  activeCatText: {
    color: colors.surface,
    fontWeight: '700',
  },
  menuList: {
    paddingHorizontal: spacing.lg,
  },
  menuSectionTitle: {
    ...typography.titleLg,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  reviewsSection: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing['4xl'],
  },
  reviewHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  reviewsTitle: {
    ...typography.heading3,
    color: colors.textPrimary,
  },
  writeReviewText: {
    ...typography.titleSm,
    color: colors.primary,
  },
});
