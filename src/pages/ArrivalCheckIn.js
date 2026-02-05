import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ArrivalCheckIn() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>You’re checked in 🎉</Text>

      <Text style={styles.sub}>
        The shop has been notified of your arrival.
      </Text>

      <View style={styles.infoCard}>
        <Text style={styles.info}>Please stay nearby.</Text>
        <Text style={styles.info}>
          You’ll be called when it’s your turn.
        </Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  sub: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 20,
  },
  infoCard: {
    backgroundColor: '#F0FDFA',
    padding: 20,
    borderRadius: 16,
  },
  info: {
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 6,
  },
});
