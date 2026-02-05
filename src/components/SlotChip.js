import React from 'react';
import { Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function SlotChip({ time, selected, onPress }) {
  return (
    <TouchableOpacity
      activeOpacity={0.75}
      style={[styles.chip, selected && styles.active]}
      onPress={onPress}
    >
      <Text style={selected ? styles.activeText : styles.text}>
        {time}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 24,
    backgroundColor: '#E5E7EB',
    margin: 6,
  },
  active: {
    backgroundColor: '#2DD4BF',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  text: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
  },
  activeText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
