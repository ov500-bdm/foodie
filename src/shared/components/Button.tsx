import React from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { colors, radius, spacing, typography, shadows } from '../theme';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'normal' | 'small';

export interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  accessibilityLabel?: string;
  style?: ViewStyle;
}

export const Button = ({
  title,
  onPress,
  variant = 'primary',
  size = 'normal',
  disabled = false,
  loading = false,
  accessibilityLabel,
  style,
}: ButtonProps) => {
  const getContainerStyle = (): ViewStyle[] => {
    const base: ViewStyle[] = [styles.button];

    if (size === 'small') {
      base.push(styles.smallButton);
    } else {
      base.push(styles.normalButton);
    }

    switch (variant) {
      case 'secondary':
        base.push(styles.secondaryButton);
        break;
      case 'ghost':
        base.push(styles.ghostButton);
        break;
      case 'primary':
      default:
        base.push(styles.primaryButton);
        break;
    }

    if (disabled) {
      base.push(styles.disabledButton);
    }

    if (style) {
      base.push(style);
    }

    return base;
  };

  const getTextStyle = (): TextStyle[] => {
    const base: TextStyle[] = [styles.buttonText];

    if (size === 'small') {
      base.push(styles.smallText);
    } else {
      base.push(styles.normalText);
    }

    switch (variant) {
      case 'secondary':
        base.push(styles.secondaryText);
        break;
      case 'ghost':
        base.push(styles.ghostText);
        break;
      case 'primary':
      default:
        base.push(styles.primaryText);
        break;
    }

    if (disabled) {
      base.push(styles.disabledText);
    }

    return base;
  };

  return (
    <Pressable
      style={({ pressed }) => [
        ...getContainerStyle(),
        pressed && !disabled && styles.pressed,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      accessibilityState={{ disabled: disabled || loading }}>
      {loading ? (
        <ActivityIndicator
          color={variant === 'primary' ? colors.surface : colors.primary}
          size="small"
        />
      ) : (
        <Text style={getTextStyle()}>{title}</Text>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
  },
  normalButton: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    minHeight: 48,
  },
  smallButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    minHeight: 36,
  },
  primaryButton: {
    backgroundColor: colors.primary,
    ...shadows.primary,
  },
  secondaryButton: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  ghostButton: {
    backgroundColor: 'transparent',
  },
  disabledButton: {
    backgroundColor: colors.border,
    borderColor: colors.border,
  },
  pressed: {
    opacity: 0.85,
  },
  buttonText: {
    fontWeight: '600',
  },
  normalText: {
    ...typography.titleMd,
  },
  smallText: {
    ...typography.titleSm,
  },
  primaryText: {
    color: colors.surface,
  },
  secondaryText: {
    color: colors.primary,
  },
  ghostText: {
    color: colors.primary,
  },
  disabledText: {
    color: colors.textTertiary,
  },
});
