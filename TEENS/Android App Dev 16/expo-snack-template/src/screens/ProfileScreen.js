import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, Alert } from 'react-native';
import { Header, Card, Button } from '../components';
import { Colors, Typography } from '../constants';
import { validateEmail } from '../utils';

/**
 * ProfileScreen - Layar profile dengan form input
 * Menunjukkan cara menggunakan TextInput dan validasi
 */
export default function ProfileScreen({ onNavigate, onMenuPress }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [bio, setBio] = useState('');
  const [savedProfile, setSavedProfile] = useState(null);

  const handleSave = () => {
    // Validasi input
    if (!name.trim()) {
      Alert.alert('Error', 'Nama tidak boleh kosong!');
      return;
    }

    if (!email.trim()) {
      Alert.alert('Error', 'Email tidak boleh kosong!');
      return;
    }

    if (!validateEmail(email)) {
      Alert.alert('Error', 'Format email tidak valid!');
      return;
    }

    if (age && (isNaN(age) || age < 1 || age > 150)) {
      Alert.alert('Error', 'Umur harus berupa angka antara 1-150!');
      return;
    }

    // Simpan profile
    const profile = {
      name: name.trim(),
      email: email.trim(),
      age: age ? parseInt(age) : null,
      bio: bio.trim(),
    };

    setSavedProfile(profile);
    Alert.alert('Berhasil', 'Profile berhasil disimpan!');
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setAge('');
    setBio('');
    setSavedProfile(null);
    Alert.alert('Reset', 'Form telah direset!');
  };

  return (
    <View style={styles.container}>
      <Header title="Profile Saya" onMenuPress={onMenuPress} />
      
      <ScrollView style={styles.content}>
        <Card title="Edit Profile">
          <Text style={styles.label}>Nama Lengkap *</Text>
          <TextInput
            style={styles.input}
            placeholder="Masukkan nama lengkap"
            value={name}
            onChangeText={setName}
            placeholderTextColor={Colors.textSecondary}
          />

          <Text style={styles.label}>Email *</Text>
          <TextInput
            style={styles.input}
            placeholder="contoh@email.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor={Colors.textSecondary}
          />

          <Text style={styles.label}>Umur (Optional)</Text>
          <TextInput
            style={styles.input}
            placeholder="Masukkan umur"
            value={age}
            onChangeText={setAge}
            keyboardType="numeric"
            placeholderTextColor={Colors.textSecondary}
          />

          <Text style={styles.label}>Bio (Optional)</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Ceritakan tentang diri Anda..."
            value={bio}
            onChangeText={setBio}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            placeholderTextColor={Colors.textSecondary}
          />

          <View style={styles.buttonGroup}>
            <Button title="Simpan Profile" onPress={handleSave} variant="primary" />
            <Button title="Reset" onPress={handleReset} variant="danger" />
          </View>
        </Card>

        {savedProfile && (
          <Card title="Profile Tersimpan">
            <ProfileRow label="Nama" value={savedProfile.name} />
            <ProfileRow label="Email" value={savedProfile.email} />
            {savedProfile.age && (
              <ProfileRow label="Umur" value={`${savedProfile.age} tahun`} />
            )}
            {savedProfile.bio && (
              <ProfileRow label="Bio" value={savedProfile.bio} />
            )}
          </Card>
        )}

        <Card title="Tips Penggunaan">
          <Text style={styles.tipText}>• Field dengan tanda (*) wajib diisi</Text>
          <Text style={styles.tipText}>• Email harus format yang valid</Text>
          <Text style={styles.tipText}>• Umur harus berupa angka</Text>
          <Text style={styles.tipText}>• Klik Simpan untuk menyimpan data</Text>
        </Card>

        <View style={styles.navContainer}>
          <Button 
            title="← Kembali" 
            onPress={() => onNavigate('Home')}
            variant="secondary"
          />
        </View>
      </ScrollView>
    </View>
  );
}

// Komponen helper untuk menampilkan profile row
function ProfileRow({ label, value }) {
  return (
    <View style={styles.profileRow}>
      <Text style={styles.profileLabel}>{label}:</Text>
      <Text style={styles.profileValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
  },
  label: {
    fontSize: Typography.sizes.small,
    fontWeight: Typography.weights.semibold,
    color: Colors.text,
    marginTop: 12,
    marginBottom: 6,
  },
  input: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: 12,
    fontSize: Typography.sizes.small,
    color: Colors.text,
  },
  textArea: {
    height: 100,
    paddingTop: 12,
  },
  buttonGroup: {
    marginTop: 20,
  },
  profileRow: {
    flexDirection: 'row',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  profileLabel: {
    fontSize: Typography.sizes.small,
    fontWeight: Typography.weights.semibold,
    color: Colors.textSecondary,
    width: 80,
  },
  profileValue: {
    fontSize: Typography.sizes.small,
    color: Colors.text,
    flex: 1,
  },
  tipText: {
    fontSize: Typography.sizes.small,
    color: Colors.textSecondary,
    marginVertical: 4,
    lineHeight: 20,
  },
  navContainer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
});
