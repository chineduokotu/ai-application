import { TextStyle } from 'react-native';

import { colors } from './colors';

export const typography: Record<string, TextStyle> = {
  brandTitle: {
    fontSize: 50,
    fontWeight: '700',
    color: colors.brandGreen,
    letterSpacing: 0.2,
  },
  screenTitle: {
    fontSize: 30,
    fontWeight: '600',
    color: colors.textMuted,
  },
  body: {
    fontSize: 16,
    fontWeight: '400',
    color: colors.textPrimary,
  },
  bodyStrong: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  buttonLabel: {
    fontSize: 36,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  link: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.brandGreen,
  },
};
