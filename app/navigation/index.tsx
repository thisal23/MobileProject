import React, { useMemo } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { NavigationContainer, DarkTheme as NavigationDarkTheme, DefaultTheme } from '@react-navigation/native';
import { useThemeMode } from '../theme/ThemeContext';
import { AppTabs } from './AppTabs';
import { AuthStack } from './AuthStack';
import { useAppSelector } from '../redux/hooks';

export const RootNavigator = () => {
  const { isDark, theme } = useThemeMode();
  const { user, status } = useAppSelector(state => state.auth);

  const navigationTheme = useMemo(
    () => ({
      ...(isDark ? NavigationDarkTheme : DefaultTheme),
      colors: {
        ...(isDark ? NavigationDarkTheme.colors : DefaultTheme.colors),
        background: theme.background,
        card: theme.card,
        text: theme.text,
        border: theme.border,
        primary: theme.primary,
      },
    }),
    [isDark, theme],
  );

  return (
    <NavigationContainer theme={navigationTheme}>
      {status === 'loading' ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: theme.background }}>
          <ActivityIndicator size="large" color={theme.primary} />
        </View>
      ) : user ? (
        <AppTabs />
      ) : (
        <AuthStack />
      )}
    </NavigationContainer>
  );
};


