import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { useNavigation } from '@react-navigation/native';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { fetchMatches, selectMatch } from '../../features/sports/redux/sportsSlice';
import { selectFavoritesList, toggleFavorite } from '../../features/favorites/redux/favoritesSlice';
import { MatchCard } from '../../components/MatchCard';
import { SearchBar } from '../../components/SearchBar';
import { FilterChips, FilterType } from '../../components/FilterChips';
import { useThemeMode } from '../../theme/ThemeContext';
import { SPACING } from '../../constants/colors';
import { HomeStackParamList } from '../../navigation/types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type HomeNav = NativeStackNavigationProp<HomeStackParamList, 'Home'>;

export const HomeScreen = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<HomeNav>();
  const { matches, status, error } = useAppSelector(state => state.sports);
  const favorites = useAppSelector(state => selectFavoritesList(state));
  const { theme } = useThemeMode();
  const user = useAppSelector(state => state.auth.user);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');

  const isLoading = status === 'loading';

  const filteredMatches = useMemo(() => {
    let filtered = matches;

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        match =>
          match.title.toLowerCase().includes(query) ||
          match.homeTeam.toLowerCase().includes(query) ||
          match.awayTeam.toLowerCase().includes(query) ||
          match.league.toLowerCase().includes(query),
      );
    }

    if (filter !== 'all') {
      const now = new Date();
      filtered = filtered.filter(match => {
        const matchDate = new Date(match.date);
        const statusLower = match.status.toLowerCase();

        if (filter === 'live') {
          return statusLower.includes('live') || statusLower.includes('half time') || statusLower.includes('1st half');
        }
        if (filter === 'upcoming') {
          return matchDate > now && (statusLower.includes('scheduled') || statusLower.includes('not started'));
        }
        if (filter === 'finished') {
          return statusLower.includes('finished') || statusLower.includes('ft') || matchDate < now;
        }
        return true;
      });
    }

    return filtered;
  }, [matches, searchQuery, filter]);

  useEffect(() => {
    dispatch(fetchMatches());
  }, [dispatch]);

  const onRefresh = useCallback(() => {
    dispatch(fetchMatches());
  }, [dispatch]);

  const handlePress = (matchId: string) => {
    dispatch(selectMatch(matchId));
    navigation.navigate('MatchDetails', { matchId });
  };

  const renderEmpty = () => (
    <View style={styles.emptyState}>
      <Feather name="wind" size={48} color={theme.muted} />
      <Text style={[styles.emptyTitle, { color: theme.text }]}>No matches yet</Text>
      <Text style={{ color: theme.muted }}>Try pulling to refresh.</Text>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Text style={[styles.greeting, { color: theme.muted }]}>
          {user ? `Welcome back, ${user.name}` : 'Welcome to Sportify'}
        </Text>
        <Text style={[styles.heading, { color: theme.text }]}>Live & upcoming matches</Text>
        <Text style={{ color: theme.muted }}>Powered by TheSportsDB</Text>
        {error ? <Text style={{ color: '#ef4444' }}>{error}</Text> : null}
      </View>
      <View style={styles.filters}>
        <SearchBar value={searchQuery} onChangeText={setSearchQuery} placeholder="Search matches, teams..." />
        <View style={styles.filterChips}>
          <FilterChips selected={filter} onSelect={setFilter} />
        </View>
      </View>
      {isLoading && matches.length === 0 ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color={theme.primary} />
        </View>
      ) : (
        <FlatList
          data={filteredMatches}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <MatchCard
              match={item}
              onPress={() => handlePress(item.id)}
              onToggleFavorite={() => dispatch(toggleFavorite(item))}
              isFavorite={favorites.some(fav => fav.id === item.id)}
            />
          )}
          refreshControl={<RefreshControl refreshing={isLoading} onRefresh={onRefresh} tintColor={theme.primary} />}
          ListEmptyComponent={renderEmpty}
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
  header: {
    marginBottom: SPACING.md,
  },
  filters: {
    marginBottom: SPACING.md,
    gap: SPACING.sm,
  },
  filterChips: {
    marginTop: SPACING.xs,
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: SPACING.xs,
  },
  greeting: {
    fontSize: 14,
    marginBottom: SPACING.xs,
  },
  list: {
    paddingBottom: 80,
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyState: {
    alignItems: 'center',
    gap: SPACING.sm,
    marginTop: SPACING.xl,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default HomeScreen;


