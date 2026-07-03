const fs = require('fs');

fs.writeFileSync('constants/colors.js', `export const colors = {
  primary: '#1677ff',
  background: '#ffffff',
  card: '#f8f9fa',
  text: '#212529',
  success: '#28a745',
  danger: '#dc3545',
  white: '#ffffff',
  placeholder: '#ffffff99',
};`);

fs.writeFileSync('store/authStore.js', `import { create } from 'zustand';
const useAuthStore = create((set) => ({
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  setAuth: (user, accessToken, refreshToken) => set({ user, accessToken, refreshToken, isAuthenticated: true }),
  clearAuth: () => set({ user: null, accessToken: null, refreshToken: null, isAuthenticated: false }),
}));
export default useAuthStore;`);

fs.writeFileSync('services/api.js', `import axios from 'axios';
import useAuthStore from '../store/authStore';
const api = axios.create({
  baseURL: 'http://192.168.1.11:5000/api',
  headers: { 'Content-Type': 'application/json' },
});
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token) config.headers.Authorization = 'Bearer ' + token;
  return config;
});
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (data) => api.post('/auth/register', data),
  logout: (refreshToken) => api.post('/auth/logout', { refreshToken }),
};
export default api;`);

fs.writeFileSync('app/_layout.jsx', `import { useEffect } from 'react';
import { Slot, useRouter, useSegments } from 'expo-router';
import useAuthStore from '../store/authStore';
export default function RootLayout() {
  const { isAuthenticated } = useAuthStore();
  const router = useRouter();
  const segments = useSegments();
  useEffect(() => {
    const inAuth = segments[0] === '(auth)';
    if (!isAuthenticated && !inAuth) router.replace('/(auth)/login');
    else if (isAuthenticated && inAuth) router.replace('/(citizen)/');
  }, [isAuthenticated]);
  return <Slot />;
}`);

fs.writeFileSync('app/(auth)/_layout.jsx', `import { Stack } from 'expo-router';
export default function AuthLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}`);

fs.writeFileSync('app/(auth)/login.jsx', `import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { router } from 'expo-router';
import { authAPI } from '../../services/api';
import useAuthStore from '../../store/authStore';
import { colors } from '../../constants/colors';
export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { setAuth } = useAuthStore();
  const handleLogin = async () => {
    if (!email || !password) { setError('Please fill in all fields'); return; }
    setLoading(true); setError('');
    try {
      const res = await authAPI.login({ email, password });
      const { user, accessToken, refreshToken } = res.data.data;
      setAuth(user, accessToken, refreshToken);
      router.replace('/(citizen)/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Try again.');
    } finally { setLoading(false); }
  };
  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View style={styles.inner}>
        <Text style={styles.title}>IVVSP</Text>
        <Text style={styles.subtitle}>Intelligent Vehicle Verification Platform</Text>
        <View style={styles.card}>
          <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" placeholderTextColor="#999" />
          <TextInput style={styles.input} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry placeholderTextColor="#999" />
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={loading}>
            <Text style={styles.buttonText}>{loading ? 'Signing in...' : 'Sign In'}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
            <Text style={styles.link}>Do not have an account? Register</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.primary },
  inner: { flex: 1, justifyContent: 'center', padding: 24 },
  title: { fontSize: 32, fontWeight: 'bold', color: colors.white, textAlign: 'center' },
  subtitle: { fontSize: 14, color: colors.placeholder, textAlign: 'center', marginBottom: 32 },
  card: { backgroundColor: colors.white, borderRadius: 12, padding: 24 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, marginBottom: 12, fontSize: 16, color: colors.text },
  error: { color: colors.danger, marginBottom: 8, textAlign: 'center' },
  button: { backgroundColor: colors.primary, borderRadius: 8, padding: 14, alignItems: 'center', marginBottom: 12 },
  buttonText: { color: colors.white, fontSize: 16, fontWeight: 'bold' },
  link: { color: colors.primary, textAlign: 'center', marginTop: 4 },
});`);

fs.writeFileSync('app/(auth)/register.jsx', `import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { authAPI } from '../../services/api';
import { colors } from '../../constants/colors';
export default function RegisterScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [cnic, setCnic] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const handleRegister = async () => {
    if (!name || !email || !phone || !password) { setError('Please fill in all required fields'); return; }
    setLoading(true); setError('');
    try {
      await authAPI.register({ name, email, phone, cnic, password });
      router.replace('/(auth)/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Try again.');
    } finally { setLoading(false); }
  };
  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView contentContainerStyle={styles.inner}>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Register as a citizen</Text>
        <View style={styles.card}>
          <TextInput style={styles.input} placeholder="Full Name *" value={name} onChangeText={setName} placeholderTextColor="#999" />
          <TextInput style={styles.input} placeholder="Email *" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" placeholderTextColor="#999" />
          <TextInput style={styles.input} placeholder="Phone *" value={phone} onChangeText={setPhone} keyboardType="phone-pad" placeholderTextColor="#999" />
          <TextInput style={styles.input} placeholder="CNIC (optional)" value={cnic} onChangeText={setCnic} placeholderTextColor="#999" />
          <TextInput style={styles.input} placeholder="Password *" value={password} onChangeText={setPassword} secureTextEntry placeholderTextColor="#999" />
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <TouchableOpacity style={styles.button} onPress={handleRegister} disabled={loading}>
            <Text style={styles.buttonText}>{loading ? 'Registering...' : 'Register'}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.replace('/(auth)/login')}>
            <Text style={styles.link}>Already have an account? Sign In</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.primary },
  inner: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  title: { fontSize: 28, fontWeight: 'bold', color: colors.white, textAlign: 'center' },
  subtitle: { fontSize: 14, color: colors.placeholder, textAlign: 'center', marginBottom: 32 },
  card: { backgroundColor: colors.white, borderRadius: 12, padding: 24 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, marginBottom: 12, fontSize: 16, color: colors.text },
  error: { color: colors.danger, marginBottom: 8, textAlign: 'center' },
  button: { backgroundColor: colors.primary, borderRadius: 8, padding: 14, alignItems: 'center', marginBottom: 12 },
  buttonText: { color: colors.white, fontSize: 16, fontWeight: 'bold' },
  link: { color: colors.primary, textAlign: 'center', marginTop: 4 },
});`);

fs.writeFileSync('app/(citizen)/_layout.jsx', `import { Tabs } from 'expo-router';
import { colors } from '../../constants/colors';
export default function CitizenLayout() {
  return (
    <Tabs screenOptions={{
      tabBarActiveTintColor: colors.primary,
      tabBarInactiveTintColor: '#999',
      tabBarStyle: { backgroundColor: colors.white },
      headerStyle: { backgroundColor: colors.primary },
      headerTintColor: colors.white,
      headerTitleStyle: { fontWeight: 'bold' },
    }}>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="check-vehicle" options={{ title: 'Check Vehicle' }} />
      <Tabs.Screen name="report" options={{ title: 'Report' }} />
    </Tabs>
  );
}`);

fs.writeFileSync('app/(citizen)/index.jsx', `import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../../constants/colors';
import useAuthStore from '../../store/authStore';
export default function HomeScreen() {
  const { user, clearAuth } = useAuthStore();
  return (
    <View style={styles.container}>
      <Text style={styles.welcome}>Welcome, {user?.name || 'Citizen'}!</Text>
      <Text style={styles.subtitle}>What would you like to do today?</Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Check Vehicle Status</Text>
        <Text style={styles.cardText}>Verify if a vehicle is stolen or has any violations</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Report Suspicious Vehicle</Text>
        <Text style={styles.cardText}>Report a vehicle that looks suspicious</Text>
      </View>
      <TouchableOpacity onPress={clearAuth}>
        <Text style={styles.logout}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 24 },
  welcome: { fontSize: 22, fontWeight: 'bold', color: colors.text, marginTop: 16 },
  subtitle: { fontSize: 14, color: '#666', marginBottom: 24 },
  card: { backgroundColor: colors.card, borderRadius: 12, padding: 16, marginBottom: 16 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: colors.text, marginBottom: 4 },
  cardText: { fontSize: 14, color: '#666' },
  logout: { color: colors.danger, textAlign: 'center', marginTop: 32, fontSize: 16 },
});`);

fs.writeFileSync('app/(citizen)/check-vehicle.jsx', `import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';
export default function CheckVehicleScreen() {
  const [plate, setPlate] = useState('');
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Check Vehicle</Text>
      <Text style={styles.subtitle}>Enter a license plate number to check its status</Text>
      <TextInput style={styles.input} placeholder="e.g. LHR-1234" value={plate} onChangeText={setPlate} autoCapitalize="characters" placeholderTextColor="#999" />
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Check Status</Text>
      </TouchableOpacity>
      <View style={styles.placeholder}>
        <Text style={styles.placeholderText}>Results will appear here</Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 24 },
  title: { fontSize: 22, fontWeight: 'bold', color: colors.text, marginTop: 16 },
  subtitle: { fontSize: 14, color: '#666', marginBottom: 24 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, fontSize: 16, marginBottom: 12, color: colors.text },
  button: { backgroundColor: colors.primary, borderRadius: 8, padding: 14, alignItems: 'center' },
  buttonText: { color: colors.white, fontSize: 16, fontWeight: 'bold' },
  placeholder: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  placeholderText: { color: '#999', fontSize: 14 },
});`);

fs.writeFileSync('app/(citizen)/report.jsx', `import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { colors } from '../../constants/colors';
export default function ReportScreen() {
  const [plate, setPlate] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Report Vehicle</Text>
      <Text style={styles.subtitle}>Report a suspicious or stolen vehicle</Text>
      <TextInput style={styles.input} placeholder="License Plate *" value={plate} onChangeText={setPlate} autoCapitalize="characters" placeholderTextColor="#999" />
      <TextInput style={styles.input} placeholder="Location *" value={location} onChangeText={setLocation} placeholderTextColor="#999" />
      <TextInput style={[styles.input, styles.textarea]} placeholder="Description *" value={description} onChangeText={setDescription} multiline numberOfLines={4} placeholderTextColor="#999" />
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Submit Report</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 24 },
  title: { fontSize: 22, fontWeight: 'bold', color: colors.text, marginTop: 16 },
  subtitle: { fontSize: 14, color: '#666', marginBottom: 24 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, fontSize: 16, marginBottom: 12, color: colors.text },
  textarea: { height: 100, textAlignVertical: 'top' },
  button: { backgroundColor: colors.primary, borderRadius: 8, padding: 14, alignItems: 'center', marginBottom: 32 },
  buttonText: { color: colors.white, fontSize: 16, fontWeight: 'bold' },
});`);

console.log('All files written successfully!');