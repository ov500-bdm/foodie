import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { SplashScreen } from '@features/splash/screens/SplashScreen';
import { LoginScreen, OTPScreen, useAuth } from '@features/auth';
import { MainTabNavigator } from './MainTabNavigator';
import { colors } from '@shared/theme';

export type RootRoute = 'Splash' | 'Login' | 'OTP' | 'MainTabs';

export const RootNavigator = () => {
  const { isLoggedIn } = useAuth();
  const [currentRoute, setCurrentRoute] = useState<RootRoute>('Splash');

  const renderRoute = () => {
    if (isLoggedIn) {
      return <MainTabNavigator />;
    }

    switch (currentRoute) {
      case 'Splash':
        return (
          <SplashScreen
            onGetStarted={() => setCurrentRoute('Login')}
            onSkip={() => setCurrentRoute('MainTabs')}
          />
        );
      case 'Login':
        return (
          <LoginScreen
            onNavigateToOtp={() => setCurrentRoute('OTP')}
            onSkipGuest={() => setCurrentRoute('MainTabs')}
          />
        );
      case 'OTP':
        return (
          <OTPScreen
            onBack={() => setCurrentRoute('Login')}
            onSuccess={() => setCurrentRoute('MainTabs')}
          />
        );
      case 'MainTabs':
      default:
        return <MainTabNavigator />;
    }
  };

  return <View style={styles.container}>{renderRoute()}</View>;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
});

export default RootNavigator;
