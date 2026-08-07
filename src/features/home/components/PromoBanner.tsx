import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { PromoBannerData } from '@shared/constants/mockData';
import { colors, radius, shadows, spacing, typography } from '@shared/theme';

export interface PromoBannerProps {
  banner: PromoBannerData;
}

export const PromoBanner = ({ banner }: PromoBannerProps) => {
  return (
    <View
      style={[
        styles.bannerCard,
        { backgroundColor: banner.bgGradient || colors.primary },
      ]}>
      <View style={styles.textSide}>
        <View style={styles.badgeRow}>
          <Text style={styles.emoji}>{banner.emoji}</Text>
          <Text style={styles.codeText}>Code: {banner.code}</Text>
        </View>
        <Text style={styles.title}>{banner.title}</Text>
        <Text style={styles.subtitle}>{banner.subtitle}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  bannerCard: {
    width: 300,
    height: 120,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginRight: spacing.md,
    justifyContent: 'center',
    ...shadows.md,
  },
  textSide: {
    justifyContent: 'center',
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  emoji: {
    fontSize: 16,
    marginRight: spacing.xs,
  },
  codeText: {
    color: colors.surface,
    fontSize: 10,
    fontWeight: '700',
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: radius.sm,
  },
  title: {
    ...typography.heading2,
    color: colors.surface,
    fontWeight: '800',
  },
  subtitle: {
    ...typography.bodySm,
    color: colors.surface,
    opacity: 0.9,
    marginTop: 2,
  },
});
