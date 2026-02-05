import { LinearGradient } from "expo-linear-gradient";
import { Image, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ProductDetail({ route, navigation }) {
  const { product } = route.params;

  const handleBuyNow = () => {
    navigation.navigate('Address', { product });
  };

  return (
    <LinearGradient
      colors={["#0f2027", "#203a43", "#2c5364"]}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        
        {/* Product Image */}
        <View style={styles.imageWrapper}>
          <Image source={{ uri: product.image }} style={styles.image} />
        </View>

        {/* Product Info */}
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.title}>{product.title}</Text>
        <Text style={styles.price}>₹{product.price}</Text>
        <Text style={styles.desc}>{product.description}</Text>

        {/* Order Now Button */}
        <TouchableOpacity activeOpacity={0.9} style={styles.buyBtn} onPress={handleBuyNow}>
          <LinearGradient
            colors={["#22d3ee", "#6366f1", "#f43f5e"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.buyGradient}
          >
            <Text style={styles.buyText}>Order Now</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Go Back Button */}
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>Go Back</Text>
        </TouchableOpacity>

      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: 20, alignItems: "center" },

  imageWrapper: {
    borderRadius: 20,
    marginBottom: 20,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.25,
        shadowRadius: 25,
      },
      android: {
        elevation: 12,
      },
    }),
  },
  image: { width: 280, height: 280, borderRadius: 20 },

  name: { color: "#fff", fontSize: 26, fontWeight: "800", marginBottom: 4 },
  title: { color: "#cfd9df", fontSize: 18, marginBottom: 8 },
  price: { color: "#22d3ee", fontSize: 22, fontWeight: "700", marginBottom: 16 },
  desc: { color: "#fff", fontSize: 16, textAlign: "center", marginBottom: 28, lineHeight: 22 },

  buyBtn: {
    width: "80%",
    borderRadius: 30,
    marginBottom: 16,
    ...Platform.select({
      ios: {
        shadowColor: "#22d3ee",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.45,
        shadowRadius: 15,
      },
      android: {
        elevation: 10,
      },
    }),
  },
  buyGradient: {
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
  },
  buyText: { color: "#fff", fontWeight: "800", fontSize: 18, letterSpacing: 0.5 },

  backBtn: {
    borderWidth: 1,
    borderColor: "#fff",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 30,
    marginBottom: 40,
    ...Platform.select({
      ios: {
        shadowColor: "#fff",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.25,
        shadowRadius: 12,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  backText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
