import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';
import { colors, radius, shadows, spacing, typography } from '@shared/theme';
import { TopBar, Button } from '@shared/components';
import { useAuth } from '@features/auth';

export interface ProfileScreenProps {
  onNavigateToWishlist?: () => void;
  onNavigateToNotifications?: () => void;
}

export const ProfileScreen = ({
  onNavigateToWishlist = () => {},
  onNavigateToNotifications = () => {},
}: ProfileScreenProps) => {
  const { user, isGuest, logout } = useAuth();

  const [orderUpdates, setOrderUpdates] = useState<boolean>(true);
  const [promotions, setPromotions] = useState<boolean>(true);
  const [offers, setOffers] = useState<boolean>(false);

  return (
    <View style={styles.container}>
      <TopBar title="My Profile" />

      <ScrollView showsVerticalScrollIndicator={false} style={styles.scroll}>
        {/* User Card */}
        <View style={styles.userCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.name ? user.name.charAt(0) : isGuest ? '👤' : 'U'}
            </Text>
          </View>

          <View style={styles.userCol}>
            <Text style={styles.userName}>
              {user ? user.name : isGuest ? 'Guest User' : 'Foodie Member'}
            </Text>
            <Text style={styles.userPhone}>
              {user ? user.phone : 'Sign in to access your profile'}
            </Text>
          </View>
        </View>

        {/* Account Menu Section */}
        <View style={styles.sectionBlock}>
          <Text style={styles.sectionTitle}>Account</Text>

          <Pressable
            style={({ pressed }) => [styles.rowItem, pressed && styles.pressed]}
            onPress={onNavigateToWishlist}>
            <Text style={styles.rowIcon}>❤️</Text>
            <Text style={styles.rowText}>My Wishlist</Text>
            <Text style={styles.arrowIcon}>›</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [styles.rowItem, pressed && styles.pressed]}
            onPress={onNavigateToNotifications}>
            <Text style={styles.rowIcon}>🔔</Text>
            <Text style={styles.rowText}>Notifications</Text>
            <Text style={styles.arrowIcon}>›</Text>
          </Pressable>

          <View style={styles.rowItem}>
            <Text style={styles.rowIcon}>📍</Text>
            <Text style={styles.rowText}>Saved Addresses (2)</Text>
            <Text style={styles.arrowIcon}>›</Text>
          </View>

          <View style={styles.rowItem}>
            <Text style={styles.rowIcon}>💳</Text>
            <Text style={styles.rowText}>Payment Methods</Text>
            <Text style={styles.arrowIcon}>›</Text>
          </View>
        </View>

        {/* Notification Preferences */}
        <View style={styles.sectionBlock}>
          <Text style={styles.sectionTitle}>Notification Preferences</Text>

          <View style={styles.toggleRow}>
            <Text style={styles.toggleText}>Order Status Updates</Text>
            <Pressable
              style={[styles.switchTrack, orderUpdates && styles.switchTrackActive]}
              onPress={() => setOrderUpdates(!orderUpdates)}
              accessibilityRole="switch"
              accessibilityState={{ checked: orderUpdates }}>
              <View
                style={[
                  styles.switchThumb,
                  orderUpdates && styles.switchThumbActive,
                ]}
              />
            </Pressable>
          </View>

          <View style={styles.toggleRow}>
            <Text style={styles.toggleText}>Promotional SMS & Emails</Text>
            <Pressable
              style={[styles.switchTrack, promotions && styles.switchTrackActive]}
              onPress={() => setPromotions(!promotions)}
              accessibilityRole="switch"
              accessibilityState={{ checked: promotions }}>
              <View
                style={[
                  styles.switchThumb,
                  promotions && styles.switchThumbActive,
                ]}
              />
            </Pressable>
          </View>

          <View style={styles.toggleRow}>
            <Text style={styles.toggleText}>Special Offer Alerts</Text>
            <Pressable
              style={[styles.switchTrack, offers && styles.switchTrackActive]}
              onPress={() => setOffers(!offers)}
              accessibilityRole="switch"
              accessibilityState={{ checked: offers }}>
              <View
                style={[
                  styles.switchThumb,
                  offers && styles.switchThumbActive,
                ]}
              />
            </Pressable>
          </View>
        </View>

        {/* Support Section */}
        <View style={styles.sectionBlock}>
          <Text style={styles.sectionTitle}>Support & Legal</Text>

          <View style={styles.rowItem}>
            <Text style={styles.rowIcon}>❓</Text>
            <Text style={styles.rowText}>Help & Support</Text>
            <Text style={styles.arrowIcon}>›</Text>
          </View>

          <View style={styles.rowItem}>
            <Text style={styles.rowIcon}>🔒</Text>
            <Text style={styles.rowText}>Privacy Policy</Text>
            <Text style={styles.arrowIcon}>›</Text>
          </View>

          <View style={styles.rowItem}>
            <Text style={styles.rowIcon}>📄</Text>
            <Text style={styles.rowText}>Terms of Service</Text>
            <Text style={styles.arrowIcon}>›</Text>
          </View>
        </View>

        {/* Logout Button */}
        <View style={styles.logoutSection}>
          <Button
            title="Log Out"
            onPress={logout}
            variant="secondary"
            style={styles.logoutBtn}
          />

          <Text style={styles.versionText}>FoodieGo v1.0.0 • React Native</Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  scroll: {
    flex: 1,
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.lg,
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.sm,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: radius.full,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  avatarText: {
    color: colors.surface,
    fontWeight: '700',
    fontSize: 24,
  },
  userCol: {
    flex: 1,
  },
  userName: {
    ...typography.heading3,
    color: colors.textPrimary,
  },
  userPhone: {
    ...typography.bodySm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  sectionBlock: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
  },
  sectionTitle: {
    ...typography.heading3,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  rowItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: radius.md,
    marginBottom: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pressed: {
    opacity: 0.7,
  },
  rowIcon: {
    fontSize: 18,
    marginRight: spacing.md,
  },
  rowText: {
    flex: 1,
    ...typography.bodyLg,
    color: colors.textPrimary,
  },
  arrowIcon: {
    fontSize: 18,
    color: colors.textTertiary,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: radius.md,
    marginBottom: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border,
  },
  toggleText: {
    ...typography.bodyLg,
    color: colors.textPrimary,
  },
  switchTrack: {
    width: 44,
    height: 24,
    borderRadius: radius.full,
    backgroundColor: colors.border,
    padding: 2,
    justifyContent: 'center',
  },
  switchTrackActive: {
    backgroundColor: colors.success,
  },
  switchThumb: {
    width: 20,
    height: 20,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
  },
  switchThumbActive: {
    alignSelf: 'flex-end',
  },
  logoutSection: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.xl,
    marginBottom: spacing['4xl'],
    alignItems: 'center',
  },
  logoutBtn: {
    width: '100%',
    marginBottom: spacing.md,
  },
  versionText: {
    ...typography.caption,
    color: colors.textTertiary,
  },
});
