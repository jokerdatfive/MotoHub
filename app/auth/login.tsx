import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function LoginScreen() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = () => {
        // TODO: connect to backend or mock login
        alert(`Logging in as ${email}`);
        router.replace('/listings'); // simulate success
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
            <Text style={styles.heading}>Login to Motohub</Text>

            <View style={styles.myIcon}>
            <Image
                source={require('../../assets/images/icon.png')}
                style={{ width: 110, height: 110, borderRadius: 110 }}
                resizeMode="contain"
            />
            </View>
            
            <TextInput
                style={styles.input}
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
            />

            <View style={{ position: 'relative' }}>
                <TextInput
                    style={styles.input}
                    placeholder="Password"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                />
                <TouchableOpacity
                    onPress={() => setShowPassword((prev) => !prev)}
                    style={{
                        position: 'absolute',
                        right: 10,
                        top: 4,
                        padding: 4,
                    }}
                >
                    <Ionicons style={{ fontSize: 18, marginTop: 2 }}
                       name = {showPassword ? 'eye' : 'eye-off'}

                    />
                </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.button} onPress={handleLogin}>
                <Text style={styles.buttonText}>Login</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.button, { backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#ccc' }]} onPress={handleGoogleSignUp}>
                <Image source={require('../../assets/images/google.png')} style={{ width: 20, height: 20, marginRight: 10 }} />
                <Text style={[styles.buttonText, { color: '#000' }]}>Continue with Google</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.button, { backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#ccc' }]} onPress={handleICloudSignUp}>
            <Image source={require('../../assets/images/apple.png')} style={{ width: 20, height: 20, marginRight: 10 }} />  
            <Text style={[styles.buttonText, { color: '#000' }]}>Continue with iCloud</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.button, { backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#ccc' }]} onPress={handleMetaSignUp}>
            <Image source={require('../../assets/images/meta.png')} style={{ width: 20, height: 20, marginRight: 10 }} />  
            <Text style={[styles.buttonText, { color: '#000' }]}>Continue with Meta</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.push('../auth/signup')}>
                <Text style={styles.link}>Don't have an account? Sign Up</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
  container: { flex: 1,
     padding: 20,
     justifyContent: 'center',
     backgroundColor: '#fff',
     
    },
    
  heading: { fontSize: 30, fontWeight: 'bold', marginBottom: 25, textAlign: 'center', color: 'grey' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 16,
  },

  myIcon:{
    width: 110,
    height: 110,
    marginBottom: 20,
    alignSelf: 'center',
    padding: 10,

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
