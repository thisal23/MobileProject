import React, { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { logoutUser } from '../../features/auth/redux/authSlice';
import { selectFavoritesList } from '../../features/favorites/redux/favoritesSlice';
import { useThemeMode } from '../../theme/ThemeContext';
import { SPACING } from '../../constants/colors';

export const ProfileScreen = () => {
  const { user } = useAppSelector(state => state.auth);
  const dispatch = useAppDispatch();
  const { theme, isDark, toggleMode } = useThemeMode();
  const favorites = useAppSelector(state => selectFavoritesList(state));
  const { matches } = useAppSelector(state => state.sports);

  const stats = useMemo(() => {
    const favoriteCount = favorites.length;
    const totalMatches = matches.length;
    const liveMatches = matches.filter(m => {
      const status = m.status.toLowerCase();
      return status.includes('live') || status.includes('half time');
    }).length;
    const viewedMatches = matches.filter(m => m.homeScore !== null || m.awayScore !== null).length;

    return {
      favoriteCount,
      totalMatches,
      liveMatches,
      viewedMatches,
    };
  }, [favorites, matches]);

  const StatCard = ({ icon, label, value, color }: { icon: string; label: string; value: string | number; color?: string }) => (
    <View style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
      <Feather name={icon as any} size={20} color={color ?? theme.primary} />
      <Text style={[styles.statValue, { color: theme.text }]}>{value}</Text>
      <Text style={[styles.statLabel, { color: theme.muted }]}>{label}</Text>
    </View>
  );

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]} contentContainerStyle={styles.content}>
      <View style={[styles.profileCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <View style={[styles.avatar, { backgroundColor: `${theme.primary}20` }]}>
          <Feather name="user" size={32} color={theme.primary} />
        </View>
        <View style={styles.profileInfo}>
          <Text style={[styles.name, { color: theme.text }]}>{user?.name ?? 'Guest'}</Text>
          <Text style={[styles.email, { color: theme.muted }]}>{user?.email ?? 'Signed out'}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Your Activity</Text>
        <View style={styles.statsGrid}>
          <StatCard icon="star" label="Favorites" value={stats.favoriteCount} color="#facc15" />
          <StatCard icon="calendar" label="Total Matches" value={stats.totalMatches} />
          <StatCard icon="radio" label="Live Now" value={stats.liveMatches} color="#ef4444" />
          <StatCard icon="eye" label="Viewed" value={stats.viewedMatches} color="#10b981" />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Settings</Text>
        <View style={[styles.settingsCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <Feather name="moon" size={20} color={theme.primary} />
              <View style={styles.settingInfo}>
                <Text style={[styles.settingTitle, { color: theme.text }]}>Dark mode</Text>
                <Text style={[styles.settingDesc, { color: theme.muted }]}>Toggle dark theme</Text>
              </View>
            </View>
            <Switch value={isDark} onValueChange={toggleMode} thumbColor={theme.primary} trackColor={{ false: theme.border, true: `${theme.primary}50` }} />
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>About</Text>
        <View style={[styles.aboutCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <View style={styles.aboutRow}>
            <Feather name="info" size={18} color={theme.muted} />
            <Text style={[styles.aboutText, { color: theme.muted }]}>Sportify v1.0.0</Text>
          </View>
          <View style={styles.aboutRow}>
            <Feather name="database" size={18} color={theme.muted} />
            <Text style={[styles.aboutText, { color: theme.muted }]}>Powered by TheSportsDB</Text>
          </View>
          <View style={styles.aboutRow}>
            <Feather name="heart" size={18} color={theme.muted} />
            <Text style={[styles.aboutText, { color: theme.muted }]}>Made with React Native</Text>
          </View>
        </View>
      </View>

      <Pressable
        style={[styles.logout, { borderColor: theme.border }]}
        onPress={() => {
          dispatch(logoutUser());
        }}>
        <Feather name="log-out" size={18} color="#ef4444" />
        <Text style={styles.logoutText}>Logout</Text>
      </Pressable>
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
    gap: SPACING.lg,
  },
  profileCard: {
    borderWidth: 1,
    borderRadius: 16,
    padding: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInfo: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
  },
  email: {
    fontSize: 14,
  },
  section: {
    gap: SPACING.sm,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: SPACING.xs,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },
  statCard: {
    width: '47%',
    borderWidth: 1,
    borderRadius: 12,
    padding: SPACING.md,
    alignItems: 'center',
    gap: SPACING.xs,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
  },
  statLabel: {
    fontSize: 12,
    textAlign: 'center',
  },
  settingsCard: {
    borderWidth: 1,
    borderRadius: 12,
    padding: SPACING.md,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    flex: 1,
  },
  settingInfo: {
    flex: 1,
    gap: 2,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  settingDesc: {
    fontSize: 12,
  },
  aboutCard: {
    borderWidth: 1,
    borderRadius: 12,
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  aboutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  aboutText: {
    fontSize: 14,
  },
  logout: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    borderWidth: 1,
    borderRadius: 12,
    padding: SPACING.md,
    justifyContent: 'center',
    marginTop: SPACING.sm,
  },
  logoutText: {
    color: '#ef4444',
    fontWeight: '600',
    fontSize: 16,
  },
});

export default ProfileScreen;




