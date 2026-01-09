import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { Header, Button, Card } from '../components';
import { Colors } from '../constants/Colors';
import { Typography } from '../constants/Typography';

/**
 * HomeScreen - Layar utama aplikasi
 * Menampilkan contoh penggunaan komponen-komponen yang telah dibuat
 */
export default function HomeScreen({ onNavigate, onMenuPress }) {
  const [counter, setCounter] = useState(0);

  const handleIncrement = () => {
    setCounter(counter + 1);
  };

  const handleDecrement = () => {
    setCounter(counter - 1);
  };

  const handleReset = () => {
    setCounter(0);
    Alert.alert('Reset', 'Counter telah direset ke 0');
  };

  return (
    <View style={styles.container}>
      <Header title="Expo Snack Template" onMenuPress={onMenuPress} />
      
      <ScrollView style={styles.content}>
        <Card 
          title="Selamat Datang! 👋"
          description="Ini adalah template Expo Snack yang sudah terstruktur dengan baik. Template ini menggunakan JavaScript dan folder src untuk memudahkan pembelajaran."
        />

        {/* Info Navigasi */}
        <Card title="🍔 Navigasi dengan Hamburger Menu">
          <Text style={styles.menuDescription}>
            Klik icon hamburger (☰) di header untuk membuka menu navigasi dan menjelajahi screen lain!
          </Text>
          <View style={styles.menuFeatures}>
            <Text style={styles.featureItem}>✅ Animasi smooth slide dari kiri</Text>
            <Text style={styles.featureItem}>✅ Indicator untuk screen aktif</Text>
            <Text style={styles.featureItem}>✅ 4 screen berbeda untuk dipelajari</Text>
          </View>
        </Card>

        <Card title="Counter App">
          <View style={styles.counterContainer}>
            <Text style={styles.counterText}>{counter}</Text>
            <View style={styles.buttonGroup}>
              <Button title="+" onPress={handleIncrement} variant="primary" />
              <Button title="-" onPress={handleDecrement} variant="secondary" />
              <Button title="Reset" onPress={handleReset} variant="danger" />
            </View>
          </View>
        </Card>

        <Card 
          title="Fitur Template"
          description="Template ini memiliki:"
        >
          <View style={styles.featureList}>
            <Text style={styles.featureItem}>✅ Struktur folder src yang rapi</Text>
            <Text style={styles.featureItem}>✅ Komponen reusable (Header, Button, Card)</Text>
            <Text style={styles.featureItem}>✅ Hamburger menu dengan animasi smooth</Text>
            <Text style={styles.featureItem}>✅ Constants untuk Colors & Typography</Text>
            <Text style={styles.featureItem}>✅ 4 Screen berbeda dengan navigation</Text>
            <Text style={styles.featureItem}>✅ Dokumentasi lengkap dengan JSDoc</Text>
            <Text style={styles.featureItem}>✅ Contoh state management dengan useState</Text>
          </View>
        </Card>

        <Card 
          title="Apa yang Bisa Dipelajari?"
        >
          <View style={styles.learnList}>
            <LearnItem screen="Home" topic="Counter & State Management" />
            <LearnItem screen="List" topic="FlatList & Data Manipulation" />
            <LearnItem screen="Profile" topic="Form & Input Validation" />
            <LearnItem screen="About" topic="Layout & Component Composition" />
          </View>
        </Card>
      </ScrollView>
    </View>
  );
}

// Komponen helper untuk learn item
function LearnItem({ screen, topic }) {
  return (
    <View style={styles.learnItem}>
      <View style={styles.learnDot} />
      <View style={styles.learnContent}>
        <Text style={styles.learnScreen}>{screen}</Text>
        <Text style={styles.learnTopic}>{topic}</Text>
      </View>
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
  counterContainer: {
    alignItems: 'center',
    marginTop: 15,
  },
  counterText: {
    fontSize: 48,
    fontWeight: Typography.weights.bold,
    color: Colors.primary,
    marginBottom: 20,
  },
  buttonGroup: {
    width: '100%',
  },
  featureList: {
    marginTop: 10,
  },
  featureItem: {
    fontSize: Typography.sizes.small,
    color: Colors.text,
    marginVertical: 4,
    lineHeight: 22,
  },
  menuDescription: {
    fontSize: Typography.sizes.small,
    color: Colors.textSecondary,
    marginBottom: 15,
    lineHeight: 20,
  },
  menuFeatures: {
    marginTop: 10,
  },
  learnList: {
    marginTop: 10,
  },
  learnItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginVertical: 10,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  learnDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
    marginTop: 6,
    marginRight: 12,
  },
  learnContent: {
    flex: 1,
  },
  learnScreen: {
    fontSize: Typography.sizes.medium,
    fontWeight: Typography.weights.semibold,
    color: Colors.primary,
    marginBottom: 4,
  },
  learnTopic: {
    fontSize: Typography.sizes.small,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
});
