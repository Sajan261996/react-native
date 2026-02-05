import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function DelayReason({ navigation }) {
  return (
    <View style={styles.sheet}>
      <Text style={styles.title}>Why delays happen</Text>

      <Text style={styles.reason}>
        • Previous customer needed extra care
      </Text>
      <Text style={styles.reason}>
        • Staff changed mid-service
      </Text>
      <Text style={styles.reason}>
        • Equipment cleaning & safety checks
      </Text>

      <TouchableOpacity
        style={styles.close}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.closeText}>Got it</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  sheet: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  reason: {
    fontSize: 14,
    marginBottom: 10,
    color: '#374151',
  },
  close: {
    marginTop: 24,
    backgroundColor: '#2DD4BF',
    padding: 14,
    borderRadius: 12,
  },
  closeText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: '600',
  },
});
