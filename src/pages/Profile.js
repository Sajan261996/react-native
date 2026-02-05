import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { useStore } from '../store/userStore';

export default function Profile() {
  const navigation = useNavigation();
  const logout = useStore(state => state.logout);

  const [profilePhoto, setProfilePhoto] = useState(
    'https://i.pravatar.cc/150?img=12'
  );

  /* ================= CAMERA ================= */
  const openCamera = () => {
    launchCamera(
      {
        mediaType: 'photo',
        cameraType: 'front',
        saveToPhotos: true,
        quality: 0.8,
      },
      response => {
        if (response.didCancel) return;
        if (response.errorCode) {
          console.log('Camera Error:', response.errorMessage);
          return;
        }
        const uri = response.assets?.[0]?.uri;
        if (uri) setProfilePhoto(uri);
      }
    );
  };

  const openGallery = () => {
    launchImageLibrary(
      { mediaType: 'photo', quality: 0.8 },
      response => {
        if (response.didCancel) return;
        if (response.errorCode) {
          console.log('Gallery Error:', response.errorMessage);
          return;
        }
        const uri = response.assets?.[0]?.uri;
        if (uri) setProfilePhoto(uri);
      }
    );
  };

  /* ================= LOGOUT ================= */
  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => {
            logout();
            navigation.reset({
              index: 0,
              routes: [{ name: 'Home' }],
            });
          },
        },
      ]
    );
  };

  return (
    <View style={styles.root}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* PROFILE CARD */}
        <View style={styles.profileCard}>
          <TouchableOpacity
            onPress={openCamera}
            onLongPress={openGallery}
            activeOpacity={0.8}
          >
            <Image source={{ uri: profilePhoto }} style={styles.profileAvatar} />
          </TouchableOpacity>

          <Text style={styles.profileName}>Sajan Kumar</Text>
          <Text style={styles.profileSub}>Premium Member</Text>
        </View>

        {/* INCOMING REQUEST */}
        <Text style={styles.sectionTitle}>Incoming Request</Text>

        <View style={styles.card}>
          <View style={styles.row}>
            <Image
              source={{ uri: 'https://i.pravatar.cc/100' }}
              style={styles.avatar}
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>Richard Abhiana</Text>
              <Text style={styles.sub}>Virginia</Text>
            </View>

            <TouchableOpacity style={styles.viewBtn}>
              <Text style={styles.viewText}>View</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ORDER ITEMS */}
        <View style={styles.card}>
          {[
            { name: 'Strawberry Cake', qty: 2 },
            { name: 'Red Velvet Cupcakes', qty: 2 },
            { name: 'Rice Crispy Cake Pops', qty: 2 },
          ].map((item, i) => (
            <View key={i} style={styles.itemRow}>
              <Text style={styles.itemName}>{item.name}</Text>
              <View style={styles.qty}>
                <Text style={styles.qtyText}>{item.qty}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* INFO */}
        <View style={styles.card}>
          <View style={styles.infoRow}>
            <Text style={styles.infoIcon}>📅</Text>
            <Text style={styles.infoText}>January 21, 2023</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoIcon}>⏰</Text>
            <Text style={styles.infoText}>4:00 PM</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoIcon}>📍</Text>
            <Text style={styles.infoText}>
              Apartment #17, 255 Main St. NYC.
            </Text>
          </View>
        </View>

        {/* TOTAL */}
        <View style={styles.totalCard}>
          <Text style={styles.totalLabel}>Estimated Total</Text>
          <Text style={styles.totalPrice}>$275</Text>
        </View>

        {/* ACTION BUTTONS */}
        <TouchableOpacity style={styles.acceptBtn}>
          <Text style={styles.actionText}>Accept</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.declineBtn}>
          <Text style={styles.actionText}>Decline</Text>
        </TouchableOpacity>

        {/* LOGOUT BUTTON */}
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F8FAFC' },

  header: {
    backgroundColor: '#10B981',
    paddingTop: 60,
    paddingBottom: 18,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomLeftRadius: 26,
    borderBottomRightRadius: 26,
  },
  back: { color: '#fff', fontSize: 22, marginRight: 10 },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: '700' },

  profileCard: {
    backgroundColor: '#fff',
    margin: 16,
    borderRadius: 20,
    alignItems: 'center',
    padding: 20,
  },
  profileAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10,
  },
  profileName: { fontSize: 16, fontWeight: '700' },
  profileSub: { fontSize: 12, color: '#6B7280' },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginHorizontal: 16,
    marginTop: 10,
  },

  card: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 14,
    borderRadius: 18,
    padding: 16,
  },

  row: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 44, height: 44, borderRadius: 22, marginRight: 12 },
  name: { fontSize: 14, fontWeight: '700' },
  sub: { fontSize: 12, color: '#6B7280' },

  viewBtn: {
    backgroundColor: '#10B981',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 12,
  },
  viewText: { color: '#fff', fontSize: 12, fontWeight: '600' },

  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  itemName: { fontSize: 13, color: '#111827' },
  qty: {
    backgroundColor: '#E5E7EB',
    width: 26,
    height: 26,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyText: { fontSize: 12, fontWeight: '600' },

  infoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  infoIcon: { fontSize: 16, marginRight: 10 },
  infoText: { fontSize: 13, color: '#374151', flex: 1 },

  totalCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 14,
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  totalLabel: { fontSize: 14, fontWeight: '600' },
  totalPrice: { fontSize: 16, fontWeight: '700' },

  acceptBtn: {
    backgroundColor: '#10B981',
    marginHorizontal: 16,
    marginTop: 18,
    paddingVertical: 14,
    borderRadius: 18,
    alignItems: 'center',
  },
  declineBtn: {
    backgroundColor: '#EF4444',
    marginHorizontal: 16,
    marginTop: 12,
    paddingVertical: 14,
    borderRadius: 18,
    alignItems: 'center',
  },

  logoutBtn: {
    backgroundColor: '#111827',
    marginHorizontal: 16,
    marginTop: 24,
    paddingVertical: 14,
    borderRadius: 18,
    alignItems: 'center',
  },
  logoutText: { color: '#fff', fontSize: 16, fontWeight: '700' },

  actionText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
