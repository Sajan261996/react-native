import { View, Text, TouchableOpacity } from 'react-native';

export default function Location({ navigation }) {
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Location Permission Screen</Text>

      <TouchableOpacity
        onPress={() => navigation.replace('ServiceType')}
        style={{ padding: 15, backgroundColor: '#000', marginTop: 20 }}
      >
        <Text style={{ color: '#fff' }}>Allow Location</Text>
      </TouchableOpacity>

      <Text style={{ marginTop: 10 }}>Skip (change later)</Text>
    </View>
  );
}
