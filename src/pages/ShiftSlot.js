import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function ShiftSlot({ navigation }) {
  const [eta, setEta] = useState(25);

  const shiftTime = minutes => {
    setEta(prev => prev + minutes);
  };

  const shiftAfterCustomer = () => {
    setEta(prev => prev + 15);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Shift your slot</Text>

      <Text style={styles.etaText}>
        New estimated start in{' '}
        <Text style={styles.bold}>{eta} mins</Text>
      </Text>

      <View style={styles.options}>
        <TouchableOpacity
          style={styles.option}
          onPress={() => shiftTime(10)}
        >
          <Text style={styles.optionText}>+10 mins</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.option}
          onPress={() => shiftTime(20)}
        >
          <Text style={styles.optionText}>+20 mins</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.option}
          onPress={shiftAfterCustomer}
        >
          <Text style={styles.optionText}>After 1 customer</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.secondary}
        onPress={() => navigation.navigate('DelayReason')}
      >
        <Text style={styles.secondaryText}>
          Why is my time shifting?
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#FFFFFF',
  },
  heading: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
  },
  etaText: {
    fontSize: 16,
    marginBottom: 30,
  },
  bold: {
    fontWeight: '700',
  },
  options: {
    gap: 16,
  },
  option: {
    padding: 16,
    borderRadius: 14,
    backgroundColor: '#ECFEFF',
    borderWidth: 1,
    borderColor: '#2DD4BF',
  },
  optionText: {
    textAlign: 'center',
    fontWeight: '600',
    color: '#065F5B',
  },
  secondary: {
    marginTop: 30,
  },
  secondaryText: {
    textAlign: 'center',
    color: '#6B7280',
    fontSize: 13,
  },
});
