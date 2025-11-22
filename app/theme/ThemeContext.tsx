import React, { createContext, useContext, useMemo, useState, ReactNode } from 'react';
import { Appearance } from 'react-native';
import { darkTheme, lightTheme, ThemeShape } from './index';

type ThemeMode = 'light' | 'dark';

interface ThemeContextValue {
  mode: ThemeMode;
  isDark: boolean;
  theme: ThemeShape;
  toggleMode: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const systemPrefersDark = Appearance.getColorScheme() === 'dark';
  const [mode, setMode] = useState<ThemeMode>(systemPrefersDark ? 'dark' : 'light');

  const toggleMode = () => {
    setMode(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const value = useMemo<ThemeContextValue>(
    () => ({
      mode,
      isDark: mode === 'dark',
      theme: mode === 'dark' ? darkTheme : lightTheme,
      toggleMode,
    }),
    [mode],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useThemeMode = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useThemeMode must be used within ThemeProvider');
  }
  return ctx;
};

