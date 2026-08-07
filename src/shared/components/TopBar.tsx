import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors, layout, spacing, typography } from '../theme';

export interface TopBarProps {
  title?: string;
  onBackPress?: () => void;
  rightAction?: React.ReactNode;
}

export const TopBar = ({ title, onBackPress, rightAction }: TopBarProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.leftContainer}>
        {onBackPress && (
          <Pressable
            style={({ pressed }) => [
              styles.backButton,
              pressed && styles.pressed,
            ]}
            onPress={onBackPress}
            accessibilityRole="button"
            accessibilityLabel="Go back">
            <Text style={styles.backIcon}>←</Text>
          </Pressable>
        )}
      </View>

      <View style={styles.centerContainer}>
        {title && (
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
        )}
      </View>

      <View style={styles.rightContainer}>{rightAction}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: layout.topBarHeight,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  leftContainer: {
    width: 40,
    alignItems: 'flex-start',
  },
  centerContainer: {
    flex: 1,
    alignItems: 'center',
  },
  rightContainer: {
    width: 40,
    alignItems: 'flex-end',
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 22,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.6,
  },
  title: {
    ...typography.titleLg,
    color: colors.textPrimary,
  },
});
