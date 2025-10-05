import { Ionicons } from '@expo/vector-icons'; // using Expo vector icons
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function SignupScreen() {
  const router = useRouter();

  const [fullname, setFullname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSignup = () => {
    alert(`Creating account for ${fullname}`);
    router.replace('/home'); // Simulate login
  };

   const handleGoogleSignUp = () => {
        // TODO: implement Google sign-up
        alert('Sign up with Google pressed');
    };

    const handleMetaSignUp = () => {
        // TODO: implement Google sign-up
        alert('Sign up with Meta pressed');
    };

    const handleICloudSignUp = () => {
        // TODO: implement iCloud sign-up
        alert('Sign up with iCloud pressed');
    };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Create a Motohub Account</Text>

            <View style={styles.icon}>
            <Image source={require('../../assets/images/icon.png')}  style={{ width: 110, height: 110, borderRadius: 115 }}  resizeMode="contain" />
            </View>
      

      {/* Full Name */}
      <TextInput
        style={styles.input}
        placeholder="Full Name"
        value={fullname}
        onChangeText={setFullname}
      />

      {/* Email */}
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      {/* Password */}
      <View style={styles.passwordContainer}>
        <TextInput
          style={styles.passwordInput}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!showPassword}
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Ionicons
            name={showPassword ? 'eye' : 'eye-off'}
            size={24}
            color="#888"
            style={styles.icon}
          />
        </TouchableOpacity>
      </View>

      {/* Sign Up Button */}
      <TouchableOpacity style={styles.button} onPress={handleSignup}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>

       <TouchableOpacity style={[styles.button, { backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#ccc' }]} onPress={handleGoogleSignUp}>
                      <Image source={require('../../assets/images/google.png')} style={{ width: 20, height: 20, marginRight: 10 }} />
                      <Text style={[styles.buttonText, { color: '#000' }]}>Continue with Google</Text>
                  </TouchableOpacity>
      
                  <TouchableOpacity style={[styles.button, { backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#ccc' }]} onPress={handleICloudSignUp}>
                  <Image source={require('../../assets/images/apple.png')} style={{ width: 20, height: 20, marginRight: 10 }} />  
                  <Text style={[styles.buttonText, { color: '#000' }]}>Continue with iCloud</Text>
                  </TouchableOpacity>
      
                  <TouchableOpacity style={[styles.button, { backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#ccc' }]} onPress={handleICloudSignUp}>
                  <Image source={require('../../assets/images/meta.png')} style={{ width: 20, height: 20, marginRight: 10 }} />  
                  <Text style={[styles.buttonText, { color: '#000' }]}>Continue with Meta</Text>
                  </TouchableOpacity>
      
            

      {/* Link to Login */}
      <TouchableOpacity onPress={() => router.push('../auth/login')}>
        <Text style={styles.link}>Already have an account? Log In</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center', backgroundColor: '#fff' },
  heading: { fontSize: 30, fontWeight: 'bold', marginBottom: 25, color: 'grey', textAlign: 'center' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 16,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 16,
  },
  passwordInput: {
    flex: 1,
    paddingVertical: 10,
  },
  icon: {
    justifyContent: 'center',
    alignItems: 'center',
    
  },
  button: {
    backgroundColor: '#007bff',
    padding: 14,
    borderRadius: 8,
    marginBottom: 12,
  },
  buttonText: { color: '#fff', fontWeight: 'bold', textAlign: 'center' },
  link: { color: '#007bff', textAlign: 'center', marginTop: 8 },
});
