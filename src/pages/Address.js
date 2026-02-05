import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity
} from "react-native";

export default function Address({ navigation, route }) {
  const { product } = route.params; // from ProductDetail.js
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const handleProceed = () => {
    if (!name || !phone || !address) {
      alert("Please fill all fields!");
      return;
    }

    // Navigate to Order.js with all details
    navigation.navigate("Order", { product, name, phone, address });
  };

  return (
    <LinearGradient
      colors={["#141e30", "#243b55"]}
      style={styles.container}
    >
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll}>
          <Text style={styles.heading}>Enter Your Details</Text>

          <TextInput
            placeholder="Full Name"
            placeholderTextColor="#cfd9df"
            value={name}
            onChangeText={setName}
            style={styles.input}
          />

          <TextInput
            placeholder="Phone Number"
            placeholderTextColor="#cfd9df"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            style={styles.input}
          />

          <TextInput
            placeholder="Address"
            placeholderTextColor="#cfd9df"
            value={address}
            onChangeText={setAddress}
            multiline
            style={[styles.input, { height: 100 }]}
          />

          <TouchableOpacity
            activeOpacity={0.9}
            style={styles.proceedBtn}
            onPress={handleProceed}
          >
            <LinearGradient
              colors={["#22d3ee", "#6366f1", "#f43f5e"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.gradientBtn}
            >
              <Text style={styles.proceedText}>Proceed</Text>
            </LinearGradient>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: {
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  heading: {
    fontSize: 26,
    fontWeight: "800",
    color: "#fff",
    marginBottom: 24,
  },
  input: {
    width: "90%",
    backgroundColor: "rgba(255,255,255,0.1)",
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 20,
    color: "#fff",
    fontSize: 16,
    marginBottom: 16,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.25,
        shadowRadius: 12,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  proceedBtn: {
    width: "80%",
    borderRadius: 30,
    marginTop: 20,
    ...Platform.select({
      ios: { shadowColor: "#fff", shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.25, shadowRadius: 12 },
      android: { elevation: 8 },
    }),
  },
  gradientBtn: {
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
  },
  proceedText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 18,
  },
});
