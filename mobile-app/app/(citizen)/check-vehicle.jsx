import { useState } from 'react';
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
});