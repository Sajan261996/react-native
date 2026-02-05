import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import {
  Animated,
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const SERVICES = [
  { id: '1', name: 'Master Haircut', price: 299, duration: '30m', colors: ['#FF0080', '#7928CA'], icon: '⚡' },
  { id: '2', name: 'Beard Art', price: 149, duration: '15m', colors: ['#007CF0', '#00DFD8'], icon: '🔥' },
  { id: '3', name: 'Royal Facial', price: 699, duration: '45m', colors: ['#FF4D4D', '#F9CB28'], icon: '💎' },
  { id: '4', name: 'Zen Massage', price: 399, duration: '25m', colors: ['#50E3C2', '#0090F7'], icon: '🌈' },
];

export default function ServiceSelection({ navigation, route }) {
  const { shop } = route.params || {};
  const [selected, setSelected] = useState([]);

  const toggleService = (service) => {
    setSelected((prev) =>
      prev.some((s) => s.id === service.id)
        ? prev.filter((s) => s.id !== service.id)
        : [...prev, service]
    );
  };

  const totalPrice = selected.reduce((sum, s) => sum + s.price, 0);

  return (
    <View style={styles.container}>
      {/* GLOWING BACKGROUND */}
      <View style={styles.blob1} />
      <View style={styles.blob2} />

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>
          Select <Text style={{ color: '#FF0080' }}>Vibe</Text>
        </Text>
        <Text style={styles.subtitle}>
          {shop?.name || 'Ultra Salon'} • Premium Experience
        </Text>
      </View>

      {/* SERVICE LIST */}
      <FlatList
        data={SERVICES}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          const isSelected = selected.some((s) => s.id === item.id);
          const scaleAnim = new Animated.Value(isSelected ? 1.05 : 1);

          Animated.spring(scaleAnim, {
            toValue: isSelected ? 1.05 : 1,
            useNativeDriver: true,
            friction: 5,
          }).start();

          return (
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => toggleService(item)}
              style={{ marginBottom: 16 }}
            >
              <Animated.View
                style={[
                  styles.cardWrapper,
                  { transform: [{ scale: scaleAnim }] },
                  isSelected && styles.cardActive,
                  Platform.OS === 'web' && {
                    boxShadow: isSelected
                      ? '0px 15px 35px rgba(255,0,128,0.4)'
                      : '0px 6px 15px rgba(0,0,0,0.15)',
                  },
                ]}
              >
                <LinearGradient
                  colors={isSelected ? item.colors : ['#1E293B', '#0F172A']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.cardGradient}
                >
                  <View style={styles.cardLeft}>
                    <View style={styles.iconCircle}>
                      <Text style={styles.iconText}>{item.icon}</Text>
                    </View>
                    <View>
                      <Text style={styles.serviceName}>{item.name}</Text>
                      <Text style={styles.durationText}>{item.duration}</Text>
                    </View>
                  </View>
                  <View style={styles.cardRight}>
                    <Text style={styles.priceText}>₹{item.price}</Text>
                    {isSelected && <View style={styles.glowDot} />}
                  </View>
                </LinearGradient>
              </Animated.View>
            </TouchableOpacity>
          );
        }}
      />

      {/* FOOTER */}
      <View style={styles.glassFooter}>
        <View style={styles.footerRow}>
          <View>
            <Text style={styles.footerLabel}>TOTAL AMOUNT</Text>
            <Text style={styles.footerPrice}>₹{totalPrice}</Text>
          </View>
          <TouchableOpacity
            activeOpacity={0.9}
            disabled={selected.length === 0}
          >
            <LinearGradient
              colors={selected.length === 0 ? ['#6B7280', '#9CA3AF'] : ['#FF0080', '#7928CA']}
              style={styles.nextButton}
            >
              <Text style={styles.buttonText}>NEXT</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#020617' },

  // 3D / glowing blobs
  blob1: { position: 'absolute', top: -50, right: -50, width: 200, height: 200, borderRadius: 100, backgroundColor: '#7928CA', opacity: 0.2, zIndex: 0 },
  blob2: { position: 'absolute', bottom: 100, left: -50, width: 150, height: 150, borderRadius: 75, backgroundColor: '#FF0080', opacity: 0.15, zIndex: 0 },

  header: { padding: 30, paddingTop: 60, zIndex: 1 },
  title: { fontSize: 40, fontWeight: '900', color: '#FFF' },
  subtitle: { color: '#94A3B8', fontSize: 14, marginTop: 5, letterSpacing: 1 },

  list: { paddingHorizontal: 20, paddingBottom: 180 },

  cardWrapper: {
    borderRadius: 25,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    ...Platform.select({
      ios: { shadowColor: '#7928CA', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.3, shadowRadius: 15 },
      android: { elevation: 10 },
    }),
  },
  cardActive: { borderColor: '#FFF' },
  cardGradient: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, borderRadius: 24 },

  cardLeft: { flexDirection: 'row', alignItems: 'center' },
  iconCircle: { width: 45, height: 45, borderRadius: 22.5, backgroundColor: 'rgba(255,255,255,0.1)', justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  iconText: { fontSize: 20 },

  serviceName: { color: '#FFF', fontSize: 18, fontWeight: '800' },
  durationText: { color: 'rgba(255,255,255,0.6)', fontSize: 12, fontWeight: '600' },

  cardRight: { alignItems: 'flex-end' },
  priceText: { color: '#FFF', fontSize: 20, fontWeight: '900' },
  glowDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#FFF', marginTop: 5, shadowColor: '#FFF', shadowRadius: 10, shadowOpacity: 1 },

  glassFooter: { position: 'absolute', bottom: 0, width: '100%', padding: 25, backgroundColor: 'rgba(15,23,42,0.95)', borderTopWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  footerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  footerLabel: { color: '#94A3B8', fontSize: 10, fontWeight: '800', letterSpacing: 2 },
  footerPrice: { color: '#FFF', fontSize: 32, fontWeight: '900' },

  nextButton: { paddingHorizontal: 40, paddingVertical: 15, justifyContent: 'center', alignItems: 'center', borderRadius: 20 },
  buttonText: { color: '#FFF', fontWeight: '900', fontSize: 16 },
});
