import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function TimelineRow({ title, time, active }) {
  return (
    <View style={styles.row}>
      <View style={[styles.dot, active && styles.activeDot]} />
      <View>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.time}>{time}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#D1D5DB',
    marginRight: 14,
  },
  activeDot: {
    backgroundColor: '#2DD4BF',
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
  },
  time: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
});
