import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../theme';

export interface VegIndicatorProps {
  isVeg: boolean;
  size?: number;
}

export const VegIndicator = ({ isVeg, size = 16 }: VegIndicatorProps) => {
  const color = isVeg ? colors.success : colors.error;
  const dotSize = Math.max(size * 0.4, 6);

  return (
    <View
      style={[
        styles.box,
        {
          width: size,
          height: size,
          borderColor: color,
        },
      ]}>
      <View
        style={[
          styles.dot,
          {
            width: dotSize,
            height: dotSize,
            borderRadius: dotSize / 2,
            backgroundColor: color,
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  box: {
    borderWidth: 1.5,
    borderRadius: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {},
});
