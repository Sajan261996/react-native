import { LinearGradient } from 'expo-linear-gradient';
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function BookingConfirmation({ navigation, route }) {

  const handleConfirmBooking = () => {
    // Navigate to processing
    navigation.navigate('BookingProcessing');

    setTimeout(() => {
      const isSuccess = true; // change to false to test failure
      if (isSuccess) {
        navigation.replace('LiveQueue');
      } else {
        navigation.replace('BookingFailed');
      }
    }, 2000);
  };

  return (
    <View style={styles.container}>
      {/* BACKGROUND BLOBS */}
      <View style={styles.blob1} />
      <View style={styles.blob2} />

      <Text style={styles.heading}>
        Confirm <Text style={{ color: '#FF0080' }}>Booking</Text>
      </Text>

      {/* SUMMARY CARD */}
      <LinearGradient
        colors={['#7928CA', '#FF0080']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        <Text style={styles.label}>Shop</Text>
        <Text style={styles.value}>Style Hub Salon</Text>

        <Text style={styles.label}>Service</Text>
        <Text style={styles.value}>Haircut + Beard Trim</Text>

        <Text style={styles.label}>Estimated Start</Text>
        <Text style={styles.value}>11:15 – 11:25 AM</Text>

        <Text style={styles.label}>Duration</Text>
        <Text style={styles.value}>45 mins</Text>

        <Text style={styles.label}>Total Price</Text>
        <Text style={styles.price}>₹349</Text>
      </LinearGradient>

      {/* CONFIRM BUTTON */}
      <TouchableOpacity
        style={styles.confirmBtn}
        onPress={handleConfirmBooking}
      >
        <LinearGradient
          colors={['#FF0080', '#7928CA']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.confirmGradient}
        >
          <Text style={styles.confirmText}>Confirm & Book</Text>
        </LinearGradient>
      </TouchableOpacity>

      <Text style={styles.note}>
        You won’t be charged if the shop cancels
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#020617', // Deep Midnight Background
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
    marginBottom: 30,
  },

  // CARD
  card: {
    padding: 20,
    borderRadius: 24,
    marginBottom: 40,
    ...Platform.select({
      ios: {
        shadowColor: '#FF0080',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
      },
      android: { elevation: 10 },
    }),
  },
  label: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 12,
    letterSpacing: 1,
  },
  value: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFF',
  },
  price: {
    fontSize: 22,
    fontWeight: '900',
    color: '#FFF',
    marginTop: 4,
  },

  // CONFIRM BUTTON
  confirmBtn: {
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 12,
  },
  confirmGradient: {
    paddingVertical: 18,
    borderRadius: 24,
    alignItems: 'center',
  },
  confirmText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '900',
  },

  note: {
    fontSize: 12,
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 12,
  },
});
