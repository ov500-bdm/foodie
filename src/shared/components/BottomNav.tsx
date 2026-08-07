import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors, layout, radius, shadows, spacing, typography } from '../theme';

export interface TabItem {
  key: string;
  label: string;
  icon: string;
  badgeCount?: number;
}

export interface BottomNavProps {
  currentTab: string;
  onTabSelect: (key: string) => void;
  cartBadgeCount?: number;
}

const TABS: TabItem[] = [
  { key: 'Home', label: 'Home', icon: '🏠' },
  { key: 'Search', label: 'Search', icon: '🔍' },
  { key: 'Cart', label: 'Cart', icon: '🛒' },
  { key: 'Orders', label: 'Orders', icon: '📋' },
  { key: 'Profile', label: 'Profile', icon: '👤' },
];

export const BottomNav = ({
  currentTab,
  onTabSelect,
  cartBadgeCount = 0,
}: BottomNavProps) => {
  return (
    <View style={styles.container}>
      {TABS.map((tab) => {
        const isActive = currentTab === tab.key;
        const count = tab.key === 'Cart' ? cartBadgeCount : tab.badgeCount;

        return (
          <Pressable
            key={tab.key}
            style={({ pressed }) => [
              styles.tabButton,
              pressed && styles.pressed,
            ]}
            onPress={() => onTabSelect(tab.key)}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            accessibilityLabel={`${tab.label} tab`}>
            <View style={styles.iconContainer}>
              <Text style={[styles.iconText, isActive && styles.activeIcon]}>
                {tab.icon}
              </Text>
              {count && count > 0 ? (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>
                    {count > 99 ? '99+' : count}
                  </Text>
                </View>
              ) : null}
            </View>
            <Text
              style={[
                styles.tabLabel,
                isActive ? styles.activeLabel : styles.inactiveLabel,
              ]}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: layout.bottomNavHeight,
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    ...shadows.nav,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xs,
  },
  pressed: {
    opacity: 0.7,
  },
  iconContainer: {
    position: 'relative',
    marginBottom: 2,
  },
  iconText: {
    fontSize: 20,
    color: colors.textSecondary,
  },
  activeIcon: {
    color: colors.primary,
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -10,
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: colors.surface,
    fontSize: 10,
    fontWeight: '700',
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '500',
  },
  activeLabel: {
    color: colors.primary,
    fontWeight: '600',
  },
  inactiveLabel: {
    color: colors.textSecondary,
  },
});
