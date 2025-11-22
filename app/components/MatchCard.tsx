import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { Match } from '../types/match';
import { useThemeMode } from '../theme/ThemeContext';
import { SPACING } from '../constants/colors';

interface Props {
  match: Match;
  isFavorite: boolean;
  onPress: () => void;
  onToggleFavorite: () => void;
}

export const MatchCard = ({ match, onPress, onToggleFavorite, isFavorite }: Props) => {
  const { theme } = useThemeMode();
  return (
    <Pressable style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]} onPress={onPress}>
      <View style={styles.header}>
        <Text style={[styles.league, { color: theme.muted }]}>{match.league}</Text>
        <Pressable onPress={onToggleFavorite}>
          <Feather name="star" size={20} color={isFavorite ? '#facc15' : theme.muted} />
        </Pressable>
      </View>
      <View style={styles.content}>
        {match.thumbnail ? (
          <Image source={{ uri: match.thumbnail }} style={styles.thumbnail} resizeMode="cover" />
        ) : (
          <View style={[styles.thumbnail, styles.thumbnailPlaceholder]}>
            <Feather name="image" size={20} color={theme.muted} />
          </View>
        )}
        <View style={styles.details}>
          <Text style={[styles.title, { color: theme.text }]} numberOfLines={1}>
            {match.title}
          </Text>
          <Text style={{ color: theme.muted }}>{`${match.homeTeam} vs ${match.awayTeam}`}</Text>
          <Text style={{ color: theme.muted }}>{`${match.date} • ${match.time}`}</Text>
          <Text style={{ color: theme.text, fontWeight: '600' }}>{match.status}</Text>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 16,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    gap: SPACING.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  league: {
    fontSize: 12,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  content: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  thumbnail: {
    width: 80,
    height: 80,
    borderRadius: 12,
  },
  thumbnailPlaceholder: {
    borderWidth: 1,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
  },
  details: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
});


