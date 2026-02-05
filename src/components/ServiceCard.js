import { useNavigation } from '@react-navigation/native';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const ServiceCard = ({ service, selected, onPress, selectedServices }) => {
  const navigation = useNavigation();

  return (
    <View style={styles.wrapper}>
      <TouchableOpacity
        activeOpacity={0.85}
        style={[styles.card, selected && styles.cardSelected]}
        onPress={() => onPress(service.id)}
      >
        {/* LEFT COLOR STRIP */}
        <View style={[styles.colorStrip, selected && styles.colorStripActive]} />

        {/* CONTENT */}
        <View style={styles.textContainer}>
          <Text style={[styles.title, selected && styles.titleSelected]}>
            {service.name}
          </Text>

          <Text style={styles.meta}>
            ₹{service.price} • {service.duration} min
          </Text>

          <View style={styles.badgeRow}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>⭐ 4.7</Text>
            </View>
            <View style={styles.badgeAlt}>
              <Text style={styles.badgeAltText}>Popular</Text>
            </View>
          </View>
        </View>

        {/* RADIO */}
        <View style={[styles.radio, selected && styles.radioActive]}>
          {selected && <View style={styles.radioInner} />}
        </View>
      </TouchableOpacity>

      {/* CONTINUE BUTTON */}
      {selected && (
        <TouchableOpacity
          style={styles.continueBtn}
          onPress={() =>
            navigation.navigate('StaffSelection', { selectedServices })
          }
        >
          <Text style={styles.continueText}>Continue</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default ServiceCard;

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },

  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',

    // Web shadow
    boxShadow: '0px 4px 12px rgba(0,0,0,0.08)',

    // Android shadow
    elevation: 4,
  },

  cardSelected: {
    backgroundColor: '#ECFEFF',
    borderColor: '#06B6D4',
  },

  colorStrip: {
    width: 6,
    height: '100%',
    borderRadius: 6,
    backgroundColor: '#F59E0B',
    marginRight: 12,
  },

  colorStripActive: {
    backgroundColor: '#06B6D4',
  },

  textContainer: {
    flex: 1,
  },

  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },

  titleSelected: {
    color: '#0E7490',
  },

  meta: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 8,
  },

  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  badge: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginRight: 8,
  },

  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#92400E',
  },

  badgeAlt: {
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },

  badgeAltText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1D4ED8',
  },

  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#9CA3AF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  radioActive: {
    borderColor: '#06B6D4',
  },

  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#06B6D4',
  },

  continueBtn: {
    marginTop: 10,
    backgroundColor: '#06B6D4',
    paddingVertical: 14,
    borderRadius: 18,
    alignItems: 'center',
    boxShadow: '0px 6px 14px rgba(6,182,212,0.35)',
    elevation: 3,
  },

  continueText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
