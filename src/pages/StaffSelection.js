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

const MOCK_STAFF = [
  { id: '1', name: 'Rahul', rating: 4.8, experience: 5 },
  { id: '2', name: 'Amit', rating: 4.5, experience: 3 },
  { id: '3', name: 'Neha', rating: 4.9, experience: 6 },
];

export default function StaffSelection({ navigation }) {
  const [selectedStaff, setSelectedStaff] = useState(null);

  const renderStaffCard = (item) => {
    const isSelected = selectedStaff?.id === item.id;
    return (
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => setSelectedStaff(item)}
        style={{ marginBottom: 16 }}
      >
        <Animated.View
          style={[
            styles.card,
            isSelected && styles.cardSelected,
            { transform: [{ scale: isSelected ? 1.03 : 1 }] },
            Platform.OS === 'web' && {
              boxShadow: isSelected
                ? '0px 12px 25px rgba(0,0,0,0.2)'
                : '0px 6px 15px rgba(0,0,0,0.1)',
            },
          ]}
        >
          <LinearGradient
            colors={
              isSelected
                ? ['#F97316', '#EF4444', '#F43F5E'] // vibrant gradient
                : ['#FFFFFF', '#F3F4F6'] // normal card
            }
            style={styles.gradient}
          >
            <View>
              <Text style={[styles.name, isSelected && { color: '#fff' }]}>
                {item.name}
              </Text>
              <Text style={[styles.details, isSelected && { color: '#FDE68A' }]}>
                Rating: {item.rating} ⭐ | {item.experience} yrs
              </Text>
            </View>
          </LinearGradient>
        </Animated.View>
      </TouchableOpacity>
    );
  };

  return (
    <LinearGradient
      colors={['#FDB813', '#F97316', '#EF4444']} // full-screen gradient
      style={styles.container}
    >
      {/* HEADER */}
      <Text style={styles.heading}>Choose Your Expert</Text>
      <Text style={styles.subHeading}>
        Select the professional you prefer
      </Text>

      <FlatList
        data={MOCK_STAFF}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 160, paddingHorizontal: 16 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => renderStaffCard(item)}
      />

      {/* CONTINUE BUTTON */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.continueBtn, !selectedStaff && styles.btnDisabled]}
          disabled={!selectedStaff}
          onPress={() =>
            navigation.navigate('TimeSlot', {
              staff: selectedStaff,
            })
          }
        >
          <LinearGradient
            colors={
              selectedStaff
                ? ['#F97316', '#EF4444', '#F43F5E']
                : ['#9CA3AF', '#D1D5DB']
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

  heading: {
    fontSize: 26,
    fontWeight: '900',
    color: '#fff',
    marginTop: 40,
    marginBottom: 4,
    textAlign: 'center',
  },

  subHeading: {
    fontSize: 15,
    color: '#FFE5B4',
    marginBottom: 16,
    textAlign: 'center',
  },

  card: {
    borderRadius: 20,
    ...Platform.select({
      default: {
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowOffset: { width: 0, height: 4 },
        shadowRadius: 10,
      },
    }),
  },

  cardSelected: {
    borderWidth: 0,
  },

  gradient: {
    borderRadius: 20,
    padding: 20,
    flexDirection: 'column',
    justifyContent: 'center',
  },

  name: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
  },

  details: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 4,
  },

  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: 'transparent', // keep gradient visible
  },

  continueBtn: {
    borderRadius: 20,
    overflow: 'hidden',
  },

  gradientBtn: {
    paddingVertical: 16,
    borderRadius: 20,
    alignItems: 'center',
  },

  continueText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },

  btnDisabled: {
    opacity: 0.5,
  },
});
