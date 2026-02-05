import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function Payment({ route, navigation }) {
  const { product, totalPrice } = route.params; // Receive product/order details

  const [selectedMethod, setSelectedMethod] = useState("Card");

  const paymentMethods = ["Card", "UPI", "Wallet", "Net Banking"];

  const handlePayNow = () => {
    alert(`Payment successful for ${product.name}!`);
    navigation.navigate("Order", { product, totalPrice });
  };

  return (
    <LinearGradient
      colors={["#0f2027", "#203a43", "#2c5364"]}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>Payment</Text>

        {/* Order Summary */}
        <View style={styles.card}>
          <Text style={styles.label}>Product</Text>
          <Text style={styles.value}>{product.name}</Text>

          <Text style={styles.label}>Price</Text>
          <Text style={styles.value}>₹{totalPrice || product.price}</Text>

          <Text style={styles.label}>Payment Method</Text>
          <View style={styles.methods}>
            {paymentMethods.map((method) => {
              const active = selectedMethod === method;
              return (
                <TouchableOpacity
                  key={method}
                  style={[styles.methodBtn, active && styles.methodActive]}
                  onPress={() => setSelectedMethod(method)}
                >
                  <Text style={[styles.methodText, active && styles.activeText]}>
                    {method}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Pay Now Button */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={handlePayNow}
          style={styles.payBtnWrapper}
        >
          <LinearGradient
            colors={["#22d3ee", "#6366f1", "#f43f5e"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.payBtn}
          >
            <Text style={styles.payText}>Pay Now</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: 20, alignItems: "center" },

  heading: { fontSize: 28, fontWeight: "900", color: "#fff", marginBottom: 20 },

  card: {
    width: "100%",
    backgroundColor: "#1f2937",
    borderRadius: 20,
    padding: 20,
    marginBottom: 30,

    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.25,
        shadowRadius: 20,
      },
      android: { elevation: 8 },
    }),
  },

  label: { fontSize: 14, color: "#9CA3AF", marginTop: 10 },
  value: { fontSize: 18, fontWeight: "700", color: "#fff", marginTop: 4 },

  methods: { flexDirection: "row", flexWrap: "wrap", marginTop: 12 },

  methodBtn: {
    backgroundColor: "#374151",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    margin: 6,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
      },
      android: { elevation: 5 },
    }),
  },
  methodActive: { backgroundColor: "#6366f1" },
  methodText: { color: "#fff", fontWeight: "700" },
  activeText: { color: "#fff" },

  payBtnWrapper: {
    width: "80%",
    borderRadius: 30,
    ...Platform.select({
      ios: { shadowColor: "#22d3ee", shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.45, shadowRadius: 15 },
      android: { elevation: 10 },
    }),
  },
  payBtn: { paddingVertical: 16, borderRadius: 30, alignItems: "center" },
  payText: { color: "#fff", fontWeight: "900", fontSize: 18, letterSpacing: 0.5 },
});
