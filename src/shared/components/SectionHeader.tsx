import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../theme';

export interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  onSeeAllPress?: () => void;
  seeAllLabel?: string;
}

export const SectionHeader = ({
  title,
  subtitle,
  onSeeAllPress,
  seeAllLabel = 'See All',
}: SectionHeaderProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.textColumn}>
        <Text style={styles.title}>{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>

      {onSeeAllPress && (
        <Pressable
          style={({ pressed }) => [
            styles.seeAllBtn,
            pressed && styles.pressed,
          ]}
          onPress={onSeeAllPress}
          accessibilityRole="button"
          accessibilityLabel={`${seeAllLabel} ${title}`}>
          <Text style={styles.seeAllText}>{seeAllLabel}</Text>
          <Text style={styles.arrowIcon}> ›</Text>
        </Pressable>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  textColumn: {
    flex: 1,
  },
  title: {
    ...typography.heading3,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.bodySm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  seeAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.xs,
    paddingLeft: spacing.sm,
  },
  seeAllText: {
    ...typography.titleSm,
    color: colors.primary,
  },
  arrowIcon: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.7,
  },
});
