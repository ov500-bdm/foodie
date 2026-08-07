import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { colors, radius, spacing, typography } from '@shared/theme';
import { Button } from '@shared/components';

export interface SplashScreenProps {
  onGetStarted: () => void;
  onSkip: () => void;
}

export const SplashScreen = ({ onGetStarted, onSkip }: SplashScreenProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.logoBadge}>
          <Text style={styles.logoIcon}>🍔</Text>
        </View>
        <Text style={styles.title}>FoodieGo</Text>
        <Text style={styles.subtitle}>
          Delicious meals delivered right to your doorstep, fast and fresh.
        </Text>
      </View>

      <View style={styles.footer}>
        <Button
          title="Get Started"
          onPress={onGetStarted}
          variant="primary"
          style={styles.actionBtn}
        />

        <Pressable
          style={({ pressed }) => [
            styles.skipButton,
            pressed && styles.pressed,
          ]}
          onPress={onSkip}
          accessibilityRole="button"
          accessibilityLabel="Skip for now">
          <Text style={styles.skipText}>Skip for now</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing['4xl'],
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoBadge: {
    width: 100,
    height: 100,
    borderRadius: radius['2xl'],
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  logoIcon: {
    fontSize: 50,
  },
  title: {
    ...typography.heading1,
    color: colors.primary,
    marginBottom: spacing.sm,
  },
  subtitle: {
    ...typography.bodyLg,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingHorizontal: spacing.lg,
  },
  footer: {
    width: '100%',
    alignItems: 'center',
  },
  actionBtn: {
    width: '100%',
    marginBottom: spacing.md,
  },
  skipButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  skipText: {
    ...typography.bodyMd,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  pressed: {
    opacity: 0.6,
  },
});
