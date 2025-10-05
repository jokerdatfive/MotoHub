import { useRouter } from 'expo-router';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function SplashScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Image source={require('../assets/images/WelcomeJeep.png')} style={styles.image} />
      <Text style={styles.title}>Welcome to Motohub</Text>
      <Text style={styles.subtitle}>Buy & Sell Cars in Zimbabwe</Text>

      <TouchableOpacity style={styles.button} onPress={() => router.push('../auth/login')}>
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 0,
    backgroundColor: '#fff',
    justifyContent: 'flex-end', // Changed from 'center' to 'flex-end'
    alignItems: 'center',
    marginBottom: 0
  },
  image: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    zIndex: 1,
    marginTop: 60,
    color: '#fff', // Fixed typo: '#white' to '#fff'
  },
  subtitle: {
    fontSize: 18,
    color: '#fff', // Fixed typo: '#white' to '#fff'
    marginBottom: 30,
    zIndex: 1,
  },
  button: {
    backgroundColor: '#007bff',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 10,
    zIndex: 1,
    marginBottom: 50, // Added margin to position the button above the bottom
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    zIndex: 1,
  },
});
