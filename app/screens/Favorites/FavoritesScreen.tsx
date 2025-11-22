import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { selectFavoritesList, toggleFavorite } from '../../features/favorites/redux/favoritesSlice';
import { useThemeMode } from '../../theme/ThemeContext';
import { SPACING } from '../../constants/colors';
import { MatchCard } from '../../components/MatchCard';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import { AppTabsParamList } from '../../navigation/types';
import { selectMatch } from '../../features/sports/redux/sportsSlice';

export const FavoritesScreen = () => {
  const favorites = useAppSelector(state => selectFavoritesList(state));
  const dispatch = useAppDispatch();
  const { theme } = useThemeMode();
  const tabsNavigation = useNavigation<BottomTabNavigationProp<AppTabsParamList, 'Favorites'>>();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.text }]}>My favourites</Text>
      {favorites.length === 0 ? (
        <View style={styles.empty}>
          <Text style={{ color: theme.muted }}>No favourites yet.</Text>
        </View>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <MatchCard
              match={item}
              isFavorite
              onToggleFavorite={() => dispatch(toggleFavorite(item))}
              onPress={() => {
                dispatch(selectMatch(item.id));
                tabsNavigation.navigate('Dashboard', {
                  screen: 'MatchDetails',
                  params: { matchId: item.id },
                });
              }}
            />
          )}
          contentContainerStyle={{ paddingBottom: 80 }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: SPACING.lg,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: SPACING.md,
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default FavoritesScreen;


