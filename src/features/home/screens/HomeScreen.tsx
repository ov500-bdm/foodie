import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';
import {
  MOCK_CATEGORIES,
  MOCK_BANNERS,
  MOCK_RESTAURANTS,
  MOCK_DISHES,
} from '@shared/constants/mockData';
import { colors, radius, spacing, typography } from '@shared/theme';
import { SectionHeader } from '@shared/components';
import { useAuth } from '@features/auth';
import {
  RestaurantCard,
  FoodCard,
  PromoBanner,
  CategoryGrid,
} from '../components';

export interface HomeScreenProps {
  onNavigateToSearch?: () => void;
  onNavigateToListing?: () => void;
  onSelectRestaurant?: (id: number) => void;
  onSelectFood?: (id: number) => void;
}

export const HomeScreen = ({
  onNavigateToSearch,
  onNavigateToListing,
  onSelectRestaurant = () => {},
  onSelectFood = () => {},
}: HomeScreenProps) => {
  const { user } = useAuth();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning ☀️';
    if (hour < 17) return 'Good Afternoon 🌤️';
    return 'Good Evening 🌙';
  };

  const popularRestaurants = MOCK_RESTAURANTS.slice(0, 4);
  const topRatedRestaurants = MOCK_RESTAURANTS.slice(0, 5);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header Bar */}
      <View style={styles.header}>
        <View style={styles.headerTextCol}>
          <Text style={styles.greeting}>{getGreeting()}</Text>
          <Text style={styles.userName}>
            {user ? user.name : 'Hungry Foodie'}
          </Text>
          <View style={styles.locationRow}>
            <Text style={styles.locationIcon}>📍</Text>
            <Text style={styles.locationText} numberOfLines={1}>
              42, Koramangala 4th Block, Bangalore
            </Text>
            <Text style={styles.locationArrow}> ▼</Text>
          </View>
        </View>

        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>
            {user?.name ? user.name.charAt(0) : '👤'}
          </Text>
        </View>
      </View>

      {/* Search Bar CTA */}
      <View style={styles.searchSection}>
        <Pressable
          style={({ pressed }) => [
            styles.searchBar,
            pressed && styles.searchPressed,
          ]}
          onPress={onNavigateToSearch}
          accessibilityRole="search"
          accessibilityLabel="Search for dishes and restaurants">
          <Text style={styles.searchIcon}>🔍</Text>
          <Text style={styles.searchPlaceholder}>
            Search for biryani, pizza, burgers...
          </Text>
        </Pressable>
      </View>

      {/* Promo Banner Carousel */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.bannerScroll}>
        {MOCK_BANNERS.map((banner) => (
          <PromoBanner key={banner.id} banner={banner} />
        ))}
      </ScrollView>

      {/* Categories */}
      <View style={styles.sectionMargin}>
        <SectionHeader title="What's on your mind?" />
        <CategoryGrid
          categories={MOCK_CATEGORIES}
          onCategoryPress={() => onNavigateToListing && onNavigateToListing()}
        />
      </View>

      {/* Popular Restaurants Horizontal */}
      <View style={styles.sectionMargin}>
        <SectionHeader
          title="Popular Restaurants"
          onSeeAllPress={onNavigateToListing}
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.cardScroll}>
          {popularRestaurants.map((restaurant) => (
            <RestaurantCard
              key={restaurant.id}
              restaurant={restaurant}
              onPress={onSelectRestaurant}
              variant="horizontal"
            />
          ))}
        </ScrollView>
      </View>

      {/* Recommended Dishes Horizontal */}
      <View style={styles.sectionMargin}>
        <SectionHeader title="Recommended Dishes" />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.cardScroll}>
          {MOCK_DISHES.map((dish) => (
            <FoodCard
              key={dish.id}
              dish={dish}
              onPress={onSelectFood}
              onAddPress={() => {}}
            />
          ))}
        </ScrollView>
      </View>

      {/* Top Rated Near You Vertical */}
      <View style={[styles.sectionMargin, styles.lastSection]}>
        <SectionHeader
          title="Top Rated Near You"
          onSeeAllPress={onNavigateToListing}
        />
        <View style={styles.verticalList}>
          {topRatedRestaurants.map((restaurant) => (
            <RestaurantCard
              key={restaurant.id}
              restaurant={restaurant}
              onPress={onSelectRestaurant}
              variant="vertical"
            />
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },
  headerTextCol: {
    flex: 1,
  },
  greeting: {
    ...typography.bodySm,
    color: colors.textSecondary,
  },
  userName: {
    ...typography.heading2,
    color: colors.textPrimary,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  locationIcon: {
    fontSize: 12,
    marginRight: 2,
  },
  locationText: {
    ...typography.titleSm,
    color: colors.primary,
    maxWidth: 220,
  },
  locationArrow: {
    fontSize: 10,
    color: colors.primary,
  },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.md,
  },
  avatarText: {
    fontSize: 20,
    color: colors.surface,
    fontWeight: '700',
  },
  searchSection: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchPressed: {
    backgroundColor: colors.bg,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: spacing.sm,
  },
  searchPlaceholder: {
    ...typography.bodyLg,
    color: colors.textTertiary,
  },
  bannerScroll: {
    paddingLeft: spacing.lg,
    paddingRight: spacing.sm,
    paddingBottom: spacing.md,
  },
  sectionMargin: {
    marginTop: spacing.sm,
  },
  cardScroll: {
    paddingLeft: spacing.lg,
    paddingRight: spacing.sm,
    paddingBottom: spacing.xs,
  },
  verticalList: {
    paddingHorizontal: spacing.lg,
  },
  lastSection: {
    paddingBottom: spacing['4xl'],
  },
});
