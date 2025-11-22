import { COLORS } from '../constants/colors';

export const lightTheme = {
  background: COLORS.backgroundLight,
  card: COLORS.cardLight,
  text: COLORS.textLight,
  muted: COLORS.muted,
  primary: COLORS.primary,
  border: '#e2e8f0',
};

export const darkTheme = {
  background: COLORS.backgroundDark,
  card: COLORS.cardDark,
  text: COLORS.textDark,
  muted: '#94a3b8',
  primary: COLORS.primary,
  border: '#1f2937',
};

export type ThemeShape = typeof lightTheme;




