import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '../screens/Home/HomeScreen';
import { MatchDetailsScreen } from '../screens/Home/MatchDetailsScreen';
import { HomeStackParamList } from './types';
import { useThemeMode } from '../theme/ThemeContext';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export const HomeStack = () => {
  const { theme } = useThemeMode();
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: theme.background },
        headerTintColor: theme.text,
      }}>
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Sportify' }} />
      <Stack.Screen name="MatchDetails" component={MatchDetailsScreen} options={{ title: 'Match details' }} />
    </Stack.Navigator>
  );
};


