import { LinearGradient } from 'expo-linear-gradient';
import {
  Dimensions,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useStore } from '../store/userStore';

const { width } = Dimensions.get('window');

export default function ServiceType() {
  const setServiceType = useStore(state => state.setServiceType);

  return (
    <View style={styles.container}>
      {/* BACKGROUND GLOW */}
      <View style={styles.blobBlue} />
      <View style={styles.blobPink} />

      {/* GLASS CARD */}
      <View style={styles.card}>
        <Text style={styles.title}>Choose Service Type</Text>
        <Text style={styles.subTitle}>
          Select what kind of service you are looking for
        </Text>

        {/* SALON */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => setServiceType('SALON')}
        >
          <LinearGradient
            colors={['#6366F1', '#4338CA']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.btn}
          >
            <Text style={styles.btnText}>💇‍♂️ Salon</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* BEAUTY PARLOUR */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => setServiceType('BEAUTY_PARLOUR')}
        >
          <LinearGradient
            colors={['#EC4899', '#BE185D']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.btn}
          >
            <Text style={styles.btnText}>💄 Beauty Parlour</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  /* SCREEN */
  container: {
    flex: 1,
    backgroundColor: '#020617',
    justifyContent: 'center',
    alignItems: 'center',
  },

  /* BACKGROUND BLOBS */
  blobBlue: {
    position: 'absolute',
    top: -80,
    left: -60,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#6366F1',
    opacity: 0.18,
  },
  blobPink: {
    position: 'absolute',
    bottom: -60,
    right: -60,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#EC4899',
    opacity: 0.18,
  },

  /* GLASS CARD */
  card: {
    width: width * 0.9,
    padding: 30,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',

    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 20 },
        shadowOpacity: 0.35,
        shadowRadius: 30,
      },
      android: {
        elevation: 18,
      },
      web: {
        boxShadow: '0px 20px 40px rgba(0,0,0,0.35)',
      },
    }),
  },

  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
  },

  subTitle: {
    fontSize: 14,
    color: '#CBD5E1',
    textAlign: 'center',
    marginBottom: 32,
  },

  /* BUTTON */
  btn: {
    paddingVertical: 18,
    borderRadius: 22,
    marginBottom: 18,
    alignItems: 'center',

    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.35,
        shadowRadius: 18,
      },
      android: {
        elevation: 10,
      },
      web: {
        boxShadow: '0px 10px 20px rgba(0,0,0,0.3)',
      },
    }),
  },

  btnText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.6,
  },
});
