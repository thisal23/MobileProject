import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { useAppSelector } from '../../redux/hooks';
import { useThemeMode } from '../../theme/ThemeContext';
import { SPACING } from '../../constants/colors';

export const StatisticsScreen = () => {
  const { matches } = useAppSelector(state => state.sports);
  const { theme } = useThemeMode();

  const stats = useMemo(() => {
    const totalMatches = matches.length;
    const finishedMatches = matches.filter(m => {
      const status = m.status.toLowerCase();
      return status.includes('finished') || status.includes('ft');
    }).length;
    const liveMatches = matches.filter(m => {
      const status = m.status.toLowerCase();
      return status.includes('live') || status.includes('half time');
    }).length;
    const upcomingMatches = totalMatches - finishedMatches - liveMatches;

    const totalGoals = matches.reduce((sum, m) => {
      return sum + (m.homeScore ?? 0) + (m.awayScore ?? 0);
    }, 0);

    const avgGoals = totalMatches > 0 ? (totalGoals / finishedMatches).toFixed(2) : '0.00';

    const teams = new Set<string>();
    matches.forEach(m => {
      if (m.homeTeam) teams.add(m.homeTeam);
      if (m.awayTeam) teams.add(m.awayTeam);
    });

    return {
      totalMatches,
      finishedMatches,
      liveMatches,
      upcomingMatches,
      totalGoals,
      avgGoals,
      uniqueTeams: teams.size,
    };
  }, [matches]);

  const StatCard = ({ icon, label, value, color }: { icon: string; label: string; value: string | number; color?: string }) => (
    <View style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
      <Feather name={icon as any} size={24} color={color ?? theme.primary} />
      <Text style={[styles.statValue, { color: theme.text }]}>{value}</Text>
      <Text style={[styles.statLabel, { color: theme.muted }]}>{label}</Text>
    </View>
  );

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>Statistics</Text>
        <Text style={{ color: theme.muted }}>Overview of match data</Text>
      </View>

      <View style={styles.statsGrid}>
        <StatCard icon="calendar" label="Total Matches" value={stats.totalMatches} />
        <StatCard icon="check-circle" label="Finished" value={stats.finishedMatches} color="#10b981" />
        <StatCard icon="radio" label="Live" value={stats.liveMatches} color="#ef4444" />
        <StatCard icon="clock" label="Upcoming" value={stats.upcomingMatches} color="#f59e0b" />
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Goals & Teams</Text>
        <View style={[styles.sectionCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <View style={styles.sectionRow}>
            <Feather name="target" size={20} color={theme.primary} />
            <View style={styles.sectionRowContent}>
              <Text style={[styles.sectionLabel, { color: theme.muted }]}>Total Goals</Text>
              <Text style={[styles.sectionValue, { color: theme.text }]}>{stats.totalGoals}</Text>
            </View>
          </View>
          <View style={[styles.divider, { backgroundColor: theme.border }]} />
          <View style={styles.sectionRow}>
            <Feather name="trending-up" size={20} color={theme.primary} />
            <View style={styles.sectionRowContent}>
              <Text style={[styles.sectionLabel, { color: theme.muted }]}>Average Goals per Match</Text>
              <Text style={[styles.sectionValue, { color: theme.text }]}>{stats.avgGoals}</Text>
            </View>
          </View>
          <View style={[styles.divider, { backgroundColor: theme.border }]} />
          <View style={styles.sectionRow}>
            <Feather name="users" size={20} color={theme.primary} />
            <View style={styles.sectionRowContent}>
              <Text style={[styles.sectionLabel, { color: theme.muted }]}>Unique Teams</Text>
              <Text style={[styles.sectionValue, { color: theme.text }]}>{stats.uniqueTeams}</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Match Status Breakdown</Text>
        <View style={[styles.sectionCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${(stats.finishedMatches / stats.totalMatches) * 100}%`, backgroundColor: '#10b981' }]} />
          </View>
          <Text style={[styles.progressText, { color: theme.muted }]}>
            Finished: {stats.finishedMatches} ({stats.totalMatches > 0 ? ((stats.finishedMatches / stats.totalMatches) * 100).toFixed(1) : 0}%)
          </Text>
          <View style={[styles.progressBar, { marginTop: SPACING.sm }]}>
            <View style={[styles.progressFill, { width: `${(stats.liveMatches / stats.totalMatches) * 100}%`, backgroundColor: '#ef4444' }]} />
          </View>
          <Text style={[styles.progressText, { color: theme.muted }]}>
            Live: {stats.liveMatches} ({stats.totalMatches > 0 ? ((stats.liveMatches / stats.totalMatches) * 100).toFixed(1) : 0}%)
          </Text>
          <View style={[styles.progressBar, { marginTop: SPACING.sm }]}>
            <View style={[styles.progressFill, { width: `${(stats.upcomingMatches / stats.totalMatches) * 100}%`, backgroundColor: '#f59e0b' }]} />
          </View>
          <Text style={[styles.progressText, { color: theme.muted }]}>
            Upcoming: {stats.upcomingMatches} ({stats.totalMatches > 0 ? ((stats.upcomingMatches / stats.totalMatches) * 100).toFixed(1) : 0}%)
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: SPACING.lg,
    paddingBottom: 100,
  },
  header: {
    marginBottom: SPACING.lg,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: SPACING.xs,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
    marginBottom: SPACING.lg,
  },
  statCard: {
    width: '47%',
    borderWidth: 1,
    borderRadius: 16,
    padding: SPACING.md,
    alignItems: 'center',
    gap: SPACING.xs,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
  },
  statLabel: {
    fontSize: 12,
    textAlign: 'center',
  },
  section: {
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: SPACING.sm,
  },
  sectionCard: {
    borderWidth: 1,
    borderRadius: 16,
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  sectionRowContent: {
    flex: 1,
  },
  sectionLabel: {
    fontSize: 14,
    marginBottom: 2,
  },
  sectionValue: {
    fontSize: 18,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    marginVertical: SPACING.xs,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e5e7eb',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    marginTop: 4,
  },
});

export default StatisticsScreen;

