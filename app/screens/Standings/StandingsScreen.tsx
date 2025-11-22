import React, { useEffect } from 'react';
import { ActivityIndicator, FlatList, Image, StyleSheet, Text, View } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { fetchStandings } from '../../features/sports/redux/sportsSlice';
import { useThemeMode } from '../../theme/ThemeContext';
import { SPACING } from '../../constants/colors';
import { Standing } from '../../types/standing';

export const StandingsScreen = () => {
  const dispatch = useAppDispatch();
  const { standings, standingsStatus } = useAppSelector(state => state.sports);
  const { theme } = useThemeMode();

  useEffect(() => {
    dispatch(fetchStandings());
  }, [dispatch]);

  const isLoading = standingsStatus === 'loading';

  const renderHeader = () => (
    <View style={[styles.headerRow, { backgroundColor: theme.card, borderColor: theme.border }]}>
      <Text style={[styles.headerText, { color: theme.muted }]}>Pos</Text>
      <Text style={[styles.headerText, { color: theme.muted, flex: 2 }]}>Team</Text>
      <Text style={[styles.headerText, { color: theme.muted }]}>P</Text>
      <Text style={[styles.headerText, { color: theme.muted }]}>W</Text>
      <Text style={[styles.headerText, { color: theme.muted }]}>D</Text>
      <Text style={[styles.headerText, { color: theme.muted }]}>L</Text>
      <Text style={[styles.headerText, { color: theme.muted }]}>GD</Text>
      <Text style={[styles.headerText, { color: theme.muted, fontWeight: '700' }]}>Pts</Text>
    </View>
  );

  const renderStanding = ({ item, index }: { item: Standing; index: number }) => {
    const isTopThree = item.position <= 3;
    return (
      <View
        style={[
          styles.row,
          {
            backgroundColor: isTopThree ? `${theme.primary}15` : theme.card,
            borderColor: theme.border,
          },
        ]}>
        <Text style={[styles.cell, { color: theme.text, fontWeight: isTopThree ? '700' : '400' }]}>
          {item.position}
        </Text>
        <View style={[styles.teamCell, { flex: 2 }]}>
          {item.badge ? (
            <Image source={{ uri: item.badge }} style={styles.badge} resizeMode="contain" />
          ) : (
            <View style={[styles.badge, styles.badgePlaceholder]}>
              <Feather name="shield" size={12} color={theme.muted} />
            </View>
          )}
          <Text
            style={[styles.teamName, { color: theme.text, fontWeight: isTopThree ? '700' : '400' }]}
            numberOfLines={1}>
            {item.teamName}
          </Text>
        </View>
        <Text style={[styles.cell, { color: theme.text }]}>{item.played}</Text>
        <Text style={[styles.cell, { color: theme.text }]}>{item.wins}</Text>
        <Text style={[styles.cell, { color: theme.text }]}>{item.draws}</Text>
        <Text style={[styles.cell, { color: theme.text }]}>{item.losses}</Text>
        <Text style={[styles.cell, { color: item.goalDifference >= 0 ? '#10b981' : '#ef4444' }]}>
          {item.goalDifference > 0 ? '+' : ''}
          {item.goalDifference}
        </Text>
        <Text style={[styles.cell, { color: theme.text, fontWeight: '700' }]}>{item.points}</Text>
      </View>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>League Standings</Text>
        <Text style={{ color: theme.muted }}>Premier League 2023-2024</Text>
      </View>
      {isLoading && standings.length === 0 ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color={theme.primary} />
        </View>
      ) : standings.length === 0 ? (
        <View style={styles.empty}>
          <Feather name="trophy" size={48} color={theme.muted} />
          <Text style={[styles.emptyText, { color: theme.text }]}>No standings available</Text>
        </View>
      ) : (
        <FlatList
          data={standings}
          keyExtractor={item => item.teamId}
          renderItem={renderStanding}
          ListHeaderComponent={renderHeader}
          contentContainerStyle={styles.list}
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
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: SPACING.xs,
  },
  list: {
    paddingBottom: 80,
  },
  headerRow: {
    flexDirection: 'row',
    padding: SPACING.sm,
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: SPACING.xs,
    alignItems: 'center',
  },
  headerText: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    padding: SPACING.sm,
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: SPACING.xs,
    alignItems: 'center',
  },
  cell: {
    fontSize: 14,
    textAlign: 'center',
    minWidth: 30,
  },
  teamCell: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  badge: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
  badgePlaceholder: {
    borderWidth: 1,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0f172a11',
  },
  teamName: {
    fontSize: 14,
    flex: 1,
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

export default StandingsScreen;

