import { Canvas } from '@react-three/fiber/native'; // Added Canvas
import { Suspense, useState } from 'react'; // Added Suspense
import {
  Dimensions,
  Image,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import ImageBall from '../components/ImageBall'; // Import your component

const { width, height } = Dimensions.get('window');

const COLORS = {
  background: '#FFF1E6',
  card: '#FFFFFF',
  primary: '#F97316',
  textDark: '#3B2F2F',
  textLight: '#8A6F5A',
  border: '#FDBA74',
};

export default function ForgotPassword({ navigation }) {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [password, setPassword] = useState('');
  const [rePassword, setRePassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showRePassword, setShowRePassword] = useState(false);

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else {
      navigation.goBack();
    }
  };

  const handleOtpChange = (text, index) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        {/* 🔵 3D ANIMATED IMAGE BALL SECTION */}
        <View style={styles.canvasWrapper}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
            <Icon name="arrow-back" size={28} color="#fff" />
          </TouchableOpacity>
          
          <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
            <ambientLight intensity={1.2} />
            <pointLight position={[10, 10, 10]} intensity={1.5} />
            <directionalLight position={[3, 3, 3]} intensity={1.0} />
            
            <Suspense fallback={null}>
              <ImageBall />
            </Suspense>
          </Canvas>
        </View>

        <View style={styles.headerTextSection}>
          <Text style={styles.heading}>Forgot Password</Text>
          <Text style={styles.subHeading}>Step {step} of 3</Text>
        </View>

        <View style={styles.card}>
          <ScrollView contentContainerStyle={{ alignItems: 'center' }} showsVerticalScrollIndicator={false}>
            {/* If you want to keep the static image, keep this. 
                Otherwise, you can remove it since you have the 3D ball now. */}
            <Image
              source={require('../../assets/forget.png')}
              style={styles.image}
            />

            {step === 1 && (
              <>
                <Text style={styles.label}>Enter your registered email to receive an OTP code.</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Email Address"
                  placeholderTextColor="#A1A1A1"
                  keyboardType="email-address"
                  value={email}
                  onChangeText={setEmail}
                />
              </>
            )}

            {step === 2 && (
              <>
                <Text style={styles.label}>Enter the 4-digit code sent to your email.</Text>
                <View style={styles.otpContainer}>
                  {otp.map((v, i) => (
                    <TextInput
                      key={i}
                      style={styles.otpInput}
                      keyboardType="number-pad"
                      maxLength={1}
                      value={v}
                      onChangeText={text => handleOtpChange(text, i)}
                    />
                  ))}
                </View>
              </>
            )}

            {step === 3 && (
              <>
                <Text style={styles.label}>Create a strong new password for your account.</Text>
                <View style={styles.passwordWrapper}>
                  <TextInput
                    style={styles.innerInput}
                    placeholder="New Password"
                    placeholderTextColor="#A1A1A1"
                    secureTextEntry={!showPassword}
                    value={password}
                    onChangeText={setPassword}
                  />
                  <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
                    <Icon name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={22} color={COLORS.primary} />
                  </TouchableOpacity>
                </View>

                <View style={styles.passwordWrapper}>
                  <TextInput
                    style={styles.innerInput}
                    placeholder="Confirm New Password"
                    placeholderTextColor="#A1A1A1"
                    secureTextEntry={!showRePassword}
                    value={rePassword}
                    onChangeText={setRePassword}
                  />
                  <TouchableOpacity onPress={() => setShowRePassword(!showRePassword)} style={styles.eyeIcon}>
                    <Icon name={showRePassword ? 'eye-off-outline' : 'eye-outline'} size={22} color={COLORS.primary} />
                  </TouchableOpacity>
                </View>
              </>
            )}

            <TouchableOpacity style={styles.primaryBtn} onPress={handleNext}>
              <Text style={styles.primaryText}>{step < 3 ? 'Continue' : 'Reset Password'}</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.primary },
  
  /* 🔵 Canvas Styles */
  canvasWrapper: { 
    height: 120, // Slightly smaller than login to fit the steps
    backgroundColor: COLORS.primary,
    position: 'relative'
  },
  back: { 
    position: 'absolute', 
    top: 20, 
    left: 20, 
    zIndex: 10 // Ensure back button is above the 3D ball
  },
  headerTextSection: {
    paddingHorizontal: 25,
    paddingBottom: 20,
  },
  heading: { color: '#fff', fontSize: 26, fontWeight: '800' },
  subHeading: { color: '#FFE4D6', fontSize: 14, marginTop: 4 },
  
  card: { 
    flex: 1, 
    backgroundColor: COLORS.background, 
    borderTopLeftRadius: 40, 
    borderTopRightRadius: 40, 
    padding: 25,
    elevation: 20,
  },
  image: { width: width * 0.4, height: height * 0.12, resizeMode: 'contain', marginBottom: 20 },
  label: { fontSize: 15, color: COLORS.textLight, textAlign: 'center', marginBottom: 25 },
  input: { 
    backgroundColor: '#FFF',
    borderWidth: 1.5, 
    borderColor: COLORS.border, 
    borderRadius: 15, 
    padding: 15, 
    width: '100%', 
    marginBottom: 20,
    color: COLORS.textDark 
  },
  passwordWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 15,
    marginBottom: 20,
    width: '100%'
  },
  innerInput: { flex: 1, padding: 15, fontSize: 15, color: COLORS.textDark },
  eyeIcon: { paddingHorizontal: 15 },
  primaryBtn: { 
    backgroundColor: COLORS.primary, 
    paddingVertical: 18, 
    borderRadius: 15, 
    marginTop: 10, 
    width: '100%',
    elevation: 5,
  },
  primaryText: { color: '#fff', textAlign: 'center', fontWeight: '700', fontSize: 17 },
  otpContainer: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginBottom: 30 },
  otpInput: { 
    backgroundColor: '#FFF',
    borderWidth: 1.5, 
    borderColor: COLORS.border, 
    borderRadius: 12, 
    width: '22%', 
    height: 60,
    textAlign: 'center', 
    fontSize: 22, 
    fontWeight: 'bold',
    color: COLORS.primary 
  }
});