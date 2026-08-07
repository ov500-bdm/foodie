import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Restaurant } from '@shared/constants/mockData';
import { colors, radius, shadows, spacing, typography } from '@shared/theme';

export interface RestaurantCardProps {
  restaurant: Restaurant;
  onPress: (id: number) => void;
  variant?: 'horizontal' | 'vertical';
}

export const RestaurantCard = ({
  restaurant,
  onPress,
  variant = 'horizontal',
}: RestaurantCardProps) => {
  const isVert = variant === 'vertical';

  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        isVert ? styles.vertCard : styles.horizCard,
        pressed && styles.pressed,
      ]}
      onPress={() => onPress(restaurant.id)}
      accessibilityRole="button"
      accessibilityLabel={`${restaurant.name}, rating ${restaurant.rating}`}>
      {/* Banner / Cover background */}
      <View
        style={[
          styles.cover,
          { backgroundColor: restaurant.gradient || colors.primary },
          !restaurant.isOpen && styles.closedCover,
        ]}>
        <Text style={styles.coverEmoji}>🏪</Text>

        {restaurant.offer && (
          <View style={styles.offerBadge}>
            <Text style={styles.offerText}>{restaurant.offer}</Text>
          </View>
        )}

        <Pressable
          style={styles.favoriteBtn}
          accessibilityLabel="Toggle favorite">
          <Text style={styles.heartIcon}>
            {restaurant.isFavorite ? '❤️' : '🤍'}
          </Text>
        </Pressable>

        {!restaurant.isOpen && (
          <View style={styles.closedOverlay}>
            <Text style={styles.closedText}>
              Closed • Opens {restaurant.opensAt || '11:00 AM'}
            </Text>
          </View>
        )}
      </View>

      {/* Info Section */}
      <View style={styles.infoSection}>
        <View style={styles.titleRow}>
          <Text style={styles.name} numberOfLines={1}>
            {restaurant.name}
          </Text>

          <View style={styles.ratingBadge}>
            <Text style={styles.ratingStar}>★</Text>
            <Text style={styles.ratingText}>{restaurant.rating}</Text>
          </View>
        </View>

        <Text style={styles.cuisine} numberOfLines={1}>
          {restaurant.cuisine}
        </Text>

        <View style={styles.metaRow}>
          <Text style={styles.metaText}>⏱️ {restaurant.deliveryTime}</Text>
          <Text style={styles.metaDot}>•</Text>
          <Text style={styles.metaText}>
            {restaurant.deliveryFee === 0
              ? 'FREE Delivery'
              : `₹${restaurant.deliveryFee} Fee`}
          </Text>
          <Text style={styles.metaDot}>•</Text>
          <Text style={styles.metaText}>{restaurant.priceRange}</Text>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    overflow: 'hidden',
    ...shadows.sm,
  },
  horizCard: {
    width: 260,
    marginRight: spacing.md,
  },
  vertCard: {
    width: '100%',
    marginBottom: spacing.md,
  },
  pressed: {
    opacity: 0.9,
  },
  cover: {
    height: 120,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  closedCover: {
    opacity: 0.6,
  },
  coverEmoji: {
    fontSize: 48,
  },
  offerBadge: {
    position: 'absolute',
    bottom: spacing.xs,
    left: spacing.xs,
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.sm,
  },
  offerText: {
    color: colors.surface,
    fontSize: 10,
    fontWeight: '700',
  },
  favoriteBtn: {
    position: 'absolute',
    top: spacing.xs,
    right: spacing.xs,
    width: 32,
    height: 32,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartIcon: {
    fontSize: 14,
  },
  closedOverlay: {
    position: 'absolute',
    inset: 0,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closedText: {
    color: colors.surface,
    fontWeight: '700',
    fontSize: 12,
  },
  infoSection: {
    padding: spacing.md,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  name: {
    ...typography.titleLg,
    color: colors.textPrimary,
    flex: 1,
    marginRight: spacing.xs,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.success,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: radius.sm,
  },
  ratingStar: {
    color: colors.surface,
    fontSize: 10,
    marginRight: 2,
  },
  ratingText: {
    color: colors.surface,
    fontSize: 11,
    fontWeight: '700',
  },
  cuisine: {
    ...typography.bodySm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  metaText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  metaDot: {
    marginHorizontal: 4,
    color: colors.textTertiary,
    fontSize: 10,
  },
});
