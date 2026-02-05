import { useNavigation } from '@react-navigation/native';
import { useRef, useState } from 'react';
import {
  Alert,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { useStore } from '../store/userStore';

export default function OTP({ route }) {
  const { email } = route.params || {};
  const navigation = useNavigation();

  const login = useStore(state => state.login);
  const redirectAfterLogin = useStore(state => state.redirectAfterLogin);
  const setRedirectAfterLogin = useStore(state => state.setRedirectAfterLogin);

  const [otp, setOtp] = useState(['', '', '', '']);
  const inputs = useRef([]);

  const handleChange = (text, index) => {
    if (!/^\d?$/.test(text)) return;

    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < 3) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleVerify = () => {
    if (otp.join('') === '1234') {
      login({ email });

      // ✅ MOVE TO NEXT PAGE
      if (redirectAfterLogin) {
        navigation.replace(
          redirectAfterLogin.routeName,
          redirectAfterLogin.params
        );
        setRedirectAfterLogin(null);
      } else {
        navigation.replace('Home');
      }
    } else {
      Alert.alert('Invalid OTP', 'Wrong verification code');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Verification Code</Text>
        <Text style={styles.subtitle}>
          We sent a 4-digit code to your email
        </Text>
      </View>

      <View style={styles.card}>
        <Image
          source={require('../../assets/mailbox.png')}
          style={styles.image}
        />

        <View style={styles.otpRow}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={ref => (inputs.current[index] = ref)}
              style={[
                styles.otpBox,
                digit && styles.otpActive,
              ]}
              keyboardType="number-pad"
              maxLength={1}
              value={digit}
              onChangeText={text => handleChange(text, index)}
            />
          ))}
        </View>

        <TouchableOpacity
          activeOpacity={0.9}
          style={styles.button}
          onPress={handleVerify}
        >
          <Text style={styles.buttonText}>Verify & Continue</Text>
        </TouchableOpacity>

        <Text style={styles.resend}>
          Didn’t get the code?{' '}
          <Text style={styles.resendLink}>Resend</Text>
        </Text>
      </View>
    </SafeAreaView>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#312E81', // deep indigo (web premium feel)
  },

  /* HEADER */
  header: {
    paddingTop: 90,
    paddingHorizontal: 24,
    marginBottom: 40,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: '#C7D2FE',
  },

  /* GLASS CARD */
  card: {
    flex: 1,
    marginHorizontal: 16,
    padding: 26,
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,

    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',

    alignItems: 'center',

    shadowColor: '#000',
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.35,
    shadowRadius: 25,
    elevation: 18,
  },

  image: {
    width: 150,
    height: 120,
    resizeMode: 'contain',
    marginBottom: 32,
  },

  /* OTP */
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '85%',
    marginBottom: 40,
  },

  otpBox: {
    width: 58,
    height: 58,
    borderRadius: 18,

    backgroundColor: 'rgba(255,255,255,0.18)',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.3)',

    textAlign: 'center',
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 8,
  },

  otpActive: {
    backgroundColor: '#4F46E5',
    borderColor: '#22D3EE',

    shadowColor: '#22D3EE',
    shadowOpacity: 0.6,
  },

  /* BUTTON */
  button: {
    width: '100%',
    height: 56,
    borderRadius: 30,
    backgroundColor: '#4F46E5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 22,

    shadowColor: '#22D3EE',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.55,
    shadowRadius: 18,
    elevation: 12,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.6,
  },

  resend: {
    fontSize: 13,
    color: '#C7D2FE',
  },
  resendLink: {
    color: '#22D3EE',
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
});
