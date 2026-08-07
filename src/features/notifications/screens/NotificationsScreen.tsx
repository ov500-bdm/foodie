import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';
import { colors, radius, spacing, typography } from '@shared/theme';
import { TopBar } from '@shared/components';

export interface NotificationItem {
  id: number;
  type: 'order' | 'promo' | 'offer';
  icon: string;
  title: string;
  text: string;
  time: string;
  unread: boolean;
  bg: string;
}

export interface NotificationsScreenProps {
  onBack?: () => void;
}

export const NotificationsScreen = ({ onBack }: NotificationsScreenProps) => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 1,
      type: 'order',
      icon: '📦',
      title: 'Order Preparing',
      text: 'Your order #FG-28471 from Spice Garden is being prepared by the chef',
      time: '5 min ago',
      unread: true,
      bg: '#FFF3E0',
    },
    {
      id: 2,
      type: 'promo',
      icon: '🎉',
      title: '50% OFF Weekend Special!',
      text: 'Use promo code WEEKEND50 on orders above ₹300',
      time: '1 hour ago',
      unread: true,
      bg: '#FFF0F0',
    },
    {
      id: 3,
      type: 'order',
      icon: '✅',
      title: 'Order Delivered',
      text: 'Your order #FG-28392 from Paradise Biryani has been delivered',
      time: '2 days ago',
      unread: false,
      bg: '#E8F5E9',
    },
    {
      id: 4,
      type: 'offer',
      icon: '🔥',
      title: 'New Restaurant Alert',
      text: 'Green Bowl just launched near you! Get 20% off your first order',
      time: '3 days ago',
      unread: false,
      bg: '#E3F2FD',
    },
  ]);

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  return (
    <View style={styles.container}>
      <TopBar
        title="Notifications 🔔"
        onBackPress={onBack}
        rightAction={
          <Pressable onPress={handleMarkAllRead}>
            <Text style={styles.readAllText}>Mark Read</Text>
          </Pressable>
        }
      />

      <ScrollView showsVerticalScrollIndicator={false} style={styles.scroll}>
        {notifications.map((item) => (
          <View
            key={item.id}
            style={[styles.card, item.unread && styles.unreadCard]}>
            <View style={[styles.iconBox, { backgroundColor: item.bg }]}>
              <Text style={styles.icon}>{item.icon}</Text>
            </View>

            <View style={styles.contentCol}>
              <View style={styles.headerRow}>
                <Text style={styles.title}>{item.title}</Text>
                {item.unread && <View style={styles.unreadDot} />}
              </View>
              <Text style={styles.text}>{item.text}</Text>
              <Text style={styles.time}>{item.time}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default NotificationsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  readAllText: {
    ...typography.titleSm,
    color: colors.primary,
  },
  scroll: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: radius.md,
    marginBottom: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border,
  },
  unreadCard: {
    borderColor: colors.primaryLight,
    backgroundColor: '#FFFBFB',
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  icon: {
    fontSize: 20,
  },
  contentCol: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    ...typography.titleSm,
    color: colors.textPrimary,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
  },
  text: {
    ...typography.bodySm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  time: {
    ...typography.caption,
    color: colors.textTertiary,
    marginTop: 4,
  },
});
