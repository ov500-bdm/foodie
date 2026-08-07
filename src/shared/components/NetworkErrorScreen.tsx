import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../theme';
import { Button } from './Button';

export interface NetworkErrorScreenProps {
  onRetry?: () => void;
  message?: string;
}

export const NetworkErrorScreen = ({
  onRetry = () => {},
  message = 'Unable to connect to FoodieGo servers. Please check your internet connection and try again.',
}: NetworkErrorScreenProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>📡</Text>
      <Text style={styles.title}>Connection Lost</Text>
      <Text style={styles.subtitle}>{message}</Text>

      <Button
        title="Try Again"
        onPress={onRetry}
        variant="primary"
        style={styles.retryBtn}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  icon: {
    fontSize: 64,
    marginBottom: spacing.md,
  },
  title: {
    ...typography.heading2,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.bodyMd,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  retryBtn: {
    minWidth: 180,
  },
});
