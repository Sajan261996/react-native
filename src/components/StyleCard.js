import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function StyleCard({ style, onSelect }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onSelect}>
      <Image source={{ uri: style.image }} style={styles.image} />
      <Text style={styles.name}>{style.name}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 120,
    marginRight: 12,
  },
  image: {
    width: 120,
    height: 140,
    borderRadius: 12,
    backgroundColor: '#E5E7EB',
  },
  name: {
    textAlign: 'center',
    marginTop: 6,
    fontSize: 12,
  },
});
