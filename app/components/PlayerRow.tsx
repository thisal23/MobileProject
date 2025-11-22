import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { Player } from '../types/player';
import { useThemeMode } from '../theme/ThemeContext';
import { SPACING } from '../constants/colors';

interface Props {
  player: Player;
}

export const PlayerRow = ({ player }: Props) => {
  const { theme } = useThemeMode();

  return (
    <View style={[styles.row, { borderColor: theme.border }]}>
      {player.thumbnail ? (
        <Image source={{ uri: player.thumbnail }} style={styles.avatar} />
      ) : (
        <View style={[styles.avatar, styles.fallback]}>
          <Feather name="user" size={18} color={theme.muted} />
        </View>
      )}
      <View style={styles.details}>
        <Text style={[styles.name, { color: theme.text }]}>{player.name}</Text>
        <Text style={{ color: theme.muted }}>{player.position ?? 'Unknown position'}</Text>
      </View>
      <Text style={{ color: theme.muted }}>{player.nationality ?? ''}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    gap: SPACING.md,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  fallback: {
    borderWidth: 1,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
  },
  details: {
    flex: 1,
  },
  name: {
    fontWeight: '600',
  },
});




