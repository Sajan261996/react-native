import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const StaffCard = ({ staff, selected, onPress }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      style={[styles.card, selected && styles.cardSelected]}
      onPress={onPress}
    >
      <Image
        source={staff.image}
        resizeMode="cover"   // ✅ FIXED
        style={styles.avatar}
      />

      <View style={styles.info}>
        <Text style={[styles.name, selected && styles.nameSelected]}>
          {staff.name}
        </Text>
        <Text style={styles.role}>{staff.role}</Text>
        <Text style={styles.rating}>⭐ {staff.rating}</Text>
      </View>

      <View style={[styles.radio, selected && styles.radioActive]}>
        {selected && <View style={styles.radioInner} />}
      </View>
    </TouchableOpacity>
  );
};

export default StaffCard;

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',

    // ✅ Web shadow (React Native Web)
    boxShadow: '0px 4px 12px rgba(0,0,0,0.08)',

    // ✅ Android shadow
    elevation: 3,
  },

  cardSelected: {
    backgroundColor: '#ECFEFF',
    borderColor: '#06B6D4',
  },

  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    marginRight: 12,
  },

  info: {
    flex: 1,
  },

  name: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },

  nameSelected: {
    color: '#0E7490',
  },

  role: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },

  rating: {
    fontSize: 12,
    color: '#F59E0B',
    marginTop: 4,
  },

  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#9CA3AF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  radioActive: {
    borderColor: '#06B6D4',
  },

  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#06B6D4',
  },
});
