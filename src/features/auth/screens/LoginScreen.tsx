import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
} from 'react-native';
import { colors, radius, spacing, typography } from '@shared/theme';
import { Button } from '@shared/components';
import { useAuth } from '../context/AuthContext';

export interface LoginScreenProps {
  onNavigateToOtp: () => void;
  onSkipGuest: () => void;
}

export const LoginScreen = ({
  onNavigateToOtp,
  onSkipGuest,
}: LoginScreenProps) => {
  const { sendOtp, continueAsGuest, isLoading } = useAuth();
  const [phone, setPhone] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');

  const handleContinue = async () => {
    setErrorMsg('');
    const cleanPhone = phone.replace(/\D/g, '');

    if (cleanPhone.length !== 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number');
      return;
    }

    const success = await sendOtp(cleanPhone);
    if (success) {
      onNavigateToOtp();
    } else {
      setErrorMsg('Failed to send OTP. Please try again.');
    }
  };

  const handleSkip = () => {
    continueAsGuest();
    onSkipGuest();
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerSection}>
        <Text style={styles.title}>Welcome to FoodieGo</Text>
        <Text style={styles.subtitle}>
          Enter your phone number to proceed
        </Text>
      </View>

      <View style={styles.formSection}>
        <Text style={styles.inputLabel}>Mobile Number</Text>
        <View style={styles.inputContainer}>
          <View style={styles.prefixBox}>
            <Text style={styles.prefixText}>🇮🇳 +91</Text>
          </View>
          <TextInput
            style={styles.textInput}
            placeholder="98765 43210"
            placeholderTextColor={colors.textTertiary}
            keyboardType="phone-pad"
            maxLength={10}
            value={phone}
            onChangeText={(text) => {
              setPhone(text);
              if (errorMsg) setErrorMsg('');
            }}
            accessibilityLabel="Mobile number input"
          />
        </View>

        {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}

        <Button
          title="Continue"
          onPress={handleContinue}
          loading={isLoading}
          style={styles.continueBtn}
        />
      </View>

      <View style={styles.dividerRow}>
        <View style={styles.dividerLine} />
        <Text style={styles.dividerText}>OR</Text>
        <View style={styles.dividerLine} />
      </View>

      <View style={styles.socialSection}>
        <Pressable
          style={({ pressed }) => [
            styles.googleBtn,
            pressed && styles.pressed,
          ]}
          onPress={() => {}}
          accessibilityRole="button"
          accessibilityLabel="Continue with Google">
          <Text style={styles.googleIcon}>🌐</Text>
          <Text style={styles.googleText}>Continue with Google</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.skipBtn,
            pressed && styles.pressed,
          ]}
          onPress={handleSkip}
          accessibilityRole="button"
          accessibilityLabel="Skip and continue as guest">
          <Text style={styles.skipText}>Skip for now</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing['4xl'],
    justifyContent: 'space-between',
    paddingBottom: spacing['3xl'],
  },
  headerSection: {
    marginBottom: spacing.xl,
  },
  title: {
    ...typography.heading1,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.bodyLg,
    color: colors.textSecondary,
  },
  formSection: {
    marginVertical: spacing.lg,
  },
  inputLabel: {
    ...typography.titleSm,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  prefixBox: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    backgroundColor: colors.bg,
    borderRightWidth: 1,
    borderRightColor: colors.border,
  },
  prefixText: {
    ...typography.titleMd,
    color: colors.textPrimary,
  },
  textInput: {
    flex: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    ...typography.titleMd,
    color: colors.textPrimary,
  },
  errorText: {
    ...typography.bodySm,
    color: colors.error,
    marginTop: spacing.xs,
  },
  continueBtn: {
    marginTop: spacing.xl,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.lg,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  dividerText: {
    ...typography.bodySm,
    color: colors.textTertiary,
    paddingHorizontal: spacing.md,
  },
  socialSection: {
    alignItems: 'center',
  },
  googleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: 48,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
  },
  googleIcon: {
    fontSize: 18,
    marginRight: spacing.sm,
  },
  googleText: {
    ...typography.titleMd,
    color: colors.textPrimary,
  },
  skipBtn: {
    paddingVertical: spacing.sm,
  },
  skipText: {
    ...typography.bodyMd,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  pressed: {
    opacity: 0.7,
  },
});
