import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState } from 'react';
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function LiveQueue({ navigation }) {
  const [position, setPosition] = useState(5);
  const [eta, setEta] = useState('20–25 mins');

  useEffect(() => {
    const interval = setInterval(() => {
      setPosition(prev => (prev > 1 ? prev - 1 : 1));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.container}>
      {/* BACKGROUND GLOW */}
      <View style={styles.blobPink} />
      <View style={styles.blobBlue} />

      {/* HEADER */}
      <Text style={styles.heading}>Live Queue Status</Text>
      <Text style={styles.subHeading}>Real-time updates</Text>

      {/* MAIN CARD */}
      <LinearGradient
        colors={['#0F172A', '#020617']}
        style={styles.card}
      >
        <Text style={styles.label}>YOUR POSITION</Text>
        <Text style={styles.position}>{position}</Text>

        <View style={styles.divider} />

        <Text style={styles.label}>ESTIMATED START</Text>
        <Text style={styles.eta}>{eta}</Text>
      </LinearGradient>

      {/* ARRIVED BUTTON */}
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => navigation.navigate('ArrivalCheckIn')}
      >
        <LinearGradient
          colors={['#FF0080', '#7928CA']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.arrivedBtn}
        >
          <Text style={styles.arrivedText}>I’ve Arrived</Text>
        </LinearGradient>
      </TouchableOpacity>

      {/* FOOTER NOTE */}
      <Text style={styles.note}>
        Queue updates automatically • No refresh needed
      </Text>
    </View>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
    padding: 24,
    justifyContent: 'center',
  },

  /* BACKGROUND BLOBS */
  blobPink: {
    position: 'absolute',
    top: -60,
    right: -60,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#FF0080',
    opacity: 0.18,
  },
  blobBlue: {
    position: 'absolute',
    bottom: 100,
    left: -60,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: '#007CF0',
    opacity: 0.18,
  },

  heading: {
    fontSize: 28,
    fontWeight: '900',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  subHeading: {
    fontSize: 13,
    color: '#94A3B8',
    textAlign: 'center',
    marginBottom: 30,
    letterSpacing: 1,
  },

  /* MAIN CARD */
  card: {
    borderRadius: 28,
    paddingVertical: 40,
    alignItems: 'center',
    marginBottom: 40,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    ...Platform.select({
      ios: {
        shadowColor: '#7928CA',
        shadowOffset: { width: 0, height: 20 },
        shadowOpacity: 0.35,
        shadowRadius: 25,
      },
      android: {
        elevation: 12,
      },
      web: {
        boxShadow: '0px 20px 30px rgba(121,40,202,0.35)',
      },
    }),
  },

  label: {
    fontSize: 11,
    color: '#94A3B8',
    letterSpacing: 2,
    fontWeight: '800',
  },

  position: {
    fontSize: 64,
    fontWeight: '900',
    color: '#FFFFFF',
    marginVertical: 10,
  },

  divider: {
    width: 60,
    height: 3,
    borderRadius: 2,
    backgroundColor: '#FF0080',
    marginVertical: 20,
  },

  eta: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  /* BUTTON */
  arrivedBtn: {
    borderRadius: 22,
    paddingVertical: 18,
    alignItems: 'center',
    marginBottom: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#FF0080',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.4,
        shadowRadius: 18,
      },
      android: {
        elevation: 8,
      },
      web: {
        boxShadow: '0px 10px 20px rgba(255,0,128,0.4)',
      },
    }),
  },

  arrivedText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 1,
  },

  note: {
    fontSize: 12,
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 10,
  },
});
