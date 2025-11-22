import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { fetchTeams, searchTeams } from '../../features/sports/redux/sportsSlice';
import { SearchBar } from '../../components/SearchBar';
import { useThemeMode } from '../../theme/ThemeContext';
import { SPACING } from '../../constants/colors';
import { Team } from '../../types/team';

export const TeamsScreen = () => {
  const dispatch = useAppDispatch();
  const { teams, teamsStatus } = useAppSelector(state => state.sports);
  const { theme } = useThemeMode();
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (searchQuery.trim()) {
      dispatch(searchTeams(searchQuery));
    } else {
      dispatch(fetchTeams());
    }
  }, [dispatch, searchQuery]);

  const isLoading = teamsStatus === 'loading';

  const renderTeam = ({ item }: { item: Team }) => (
    <Pressable style={[styles.teamCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
      {item.badge ? (
        <Image source={{ uri: item.badge }} style={styles.badge} resizeMode="contain" />
      ) : (
        <View style={[styles.badge, styles.badgePlaceholder]}>
          <Feather name="shield" size={24} color={theme.muted} />
        </View>
      )}
      <View style={styles.teamInfo}>
        <Text style={[styles.teamName, { color: theme.text }]}>{item.name}</Text>
        <Text style={{ color: theme.muted }}>{item.league}</Text>
        {item.country && <Text style={[styles.countryText, { color: theme.muted }]}>{item.country}</Text>}
        {item.stadium && (
          <View style={styles.stadium}>
            <Feather name="map-pin" size={14} color={theme.muted} />
            <Text style={[styles.stadiumText, { color: theme.muted }]}>{item.stadium}</Text>
          </View>
        )}
      </View>
    </Pressable>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>Teams</Text>
        <SearchBar value={searchQuery} onChangeText={setSearchQuery} placeholder="Search teams..." />
      </View>
      {isLoading && teams.length === 0 ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color={theme.primary} />
        </View>
      ) : (
        <FlatList
          data={teams}
          keyExtractor={item => item.id}
          renderItem={renderTeam}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Feather name="users" size={48} color={theme.muted} />
              <Text style={[styles.emptyText, { color: theme.text }]}>No teams found</Text>
            </View>
          }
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
    gap: SPACING.sm,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
  },
  list: {
    paddingBottom: 80,
  },
  teamCard: {
    flexDirection: 'row',
    borderWidth: 1,
    borderRadius: 16,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    gap: SPACING.md,
    alignItems: 'center',
  },
  badge: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  badgePlaceholder: {
    borderWidth: 1,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0f172a11',
  },
  teamInfo: {
    flex: 1,
    gap: 4,
  },
  teamName: {
    fontSize: 16,
    fontWeight: '600',
  },
  countryText: {
    fontSize: 12,
  },
  stadium: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  stadiumText: {
    fontSize: 12,
    marginLeft: 4,
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  empty: {
    alignItems: 'center',
    gap: SPACING.sm,
    marginTop: SPACING.xl,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default TeamsScreen;

