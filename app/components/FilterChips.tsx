import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useThemeMode } from '../theme/ThemeContext';
import { SPACING } from '../constants/colors';

export type FilterType = 'all' | 'live' | 'upcoming' | 'finished';

interface Props {
  selected: FilterType;
  onSelect: (filter: FilterType) => void;
}

const filters: { label: string; value: FilterType }[] = [
  { label: 'All', value: 'all' },
  { label: 'Live', value: 'live' },
  { label: 'Upcoming', value: 'upcoming' },
  { label: 'Finished', value: 'finished' },
];

export const FilterChips = ({ selected, onSelect }: Props) => {
  const { theme } = useThemeMode();
  return (
    <View style={styles.container}>
      {filters.map(filter => {
        const isSelected = selected === filter.value;
        return (
          <Pressable
            key={filter.value}
            style={[
              styles.chip,
              {
                backgroundColor: isSelected ? theme.primary : theme.card,
                borderColor: isSelected ? theme.primary : theme.border,
              },
            ]}
            onPress={() => onSelect(filter.value)}>
            <Text
              style={[
                styles.chipText,
                {
                  color: isSelected ? '#ffffff' : theme.text,
                },
              ]}>
              {filter.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: SPACING.sm,
    flexWrap: 'wrap',
  },
  chip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: 20,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
  },
});

