import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';

const UPCOMING = [
  {
    id: '1',
    shop: 'Style Hub Salon',
    date: 'Today • 4:30 PM',
    service: 'Haircut',
  },
];

const PAST = [
  {
    id: '2',
    shop: 'Glow Beauty Parlour',
    date: '12 Jan • 2:00 PM',
    service: 'Facial',
  },
];

export default function BookingsHistory({ navigation }) {
  const renderItem = item => (
    <View style={styles.card}>
      <Text style={styles.shop}>{item.shop}</Text>
      <Text style={styles.meta}>{item.service}</Text>
      <Text style={styles.meta}>{item.date}</Text>

      <TouchableOpacity
        style={styles.rebook}
        onPress={() => navigation.navigate('ShopDetail')}
      >
        <Text style={styles.rebookText}>Rebook</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Upcoming</Text>
      {UPCOMING.map(renderItem)}

      <Text style={[styles.heading, { marginTop: 30 }]}>Past</Text>
      {PAST.map(renderItem)}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#FFFFFF',
  },
  heading: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 14,
  },
  card: {
    padding: 16,
    borderRadius: 14,
    backgroundColor: '#F9FAFB',
    marginBottom: 12,
  },
  shop: {
    fontSize: 16,
    fontWeight: '600',
  },
  meta: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 4,
  },
  rebook: {
    marginTop: 10,
    alignSelf: 'flex-start',
  },
  rebookText: {
    color: '#2DD4BF',
    fontWeight: '600',
  },
});
