import { useNavigation } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import {
  Alert,
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function ShopCard({ shop }) {
  const navigation = useNavigation();
  const [userImage, setUserImage] = useState(null);

  // 📸 Open camera on image click
  const openCamera = async () => {
    if (Platform.OS !== 'web') {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Permission required',
          'Camera permission is needed to take a photo.'
        );
        return;
      }
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets?.length > 0) {
      setUserImage(result.assets[0].uri);
    }
  };

  // 👉 Navigate to detail screen
  const navigateToDetail = () => {
    navigation.navigate('ShopDetail', {
      shop,
      userImage,
    });
  };

  return (
    <View style={styles.card}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.shopName}>{shop.name}</Text>
        <View style={styles.headerIcons}>
          <Text style={styles.icon}>♡</Text>
          <Text style={styles.icon}>🛒</Text>
        </View>
      </View>

      {/* IMAGE (tap to open camera) */}
      <TouchableOpacity
        style={styles.imageWrapper}
        activeOpacity={0.85}
        onPress={openCamera}
      >
        <Image
          source={{ uri: userImage || shop.image }}
          style={styles.image}
        />
      </TouchableOpacity>

      {/* INFO */}
      <Text style={styles.title}>{shop.title}</Text>

      <View style={styles.priceRow}>
        <Text style={styles.price}>{shop.price}</Text>
        <Text style={styles.rating}>⭐ {shop.rating}</Text>
      </View>

      <Text style={styles.desc} numberOfLines={2}>
        {shop.description}
      </Text>

      {/* FOOTER */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.bookBtn} onPress={navigateToDetail}>
          <Text style={styles.bookText}>Book Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#0FB9B1',
    borderRadius: 28,
    padding: 18,
    marginBottom: 22,
    shadowColor: '#0FB9B1',
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  shopName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#ECFEFF',
  },

  headerIcons: {
    flexDirection: 'row',
    gap: 12,
  },

  icon: {
    fontSize: 16,
    color: '#ECFEFF',
  },

  imageWrapper: {
    alignItems: 'center',
    marginVertical: 16,
  },

  image: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#E5E7EB',
    borderWidth: 4,
    borderColor: '#ECFEFF',
  },

  title: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
  },

  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },

  price: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ECFEFF',
  },

  rating: {
    fontSize: 14,
    color: '#ECFEFF',
  },

  desc: {
    fontSize: 13,
    color: '#D1FAF5',
    marginTop: 8,
    lineHeight: 18,
  },

  footer: {
    marginTop: 16,
  },

  bookBtn: {
    backgroundColor: '#FF8A4C',
    height: 42,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },

  bookText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 14,
  },
});
