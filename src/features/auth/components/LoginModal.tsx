import React from 'react';
import { View, Text, Modal, StyleSheet, Pressable } from 'react-native';
import { colors, radius, shadows, spacing, typography } from '@shared/theme';
import { Button } from '@shared/components';

export interface LoginModalProps {
  visible: boolean;
  onLoginPress: () => void;
  onClose: () => void;
}

export const LoginModal = ({
  visible,
  onLoginPress,
  onClose,
}: LoginModalProps) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}>
      <View style={styles.overlay}>
        <Pressable style={styles.backdrop} onPress={onClose} />
        <View style={styles.sheetContainer}>
          <View style={styles.iconBadge}>
            <Text style={styles.iconText}>🔐</Text>
          </View>
          <Text style={styles.title}>Login Required</Text>
          <Text style={styles.message}>
            Please log in or sign up to place orders, save addresses, and view order history.
          </Text>

          <Button
            title="Login / Sign Up"
            onPress={onLoginPress}
            variant="primary"
            style={styles.loginBtn}
          />
          <Button
            title="Cancel"
            onPress={onClose}
            variant="ghost"
            style={styles.cancelBtn}
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  backdrop: {
    flex: 1,
  },
  sheetContainer: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    paddingBottom: spacing['3xl'],
    alignItems: 'center',
    ...shadows.lg,
  },
  iconBadge: {
    width: 64,
    height: 64,
    borderRadius: radius.full,
    backgroundColor: '#FFF5F3',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  iconText: {
    fontSize: 28,
  },
  title: {
    ...typography.heading3,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  message: {
    ...typography.bodyMd,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  loginBtn: {
    width: '100%',
    marginBottom: spacing.xs,
  },
  cancelBtn: {
    width: '100%',
  },
});
