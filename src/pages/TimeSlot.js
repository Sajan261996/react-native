import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import {
  Animated,
  FlatList,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import SlotChip from '../components/SlotChip';

const MOCK_SLOTS = [
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '12:00 PM',
];

export default function TimeSlot({ navigation, route }) {
  const [slot, setSlot] = useState(null);
  const staff = route?.params?.staff;

  const renderSlot = ({ item }) => {
    const isSelected = slot === item;
    const scaleAnim = new Animated.Value(isSelected ? 1.05 : 1);

    Animated.spring(scaleAnim, {
      toValue: isSelected ? 1.05 : 1,
      useNativeDriver: true,
      friction: 5,
    }).start();

    return (
      <Animated.View style={{ transform: [{ scale: scaleAnim }], marginVertical: 8 }}>
        <SlotChip
          time={item}
          selected={isSelected}
          onPress={() => setSlot(item)}
          glowColor={isSelected ? '#FF0080' : '#00DFD8'}
        />
      </Animated.View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* BACKGROUND BLOBS */}
      <View style={styles.blob1} />
      <View style={styles.blob2} />

      {/* HEADER */}
      <Text style={styles.heading}>
        Select <Text style={{ color: '#FF0080' }}>Time Slot</Text>
      </Text>

      {/* STAFF INFO CARD */}
      {staff && (
        <LinearGradient
          colors={['#FF0080', '#7928CA']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.staffCard}
        >
          <Text style={styles.staffName}>{staff.name}</Text>
          <Text style={styles.staffMeta}>
            ⭐ {staff.rating} • {staff.experience} yrs experience
          </Text>
        </LinearGradient>
      )}

      {/* VERTICAL SLOTS */}
      <FlatList
        data={MOCK_SLOTS}
        renderItem={renderSlot}
        keyExtractor={(item) => item}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 150 }}
      />

      {/* CONFIRM BUTTON */}
      <TouchableOpacity
        style={[styles.confirmBtn, !slot && { opacity: 0.5 }]}
        disabled={!slot}
        onPress={() =>
          navigation.navigate('BookingConfirmation', { staff, timeSlot: slot })
        }
      >
        <LinearGradient
          colors={['#FF0080', '#7928CA']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.confirmGradient}
        >
          <Text style={styles.confirmText}>Confirm Booking</Text>
        </LinearGradient>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
    padding: 20,
  },

  // BACKGROUND BLOBS
  blob1: {
    position: 'absolute',
    top: -50,
    right: -50,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#7928CA',
    opacity: 0.2,
    zIndex: 0,
  },
  blob2: {
    position: 'absolute',
    bottom: 100,
    left: -50,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#FF0080',
    opacity: 0.15,
    zIndex: 0,
  },

  heading: {
    fontSize: 32,
    fontWeight: '900',
    color: '#FFF',
    marginBottom: 20,
  },

  staffCard: {
    padding: 20,
    borderRadius: 20,
    marginBottom: 30,
    ...Platform.select({
      ios: { shadowColor: '#FF0080', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.3, shadowRadius: 15 },
      android: { elevation: 10 },
    }),
  },
  staffName: {
    fontSize: 20,
    fontWeight: '900',
    color: '#FFF',
  },
  staffMeta: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 5,
  },

  confirmBtn: {
    marginTop: 30,
    borderRadius: 20,
    overflow: 'hidden',
  },
  confirmGradient: {
    paddingVertical: 18,
    borderRadius: 20,
    alignItems: 'center',
  },
  confirmText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '900',
  },
});
