import { LinearGradient } from "expo-linear-gradient";
import { useMemo, useState } from "react";
import {
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { useStore } from "../store/userStore";

/* =========================
   DUMMY DATA
========================= */
const SALON_SHOPS = [
  {
    id: "s1",
    name: "Urban Salon",
    title: "Hair & Styling",
    price: "₹499",
    rating: 4.5,
    description: "Professional hair styling and grooming services.",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e",
  },
  {
    id: "s2",
    name: "Relax Spa",
    title: "Body Massage",
    price: "₹1299",
    rating: 4.6,
    description: "Relaxing full body massage therapy.",
    image: "https://images.unsplash.com/photo-1556228720-421b7c3b1d53",
  },
];

const BEAUTY_PRODUCTS = [
  { id: "b1", name: "Glow Serum", title: "Skin Care", price: "₹899", rating: 4.8, description: "Premium skin glow serum.", image: "https://images.unsplash.com/photo-1600334129128-685c5582fd35" },
  { id: "b2", name: "Hair Spa Oil", title: "Hair Care", price: "₹399", rating: 4.4, description: "Nourishing hair spa oil.", image: "https://images.unsplash.com/photo-1595475038784-bbe439ff41e6" },
  { id: "b3", name: "Face Mask", title: "Skin Care", price: "₹499", rating: 4.5, description: "Hydrating face mask.", image: "https://images.unsplash.com/photo-1588776814546-5fbeaa68d3c6" },
  { id: "b4", name: "Lip Balm", title: "Lip Care", price: "₹199", rating: 4.2, description: "Soft and nourishing lip balm.", image: "https://images.unsplash.com/photo-1610078128024-df85d5fbe5f8" },
  { id: "b5", name: "Eye Cream", title: "Skin Care", price: "₹799", rating: 4.6, description: "Reduces puffiness and dark circles.", image: "https://images.unsplash.com/photo-1611095564980-8c5a7d9c5c1b" },
  { id: "b6", name: "Body Lotion", title: "Skin Care", price: "₹699", rating: 4.3, description: "Smooth and soft skin lotion.", image: "https://images.unsplash.com/photo-1611095564975-9f34fbb2b2a1" },
  { id: "b7", name: "Shampoo", title: "Hair Care", price: "₹499", rating: 4.4, description: "Strengthens hair roots.", image: "https://images.unsplash.com/photo-1611095564978-c0d1bc9d0bcb" },
  { id: "b8", name: "Nail Polish", title: "Nail Care", price: "₹299", rating: 4.5, description: "Bright and long-lasting nail polish.", image: "https://images.unsplash.com/photo-1611095564982-8ac2e08e2dc5" },
];

export default function Home({ navigation }) {
  const [search, setSearch] = useState("");

  const isAuthenticated = useStore(state => state.isAuthenticated);
  const user = useStore(state => state.user);

  const handleProtectedNavigation = (routeName, params) => {
    if (!isAuthenticated) {
      navigation.navigate("Login");
      return;
    }
    navigation.navigate(routeName, params);
  };

  const filteredSalon = useMemo(() => {
    const q = search.toLowerCase();
    return SALON_SHOPS.filter(
      item =>
        item.name.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q)
    );
  }, [search]);

  const filteredBeauty = useMemo(() => {
    const q = search.toLowerCase();
    return BEAUTY_PRODUCTS.filter(
      item =>
        item.name.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q)
    );
  }, [search]);

  const renderCard = (item, type) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.cardImage} />
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{item.name}</Text>
        <Text style={styles.cardSubtitle}>{item.title}</Text>
        <Text style={styles.cardDesc} numberOfLines={2}>
          {item.description}
        </Text>
        <View style={styles.cardFooter}>
          <Text style={styles.cardPrice}>{item.price}</Text>
          <Text style={styles.cardRating}>⭐ {item.rating}</Text>
        </View>
        <TouchableOpacity
          style={[
            styles.actionBtn,
            type === "salon" ? styles.bookBtn : styles.buyBtn,
          ]}
          onPress={() =>
            type === "salon"
              ? handleProtectedNavigation("ShopDetail", { shop: item })
              : handleProtectedNavigation("ProductDetail", { product: item })
          }
        >
          <Text style={styles.actionText}>
            {type === "salon" ? "Book Now" : "Buy Now"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <LinearGradient colors={["#141e30", "#243b55"]} style={styles.gradient}>
      <SafeAreaView style={styles.safe}>
        <KeyboardAvoidingView
          style={styles.container}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          {/* HEADER */}
          <View style={styles.headerRow}>
            {isAuthenticated ? (
              <Text style={styles.username}>
                Hi, {user?.name || user?.email || "User"}
              </Text>
            ) : (
              <View />
            )}

            {!isAuthenticated ? (
              <TouchableOpacity
                style={styles.authBtn}
                onPress={() => navigation.navigate("Login")}
              >
                <Text style={styles.authText}>Login</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={styles.authBtn}
                onPress={() => navigation.navigate("Profile")}
              >
                <Text style={styles.authText}>Profile</Text>
              </TouchableOpacity>
            )}
          </View>

          <TextInput
            placeholder="Search salons & beauty products..."
            placeholderTextColor="#cfd9df"
            value={search}
            onChangeText={setSearch}
            style={styles.search}
          />

          <Text style={styles.sectionTitle}>💇 Salon Services</Text>
          <FlatList
            data={filteredSalon}
            horizontal
            keyExtractor={item => item.id}
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => renderCard(item, "salon")}
          />

          <Text style={styles.sectionTitle}>💄 Beauty Products</Text>
          <FlatList
            data={filteredBeauty}
            horizontal
            keyExtractor={item => item.id}
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => renderCard(item, "beauty")}
          />
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

/* =========================
   STYLES (UNCHANGED)
========================= */
const styles = StyleSheet.create({
  gradient: { flex: 1 },
  safe: { flex: 1 },
  container: { flex: 1, paddingHorizontal: 16 },

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 16,
  },
  username: { color: "#fff", fontSize: 20, fontWeight: "700" },
  authBtn: {
    backgroundColor: "#ff9f1c",
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
  },
  authText: { color: "#141e30", fontWeight: "700" },

  search: {
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 16,
    padding: 14,
    fontSize: 16,
    color: "#fff",
    marginBottom: 20,
  },

  sectionTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    marginVertical: 10,
  },

  card: {
    width: 200,
    marginRight: 16,
    borderRadius: 16,
    backgroundColor: "#1e2c43",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
    overflow: "hidden",
  },
  cardImage: { width: "100%", height: 120 },
  cardContent: { padding: 12 },
  cardTitle: { color: "#fff", fontWeight: "700", fontSize: 16 },
  cardSubtitle: { color: "#cfd9df", fontSize: 14, marginVertical: 2 },
  cardDesc: { color: "#cfd9df", fontSize: 12, marginBottom: 6 },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  cardPrice: { color: "#ff9f1c", fontWeight: "700" },
  cardRating: { color: "#ffd700", fontWeight: "700" },

  actionBtn: {
    marginTop: 6,
    paddingVertical: 8,
    borderRadius: 14,
    alignItems: "center",
  },
  bookBtn: { backgroundColor: "#ff6b6b" },
  buyBtn: { backgroundColor: "#1dd1a1" },
  actionText: { color: "#fff", fontWeight: "700" },
});
