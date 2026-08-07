import React, { useState } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { MOCK_RESTAURANTS, Restaurant } from '@shared/constants/mockData';
import { colors, spacing } from '@shared/theme';
import { TopBar } from '@shared/components';
import { RestaurantCard, FilterChip } from '@features/home/components';

export interface RestaurantListingScreenProps {
  onBack?: () => void;
  onSelectRestaurant?: (id: number) => void;
}

type FilterType = 'All' | 'Rating 4.0+' | 'Pure Veg' | 'Fast Delivery' | 'Offers';

export const RestaurantListingScreen = ({
  onBack,
  onSelectRestaurant = () => {},
}: RestaurantListingScreenProps) => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');

  const filterOptions: FilterType[] = [
    'All',
    'Rating 4.0+',
    'Pure Veg',
    'Fast Delivery',
    'Offers',
  ];

  const getFilteredRestaurants = (): Restaurant[] => {
    return MOCK_RESTAURANTS.filter((item) => {
      switch (activeFilter) {
        case 'Rating 4.0+':
          return item.rating >= 4.0;
        case 'Pure Veg':
          return item.cuisine.toLowerCase().includes('veg');
        case 'Fast Delivery':
          return parseInt(item.deliveryTime, 10) <= 25;
        case 'Offers':
          return item.offer !== null;
        case 'All':
        default:
          return true;
      }
    });
  };

  return (
    <View style={styles.container}>
      <TopBar title="All Restaurants" onBackPress={onBack} />

      {/* Filter Chips Bar */}
      <View style={styles.filterBar}>
        <FlatList
          horizontal
          data={filterOptions}
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <FilterChip
              label={item}
              active={activeFilter === item}
              onToggle={() => setActiveFilter(item)}
            />
          )}
        />
      </View>

      {/* Restaurant List */}
      <FlatList
        data={getFilteredRestaurants()}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <RestaurantCard
            restaurant={item}
            onPress={onSelectRestaurant}
            variant="vertical"
          />
        )}
      />
    </View>
  );
};

export default RestaurantListingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  filterBar: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  listContainer: {
    padding: spacing.lg,
  },
});
