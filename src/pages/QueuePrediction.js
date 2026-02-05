import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import TimelineRow from '../components/TimelineRow';

export default function QueuePrediction({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Queue Prediction</Text>

      {/* TIMELINE */}
      <View style={styles.timeline}>
        <TimelineRow
          title="You arrive"
          time="11:00 AM"
          active
        />
        <TimelineRow
          title="Estimated start"
          time="11:15 – 11:25 AM"
        />
        <TimelineRow
          title="Finish by"
          time="12:10 PM"
        />
      </View>

      {/* SMART SUGGESTION */}
      <View style={styles.tipBox}>
        <Text style={styles.tipTitle}>Smart Tip</Text>
        <Text style={styles.tipText}>
          Leave home in <Text style={styles.bold}>18 minutes</Text>
        </Text>
      </View>

      {/* ACTIONS */}
      <Text
        style={styles.primaryCTA}
        onPress={() => navigation.navigate('BookingSummary')}
      >
        Continue
      </Text>

      <Text style={styles.secondaryCTA}>
        Shift to a later slot
      </Text>
    </View>
  );
}
