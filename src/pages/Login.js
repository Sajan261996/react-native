import { MeshDistortMaterial, OrbitControls, Sphere } from '@react-three/drei/native';
import { Canvas } from '@react-three/fiber/native';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import ImageBall from "../components/ImageBall";

const COLORS = {
  background: '#FFF1E6',
  card: '#FFFFFF',
  primary: '#F97316',
  textDark: '#3B2F2F',
  textLight: '#8A6F5A',
  border: '#FDBA74',
};

export default function Login({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = () => {
    const dummyEmail = 'test@gmail.com';
    const dummyPassword = '123456';
    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password');
      return;
    }
    if (email === dummyEmail && password === dummyPassword) {
      navigation.navigate('OTP', { email });
    } else {
      Alert.alert('Invalid Credentials', 'Email or password is incorrect');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        {/* 3D Animated Header */}
        <View style={{ height: 200 }}>
          <Canvas>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} />
            <Sphere args={[1, 64, 64]} scale={1.5}>
              <MeshDistortMaterial color={COLORS.primary} attach="material" distort={0.4} speed={2} />
            </Sphere>
            <OrbitControls enableZoom={false} />
            <ambientLight intensity={0.6} />
            <directionalLight position={[3, 3, 3]} />
            <ImageBall />
          </Canvas>
        </View>

        <View style={styles.form}>
          <Text style={styles.welcome}>Welcome Back</Text>
          <Text style={styles.subtitle}>Please sign in to continue.</Text>

          <TextInput
            placeholder="Enter your email here"
            placeholderTextColor="#A1A1A1"
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />

          <View style={styles.passwordWrapper}>
            <TextInput
              placeholder="Enter your password"
              placeholderTextColor="#A1A1A1"
              style={styles.innerInput}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
              <Icon name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={22} color={COLORS.primary} />
            </TouchableOpacity>
          </View>

          <View style={styles.row}>
            <TouchableOpacity onPress={() => setRememberMe(!rememberMe)} style={styles.checkboxContainer}>
              <View style={[styles.checkbox, rememberMe && { backgroundColor: COLORS.primary }]}>
                {rememberMe && <Icon name="checkmark" size={12} color="#FFF" />}
              </View>
              <Text style={styles.remember}>Remember me</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('ForgetPassword')}>
              <Text style={styles.forgot}>Forgot password?</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
            <Text style={styles.loginText}>Login</Text>
            {/* Optional: Add a Lottie animation on press */}
            {/* <LottieView source={require('../assets/loading.json')} autoPlay loop style={{ width: 40, height: 40 }} /> */}
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
            <Text style={styles.signupLink}>
              Don’t have an account? <Text style={styles.registerText}>Register here</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.primary },
  form: {
    flex: 1,
    backgroundColor: COLORS.background,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 20,
  },
  welcome: { fontSize: 24, fontWeight: '700', color: COLORS.textDark, marginTop: 10, marginBottom: 4 },
  subtitle: { fontSize: 15, color: COLORS.textLight, marginBottom: 30 },
  input: {
    backgroundColor: '#FFF',
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 15,
    paddingVertical: 15,
    paddingHorizontal: 16,
    fontSize: 15,
    marginBottom: 20,
    color: COLORS.textDark,
  },
  passwordWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 15,
    marginBottom: 20,
  },
  innerInput: { flex: 1, paddingVertical: 15, paddingHorizontal: 16, fontSize: 15, color: COLORS.textDark },
  eyeIcon: { paddingHorizontal: 15 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 },
  checkboxContainer: { flexDirection: 'row', alignItems: 'center' },
  checkbox: { width: 20, height: 20, borderWidth: 1.5, borderColor: COLORS.primary, borderRadius: 6, marginRight: 8, justifyContent: 'center', alignItems: 'center' },
  remember: { fontSize: 14, color: COLORS.textDark },
  forgot: { fontSize: 14, color: COLORS.primary, fontWeight: '600' },
  loginBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 18,
    borderRadius: 15,
    marginBottom: 25,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  loginText: { color: '#FFFFFF', textAlign: 'center', fontSize: 18, fontWeight: '700' },
  signupLink: { textAlign: 'center', fontSize: 15, color: COLORS.textLight },
  registerText: { fontWeight: 'bold', color: COLORS.primary },
});
