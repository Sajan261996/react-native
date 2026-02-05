import { Canvas } from '@react-three/fiber/native';
import { Suspense } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import ImageBall from '../components/ImageBall';
import { useStore } from '../store/userStore';

const COLORS = {
  background: '#FFF1E6',
  primary: '#F97316',
  textDark: '#3B2F2F',
  textLight: '#8A6F5A',
  border: '#FDBA74',
};

export default function SignupScreen({ navigation }) {
  const login = useStore(state => state.login);

  const handleSignup = () => {
    login({ id: '1', name: 'User', email: 'test@test.com' });
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          
          {/* 🔵 3D CANVAS SECTION */}
          <View style={styles.canvasWrapper}>
            {/* Added camera prop to fix visibility */}
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
              <ambientLight intensity={1.2} />
              <pointLight position={[10, 10, 10]} intensity={1.5} />
              <directionalLight position={[3, 3, 3]} intensity={1.0} />
              
              <Suspense fallback={null}>
                <ImageBall />
              </Suspense>
            </Canvas>
          </View>

          {/* HEADER */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Create Account</Text>
            <Text style={styles.headerSubtitle}>Join us and start your journey</Text>
          </View>

          {/* FORM */}
          <View style={styles.form}>
            <Input placeholder="First Name" />
            <Input placeholder="Last Name" />
            <Input placeholder="Email Address" keyboardType="email-address" />
            <Input placeholder="Phone Number" keyboardType="phone-pad" />
            <Input placeholder="Password" secureTextEntry />
            
            <TouchableOpacity style={styles.signupBtn} onPress={handleSignup}>
              <Text style={styles.signupText}>Sign Up</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.loginText}>
                Already have an account? <Text style={styles.loginLink}>Login</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const Input = (props) => (
  <TextInput {...props} placeholderTextColor="#94A3B8" style={styles.input} />
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.primary },
  scroll: { flexGrow: 1 },
  canvasWrapper: { height: 120, backgroundColor: COLORS.primary },
  header: { paddingHorizontal: 24, paddingBottom: 16 },
  headerTitle: { color: '#FFFFFF', fontSize: 28, fontWeight: '800' },
  headerSubtitle: { color: '#FFE4D6', fontSize: 15, marginTop: 6 },
  form: { 
    flex: 1, 
    backgroundColor: COLORS.background, 
    borderTopLeftRadius: 35, 
    borderTopRightRadius: 35, 
    padding: 24, 
    elevation: 15 
  },
  input: { 
    backgroundColor: '#FFFFFF', 
    borderWidth: 1.5, 
    borderColor: COLORS.border, 
    borderRadius: 14, 
    padding: 15, 
    marginBottom: 14, 
    color: COLORS.textDark 
  },
  signupBtn: { 
    backgroundColor: COLORS.primary, 
    padding: 18, 
    borderRadius: 16, 
    marginTop: 10, 
    elevation: 8 
  },
  signupText: { color: '#FFFFFF', textAlign: 'center', fontSize: 17, fontWeight: '700' },
  loginText: { textAlign: 'center', fontSize: 14, color: COLORS.textLight, marginTop: 20 },
  loginLink: { color: COLORS.primary, fontWeight: '700' },
});