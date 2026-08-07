import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';
import { colors, radius, spacing, typography } from '@shared/theme';
import { SectionHeader, Button } from '@shared/components';
import { RestaurantCard } from '@features/home/components/RestaurantCard';
import { FoodCardHorizontal } from '@features/restaurant/components/FoodCardHorizontal';
import { searchService, SearchResults } from '../services/searchService';

export interface SearchScreenProps {
  onSelectRestaurant?: (id: number) => void;
  onSelectFood?: (id: number) => void;
  onBrowseCategories?: () => void;
}

export const SearchScreen = ({
  onSelectRestaurant = () => {},
  onSelectFood = () => {},
  onBrowseCategories,
}: SearchScreenProps) => {
  const [query, setQuery] = useState<string>('');
  const [recentSearches, setRecentSearches] = useState<string[]>([
    'Biryani',
    'Pizza',
    'Butter Chicken',
    'Ice Cream',
  ]);

  const trendingTags = [
    'Chicken Biryani',
    'Margherita Pizza',
    'Masala Dosa',
    'Pasta',
    'Momos',
    'Burger',
  ];

  const results: SearchResults = searchService.search(query);
  const hasQuery = query.trim().length > 0;
  const hasResults =
    results.restaurants.length > 0 || results.dishes.length > 0;

  const handleSelectSearchTerm = (term: string) => {
    setQuery(term);
    if (!recentSearches.includes(term)) {
      setRecentSearches([term, ...recentSearches.slice(0, 4)]);
    }
  };

  const handleClearRecent = () => {
    setRecentSearches([]);
  };

  return (
    <View style={styles.container}>
      {/* Search Input Bar */}
      <View style={styles.searchHeader}>
        <View style={styles.inputBox}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Search dishes or restaurants..."
            placeholderTextColor={colors.textTertiary}
            value={query}
            onChangeText={setQuery}
            autoFocus
            accessibilityLabel="Search input field"
          />
          {query ? (
            <Pressable
              onPress={() => setQuery('')}
              accessibilityRole="button"
              accessibilityLabel="Clear search input">
              <Text style={styles.clearIcon}>✕</Text>
            </Pressable>
          ) : null}
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {!hasQuery ? (
          <>
            {/* Recent Searches */}
            {recentSearches.length > 0 && (
              <View style={styles.sectionMargin}>
                <View style={styles.sectionHeaderRow}>
                  <Text style={styles.sectionTitle}>Recent Searches</Text>
                  <Pressable onPress={handleClearRecent}>
                    <Text style={styles.clearAllText}>Clear All</Text>
                  </Pressable>
                </View>

                {recentSearches.map((term) => (
                  <Pressable
                    key={term}
                    style={({ pressed }) => [
                      styles.recentRow,
                      pressed && styles.pressed,
                    ]}
                    onPress={() => handleSelectSearchTerm(term)}>
                    <Text style={styles.recentClock}>🕒</Text>
                    <Text style={styles.recentText}>{term}</Text>
                  </Pressable>
                ))}
              </View>
            )}

            {/* Trending Searches */}
            <View style={styles.sectionMargin}>
              <SectionHeader title="Trending Searches 🔥" />
              <View style={styles.tagsContainer}>
                {trendingTags.map((tag) => (
                  <Pressable
                    key={tag}
                    style={({ pressed }) => [
                      styles.tagChip,
                      pressed && styles.pressed,
                    ]}
                    onPress={() => handleSelectSearchTerm(tag)}>
                    <Text style={styles.tagText}>{tag}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          </>
        ) : hasResults ? (
          <View style={styles.resultsContainer}>
            {/* Matching Dishes */}
            {results.dishes.length > 0 && (
              <View style={styles.sectionMargin}>
                <SectionHeader
                  title={`Dishes (${results.dishes.length})`}
                />
                {results.dishes.map((dish) => (
                  <FoodCardHorizontal
                    key={dish.id}
                    dish={dish}
                    onPress={onSelectFood}
                    onAddPress={() => {}}
                  />
                ))}
              </View>
            )}

            {/* Matching Restaurants */}
            {results.restaurants.length > 0 && (
              <View style={styles.sectionMargin}>
                <SectionHeader
                  title={`Restaurants (${results.restaurants.length})`}
                />
                {results.restaurants.map((rest) => (
                  <RestaurantCard
                    key={rest.id}
                    restaurant={rest}
                    onPress={onSelectRestaurant}
                    variant="vertical"
                  />
                ))}
              </View>
            )}
          </View>
        ) : (
          /* Empty State */
          <View style={styles.emptyStateContainer}>
            <Text style={styles.emptyEmoji}>🔍</Text>
            <Text style={styles.emptyTitle}>No Results Found</Text>
            <Text style={styles.emptySubtitle}>
              We couldn't find any matches for "{query}". Try checking your spelling or search for something else.
            </Text>

            {onBrowseCategories && (
              <Button
                title="Browse Categories"
                onPress={onBrowseCategories}
                variant="primary"
                style={styles.browseBtn}
              />
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default SearchScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  searchHeader: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bg,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    height: 48,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: spacing.xs,
  },
  textInput: {
    flex: 1,
    ...typography.bodyLg,
    color: colors.textPrimary,
  },
  clearIcon: {
    fontSize: 16,
    color: colors.textTertiary,
    padding: spacing.xs,
  },
  sectionMargin: {
    marginTop: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  sectionTitle: {
    ...typography.heading3,
    color: colors.textPrimary,
  },
  clearAllText: {
    ...typography.titleSm,
    color: colors.primary,
  },
  recentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  pressed: {
    opacity: 0.7,
  },
  recentClock: {
    fontSize: 14,
    marginRight: spacing.sm,
  },
  recentText: {
    ...typography.bodyLg,
    color: colors.textPrimary,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: spacing.xs,
  },
  tagChip: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: spacing.xs,
    marginBottom: spacing.xs,
  },
  tagText: {
    ...typography.titleSm,
    color: colors.textSecondary,
  },
  resultsContainer: {
    paddingBottom: spacing['4xl'],
  },
  emptyStateContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing['4xl'],
  },
  emptyEmoji: {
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
    minWidth: 200,
  },
});
