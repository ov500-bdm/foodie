import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

export interface Review {
  id: number;
  name: string;
  avatar: string;
  rating: number;
  text: string;
  date: string;
}

export interface ReviewItemProps {
  review: Review;
}

export const ReviewItem = ({ review }: ReviewItemProps) => {
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.userCol}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{review.avatar}</Text>
          </View>
          <View>
            <Text style={styles.name}>{review.name}</Text>
            <Text style={styles.date}>{review.date}</Text>
          </View>
        </View>

        <View style={styles.ratingBadge}>
          <Text style={styles.starText}>★</Text>
          <Text style={styles.ratingText}>{review.rating}</Text>
        </View>
      </View>

      <Text style={styles.comment}>{review.text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  userCol: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    backgroundColor: '#FFE8E5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  avatarText: {
    color: colors.primary,
    fontWeight: '700',
    fontSize: 12,
  },
  name: {
    ...typography.titleSm,
    color: colors.textPrimary,
  },
  date: {
    ...typography.caption,
    color: colors.textTertiary,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.success,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: radius.sm,
  },
  starText: {
    color: colors.surface,
    fontSize: 10,
    marginRight: 2,
  },
  ratingText: {
    color: colors.surface,
    fontSize: 11,
    fontWeight: '700',
  },
  comment: {
    ...typography.bodyMd,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
});
