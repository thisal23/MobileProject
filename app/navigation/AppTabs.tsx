import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Feather from 'react-native-vector-icons/Feather';
import { FavoritesScreen } from '../screens/Favorites/FavoritesScreen';
import { ProfileScreen } from '../screens/Profile/ProfileScreen';
import { TeamsScreen } from '../screens/Teams/TeamsScreen';
import { StandingsScreen } from '../screens/Standings/StandingsScreen';
import { StatisticsScreen } from '../screens/Statistics/StatisticsScreen';
import { HomeStack } from './HomeStack';
import { AppTabsParamList } from './types';
import { useThemeMode } from '../theme/ThemeContext';

const Tab = createBottomTabNavigator<AppTabsParamList>();

export const AppTabs = () => {
  const { theme } = useThemeMode();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.muted,
        tabBarStyle: { backgroundColor: theme.card },
        tabBarIcon: ({ color, size }) => {
          const iconMap: Record<keyof AppTabsParamList, string> = {
            Dashboard: 'home',
            Teams: 'users',
            Standings: 'award',
            Statistics: 'bar-chart-2',
            Favorites: 'star',
            Profile: 'user',
          };
          return <Feather name={iconMap[route.name as keyof AppTabsParamList]} size={size} color={color} />;
        },
      })}>
      <Tab.Screen name="Dashboard" component={HomeStack} options={{ title: 'Home' }} />
      <Tab.Screen name="Teams" component={TeamsScreen} />
      <Tab.Screen name="Standings" component={StandingsScreen} />
      <Tab.Screen name="Statistics" component={StatisticsScreen} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};


