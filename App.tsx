import React from 'react';
import { View, StatusBar, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/features/auth';
import { CartProvider } from './src/features/cart';
import { RootNavigator } from './src/app/navigation/RootNavigator';
import { colors } from './src/shared/theme';

export function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <CartProvider>
          <StatusBar barStyle="dark-content" backgroundColor={colors.bg} />
          <View style={styles.container}>
            <RootNavigator />
          </View>
        </CartProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
});

export default App;
