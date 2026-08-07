import React from 'react';
import { StatusBar, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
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
          <SafeAreaView style={styles.container}>
            <RootNavigator />
          </SafeAreaView>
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
