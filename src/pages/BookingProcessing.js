import { LinearGradient } from 'expo-linear-gradient';
import { useEffect } from 'react';
import { Animated, Platform, StyleSheet, Text, View } from 'react-native';

export default function BookingProcessing({ navigation }) {
  const pulseAnim = new Animated.Value(0);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 0, duration: 800, useNativeDriver: true }),
      ])
    ).start();

    const timer = setTimeout(() => {
      navigation.replace('BookingSuccess');
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  const scale = pulseAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.3],
  });

  return (
    <View style={styles.container}>
      <View style={styles.blob1} />
      <View style={styles.blob2} />

      <Animated.View style={[styles.loaderCircle, { transform: [{ scale }] }]}>
        <LinearGradient
          colors={['#FF0080', '#7928CA']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.loaderGradient}
        />
      </Animated.View>

      <Text style={styles.title}>Booking your slot…</Text>
      <Text style={styles.sub}>Please don’t close the app</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
    justifyContent: 'center',
    alignItems: 'center',
  },
  blob1: {
    position: 'absolute',
    top: -50,
    right: -50,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#7928CA',
    opacity: 0.2,
    zIndex: 0,
  },
  blob2: {
    position: 'absolute',
    bottom: 100,
    left: -50,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#FF0080',
    opacity: 0.15,
    zIndex: 0,
  },
  loaderCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 30,
    overflow: 'hidden',
    ...Platform.select({
      ios: { shadowColor: '#FF0080', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.3, shadowRadius: 15 },
      android: { elevation: 8 },
      web: { boxShadow: '0px 10px 15px rgba(255,0,128,0.3)' },
    }),
  },
  loaderGradient: {
    flex: 1,
    borderRadius: 40,
  },
  title: {
    fontSize: 22,
    fontWeight: '900',
    color: '#FFF',
    marginBottom: 8,
  },
  sub: {
    fontSize: 14,
    color: '#94A3B8',
  },
});
