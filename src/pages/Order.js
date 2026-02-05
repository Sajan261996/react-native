import { LinearGradient } from "expo-linear-gradient";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Order({ route, navigation }) {
  const { product, name, phone, address } = route.params;

  const handleConfirmOrder = () => {
    // Navigate to Payment.js and pass all order details
    navigation.navigate("Payment", { product, name, phone, address });
  };

  return (
    <LinearGradient
      colors={["#0f2027", "#203a43", "#2c5364"]}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.heading}>Confirm Your Booking</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Product / Service</Text>
          <Text style={styles.value}>{product.name}</Text>

          <Text style={styles.label}>Name</Text>
          <Text style={styles.value}>{name}</Text>

          <Text style={styles.label}>Phone</Text>
          <Text style={styles.value}>{phone}</Text>

          <Text style={styles.label}>Address</Text>
          <Text style={styles.value}>{address}</Text>

          <Text style={styles.label}>Price</Text>
          <Text style={styles.price}>₹{product.price}</Text>
        </View>

        <TouchableOpacity style={styles.confirmBtn} onPress={handleConfirmOrder}>
          <LinearGradient
            colors={["#22d3ee", "#6366f1", "#f43f5e"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.gradientBtn}
          >
            <Text style={styles.confirmText}>Confirm Booking</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: 20, alignItems: "center" },
  heading: { fontSize: 26, fontWeight: "800", color: "#fff", marginBottom: 24 },
  card: {
    width: "90%",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 20,
    padding: 20,
    marginBottom: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
  },
  label: { color: "#cfd9df", fontSize: 14, marginTop: 12 },
  value: { color: "#fff", fontSize: 18, fontWeight: "700", marginTop: 4 },
  price: { color: "#22d3ee", fontSize: 20, fontWeight: "800", marginTop: 4 },
  confirmBtn: { width: "80%", borderRadius: 30 },
  gradientBtn: { paddingVertical: 16, borderRadius: 30, alignItems: "center" },
  confirmText: { color: "#fff", fontSize: 18, fontWeight: "800" },
});
