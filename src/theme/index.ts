import { colors } from './colors';
import { spacing } from './spacing';
import { typography } from './typography';

export const borderRadius = {
  card: 14,
  pill: 12,
  circle: 999,
};

export const theme = {
  colors,
  spacing,
  typography,
  borderRadius,
};

export type AppTheme = typeof theme;

export { colors, spacing, typography };
