import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { BottomNav } from '@shared/components';
import { HomeScreen } from '@features/home/screens/HomeScreen';
import { SearchScreen } from '@features/search/screens/SearchScreen';
import { CartScreen, useCart } from '@features/cart';
import { OrdersScreen } from '@features/orders/screens/OrdersScreen';
import { ProfileScreen } from '@features/profile/screens/ProfileScreen';
import { colors } from '@shared/theme';

export const MainTabNavigator = () => {
  const [activeTab, setActiveTab] = useState<string>('Home');
  const { totalItemCount } = useCart();

  const renderTabContent = () => {
    switch (activeTab) {
      case 'Search':
        return <SearchScreen />;
      case 'Cart':
        return <CartScreen />;
      case 'Orders':
        return <OrdersScreen />;
      case 'Profile':
        return <ProfileScreen />;
      case 'Home':
      default:
        return <HomeScreen />;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>{renderTabContent()}</View>
      <BottomNav
        currentTab={activeTab}
        onTabSelect={(tabKey) => setActiveTab(tabKey)}
        cartBadgeCount={totalItemCount}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    flex: 1,
  },
});

export default MainTabNavigator;
