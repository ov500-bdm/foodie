import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
} from 'react-native';
import { colors, radius, spacing, typography } from '@shared/theme';
import { Button, TopBar } from '@shared/components';
import { useAuth } from '../context/AuthContext';

export interface OTPScreenProps {
  onBack: () => void;
  onSuccess: () => void;
}

export const OTPScreen = ({ onBack, onSuccess }: OTPScreenProps) => {
  const { pendingPhone, verifyOtp, sendOtp, isLoading } = useAuth();
  const [otp, setOtp] = useState<string[]>(['', '', '', '']);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [timer, setTimer] = useState<number>(30);

  const inputRefs = [
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleChangeText = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);
    setErrorMsg('');

    if (text && index < 3) {
      inputRefs[index + 1].current?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs[index - 1].current?.focus();
    }
  };

  const handleVerify = async () => {
    const code = otp.join('');
    if (code.length !== 4) {
      setErrorMsg('Please enter all 4 digits');
      return;
    }

    try {
      const success = await verifyOtp(code);
      if (success) {
        onSuccess();
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Verification failed');
    }
  };

  const handleResend = async () => {
    if (timer > 0) return;
    setTimer(30);
    setOtp(['', '', '', '']);
    inputRefs[0].current?.focus();
    await sendOtp(pendingPhone);
  };

  return (
    <View style={styles.container}>
      <TopBar title="Verify Phone" onBackPress={onBack} />

      <View style={styles.content}>
        <View style={styles.headerSection}>
          <Text style={styles.title}>Enter OTP Code</Text>
          <Text style={styles.subtitle}>
            Sent to +91 {pendingPhone || '9876543210'}
          </Text>
          <Text style={styles.testHint}>(Use test code: 1234)</Text>
        </View>

        <View style={styles.otpRow}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={inputRefs[index]}
              style={[
                styles.otpBox,
                digit ? styles.otpBoxFilled : null,
                errorMsg ? styles.otpBoxError : null,
              ]}
              keyboardType="number-pad"
              maxLength={1}
              value={digit}
              onChangeText={(text) => handleChangeText(text, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              accessibilityLabel={`OTP digit ${index + 1}`}
            />
          ))}
        </View>

        {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}

        <View style={styles.timerRow}>
          <Text style={styles.timerText}>
            {timer > 0
              ? `Resend code in 00:${timer < 10 ? `0${timer}` : timer}`
              : "Didn't receive code?"}
          </Text>
          {timer === 0 && (
            <Pressable onPress={handleResend} style={styles.resendBtn}>
              <Text style={styles.resendText}>Resend OTP</Text>
            </Pressable>
          )}
        </View>

        <Button
          title="Verify & Continue"
          onPress={handleVerify}
          loading={isLoading}
          style={styles.verifyBtn}
        />
      </View>
    </View>
  );
};

export default OTPScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
  },
  headerSection: {
    marginBottom: spacing.xl,
  },
  title: {
    ...typography.heading2,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.bodyLg,
    color: colors.textSecondary,
  },
  testHint: {
    ...typography.bodySm,
    color: colors.primary,
    marginTop: spacing.xs,
    fontWeight: '600',
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: spacing.lg,
  },
  otpBox: {
    width: 64,
    height: 64,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    textAlign: 'center',
    fontSize: 24,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  otpBoxFilled: {
    borderColor: colors.primary,
    backgroundColor: '#FFF5F3',
  },
  otpBoxError: {
    borderColor: colors.error,
  },
  errorText: {
    ...typography.bodySm,
    color: colors.error,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  timerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  timerText: {
    ...typography.bodyMd,
    color: colors.textSecondary,
  },
  resendBtn: {
    marginLeft: spacing.xs,
  },
  resendText: {
    ...typography.titleSm,
    color: colors.primary,
  },
  verifyBtn: {
    marginTop: spacing.md,
  },
});
