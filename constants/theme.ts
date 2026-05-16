import { Platform } from 'react-native';

export const Colors = {
  primary: '#22C55E',
  primaryDark: '#16A34A',
  primaryLight: '#86EFAC',
  background: '#FFFFFF',
  surface: '#F4F4F5',
  surfaceAlt: '#E4E4E7',
  text: '#09090B',
  textSecondary: '#71717A',
  textMuted: '#A1A1AA',
  border: '#E4E4E7',
  white: '#FFFFFF',
  black: '#000000',
  error: '#EF4444',
  warning: '#F59E0B',
  success: '#22C55E',
  info: '#3B82F6',
  light: {
    text: '#09090B',
    background: '#FFFFFF',
    tint: '#22C55E',
    icon: '#71717A',
    tabIconDefault: '#A1A1AA',
    tabIconSelected: '#22C55E',
    card: '#F4F4F5',
    border: '#E4E4E7',
  },
  dark: {
    text: '#FAFAFA',
    background: '#09090B',
    tint: '#22C55E',
    icon: '#A1A1AA',
    tabIconDefault: '#71717A',
    tabIconSelected: '#22C55E',
    card: '#18181B',
    border: '#27272A',
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: 'Inter',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'sans-serif',
    serif: 'serif',
    rounded: 'sans-serif',
    mono: 'monospace',
  },
  web: {
    sans: "Inter, system-ui, -apple-system, sans-serif",
    serif: "Georgia, serif",
    rounded: "'Plus Jakarta Sans', sans-serif",
    mono: "monospace",
  },
});

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const Typography = {
  h1: { fontSize: 32, fontWeight: '700' as const, lineHeight: 40 },
  h2: { fontSize: 24, fontWeight: '700' as const, lineHeight: 32 },
  h3: { fontSize: 20, fontWeight: '600' as const, lineHeight: 28 },
  body: { fontSize: 16, fontWeight: '400' as const, lineHeight: 24 },
  bodyBold: { fontSize: 16, fontWeight: '600' as const, lineHeight: 24 },
  caption: { fontSize: 14, fontWeight: '400' as const, lineHeight: 20 },
  small: { fontSize: 12, fontWeight: '400' as const, lineHeight: 16 },
};
