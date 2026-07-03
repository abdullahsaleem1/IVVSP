import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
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
});