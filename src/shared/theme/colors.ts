export const colors = {
  primary: '#FF5A3C',
  primaryLight: '#FF7A62',
  primaryDark: '#E04A2E',
  secondary: '#FF8A65',
  accent: '#FFC107',
  bg: '#F8F9FB',
  surface: '#FFFFFF',
  success: '#16A34A',
  error: '#DC2626',
  warning: '#F59E0B',
  info: '#3B82F6',
  textPrimary: '#1A1A1A',
  textSecondary: '#6B7280',
  textTertiary: '#9CA3AF',
  border: '#E5E7EB',
  divider: '#F0F0F0',
} as const;

export type Colors = typeof colors;
