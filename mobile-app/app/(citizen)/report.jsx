import { useState } from 'react';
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
});