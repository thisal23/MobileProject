import React, { useEffect } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { RouteProp, useRoute } from '@react-navigation/native';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { fetchPlayers } from '../../features/sports/redux/sportsSlice';
import { toggleFavorite } from '../../features/favorites/redux/favoritesSlice';
import { PlayerRow } from '../../components/PlayerRow';
import { useThemeMode } from '../../theme/ThemeContext';
import { SPACING } from '../../constants/colors';
import { HomeStackParamList } from '../../navigation/types';

type DetailsRoute = RouteProp<HomeStackParamList, 'MatchDetails'>;

export const MatchDetailsScreen = () => {
  const route = useRoute<DetailsRoute>();
  const dispatch = useAppDispatch();
  const { theme } = useThemeMode();

  const matchFromList = useAppSelector(state => state.sports.matches.find(item => item.id === route.params.matchId));
  const favorites = useAppSelector(state => state.favorites.items);
  const favoriteMatch = favorites[route.params.matchId];
  const match = matchFromList ?? favoriteMatch;
  const homePlayers = useAppSelector(
    state => state.sports.players[match?.homeTeamId ?? ''] ?? [],
  );
  const awayPlayers = useAppSelector(
    state => state.sports.players[match?.awayTeamId ?? ''] ?? [],
  );

  useEffect(() => {
    if (match?.homeTeamId) {
      dispatch(fetchPlayers(match.homeTeamId));
    }
    if (match?.awayTeamId) {
      dispatch(fetchPlayers(match.awayTeamId));
    }
  }, [dispatch, match?.homeTeamId, match?.awayTeamId]);

  if (!match) {
    return (
      <View style={[styles.center, { backgroundColor: theme.background }]}>
        <Text style={{ color: theme.text }}>Match not found.</Text>
      </View>
    );
  }

  const isFavorite = Boolean(favorites[match.id]);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.background }} contentContainerStyle={styles.content}>
      <View style={[styles.banner, { backgroundColor: theme.card, borderColor: theme.border }]}>
        {match.thumbnail ? (
          <Image source={{ uri: match.thumbnail }} style={styles.bannerImage} />
        ) : (
          <View style={[styles.bannerImage, styles.bannerPlaceholder]}>
            <Feather name="image" size={32} color={theme.muted} />
          </View>
        )}
        <View style={styles.bannerInfo}>
          <Text style={[styles.title, { color: theme.text }]}>{match.title}</Text>
          <Text style={{ color: theme.muted }}>{match.league}</Text>
          <Text style={{ color: theme.text, fontWeight: '600' }}>
            {match.homeScore ?? '-'} : {match.awayScore ?? '-'}
          </Text>
          <Text style={{ color: theme.muted }}>{`${match.date} • ${match.time} @ ${match.venue}`}</Text>
        </View>
        <Pressable style={styles.favorite} onPress={() => dispatch(toggleFavorite(match))}>
          <Feather name="star" size={24} color={isFavorite ? '#facc15' : theme.muted} />
        </Pressable>
      </View>

      <View style={[styles.section, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Match status</Text>
        <Text style={{ color: theme.text, fontWeight: '600' }}>{match.status}</Text>
        {match.description ? <Text style={{ color: theme.muted, marginTop: SPACING.sm }}>{match.description}</Text> : null}
      </View>

      <View style={[styles.section, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>{match.homeTeam} lineup</Text>
        {homePlayers.length === 0 ? (
          <Text style={{ color: theme.muted }}>No data available.</Text>
        ) : (
          homePlayers.map(player => <PlayerRow key={player.id} player={player} />)
        )}
      </View>

      <View style={[styles.section, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>{match.awayTeam} lineup</Text>
        {awayPlayers.length === 0 ? (
          <Text style={{ color: theme.muted }}>No data available.</Text>
        ) : (
          awayPlayers.map(player => <PlayerRow key={player.id} player={player} />)
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  content: {
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  banner: {
    borderWidth: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  bannerImage: {
    width: '100%',
    height: 200,
  },
  bannerPlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0f172a22',
  },
  bannerInfo: {
    padding: SPACING.md,
    gap: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
  },
  section: {
    borderWidth: 1,
    borderRadius: 16,
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  favorite: {
    position: 'absolute',
    top: SPACING.md,
    right: SPACING.md,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default MatchDetailsScreen;


