import { useNavigation, useRoute } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import {
  Dimensions,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width } = Dimensions.get('window');

const SERVICES = [
  { id: 1, name: 'Hair Cut', time: '30 min', price: 299 },
  { id: 2, name: 'Beard Trim', time: '15 min', price: 149 },
  { id: 3, name: 'Hair Spa', time: '45 min', price: 599 },
  { id: 4, name: 'Facial', time: '40 min', price: 499 },
];

export default function ServiceSelection() {
  const navigation = useNavigation();
  const route = useRoute();
  const { shop } = route.params;

  const [selected, setSelected] = useState([]);

  const toggleService = service => {
    setSelected(prev =>
      prev.find(s => s.id === service.id)
        ? prev.filter(s => s.id !== service.id)
        : [...prev, service]
    );
  };

  const totalPrice = selected.reduce((sum, s) => sum + s.price, 0);

  return (
    <LinearGradient
      colors={['#020617', '#020617', '#020617']}
      style={styles.container}
    >
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Select Services</Text>
        <View style={{ width: 30 }} />
      </View>

      {/* CONTENT */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 180 }}
      >
        <Text style={styles.shopName}>{shop.name}</Text>
        <Text style={styles.subtitle}>Choose what you need today</Text>

        {SERVICES.map(service => {
          const active = selected.find(s => s.id === service.id);
          return (
            <TouchableOpacity
              key={service.id}
              activeOpacity={0.9}
              onPress={() => toggleService(service)}
              style={{ marginBottom: 16 }}
            >
              <View
                style={[
                  styles.card,
                  active && styles.cardActive,
                  Platform.OS === 'web' && {
                    boxShadow: active
                      ? '0px 12px 30px rgba(34,211,238,0.25)'
                      : '0px 6px 16px rgba(0,0,0,0.4)',
                  },
                ]}
              >
                <View>
                  <Text
                    style={[
                      styles.serviceName,
                      active && styles.activeText,
                    ]}
                  >
                    {service.name}
                  </Text>
                  <Text style={styles.time}>⏱ {service.time}</Text>
                </View>

                <View style={styles.right}>
                  <Text
                    style={[
                      styles.price,
                      active && styles.activeText,
                    ]}
                  >
                    ₹{service.price}
                  </Text>

                  <View
                    style={[
                      styles.checkbox,
                      active && styles.checkboxActive,
                    ]}
                  >
                    {active && <View style={styles.checkboxInner} />}
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* STICKY BOTTOM */}
      <View style={styles.bottomBar}>
        <View>
          <Text style={styles.bottomLabel}>
            {selected.length} Services Selected
          </Text>
          <Text style={styles.bottomPrice}>₹ {totalPrice}</Text>
        </View>

        <TouchableOpacity
          disabled={!selected.length}
          style={[
            styles.continueBtn,
            !selected.length && { opacity: 0.4 },
          ]}
          onPress={() =>
            navigation.navigate('StaffSelection', {
              shop,
              services: selected,
              totalPrice,
            })
          }
        >
          <LinearGradient
            colors={
              selected.length
                ? ['#22D3EE', '#6366F1']
                : ['#475569', '#475569']
            }
            style={styles.gradientBtn}
          >
            <Text style={styles.continueText}>Continue</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    height: 70,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },

  back: {
    fontSize: 22,
    fontWeight: '900',
    color: '#F8FAFC',
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#F8FAFC',
  },

  shopName: {
    fontSize: 22,
    fontWeight: '900',
    marginTop: 18,
    marginHorizontal: 18,
    color: '#F8FAFC',
  },

  subtitle: {
    fontSize: 14,
    color: '#94A3B8',
    marginHorizontal: 18,
    marginBottom: 14,
  },

  card: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    marginHorizontal: 16,
    padding: 20,
    borderRadius: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 8,
  },

  cardActive: {
    borderWidth: 1.5,
    borderColor: '#22D3EE',
    backgroundColor: 'rgba(34,211,238,0.08)',
  },

  serviceName: {
    fontSize: 16,
    fontWeight: '800',
    color: '#E5E7EB',
  },

  time: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 6,
  },

  right: {
    alignItems: 'flex-end',
  },

  price: {
    fontSize: 16,
    fontWeight: '900',
    color: '#E5E7EB',
  },

  activeText: {
    color: '#22D3EE',
  },

  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#64748B',
    marginTop: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  checkboxActive: {
    borderColor: '#22D3EE',
  },

  checkboxInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#22D3EE',
  },

  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    backgroundColor: 'rgba(2,6,23,0.9)',
  },

  bottomLabel: {
    fontSize: 12,
    color: '#94A3B8',
  },

  bottomPrice: {
    fontSize: 20,
    fontWeight: '900',
    color: '#F8FAFC',
  },

  continueBtn: {
    borderRadius: 20,
    overflow: 'hidden',
  },

  gradientBtn: {
    paddingHorizontal: 34,
    paddingVertical: 14,
    borderRadius: 20,
  },

  continueText: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 15,
    letterSpacing: 0.3,
  },
});
