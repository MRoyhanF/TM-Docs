import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { Header, Card, Button } from '../components';
import { Colors, Typography } from '../constants';

/**
 * AboutScreen - Layar tentang aplikasi
 * Menampilkan informasi aplikasi dan fitur-fiturnya
 */
export default function AboutScreen({ onNavigate, onMenuPress }) {
  return (
    <View style={styles.container}>
      <Header title="Tentang Aplikasi" onMenuPress={onMenuPress} />
      
      <ScrollView style={styles.content}>
        <Card>
          <View style={styles.logoContainer}>
            <View style={styles.logoPlaceholder}>
              <Text style={styles.logoText}>📱</Text>
            </View>
            <Text style={styles.appName}>Expo Snack Template</Text>
            <Text style={styles.version}>Versi 1.0.0</Text>
          </View>
        </Card>

        <Card title="Apa itu Template Ini?">
          <Text style={styles.description}>
            Template ini adalah starting point untuk belajar React Native dengan 
            struktur folder yang rapi dan komponen yang reusable.
          </Text>
          <Text style={styles.description}>
            Dibuat khusus untuk pembelajaran Android App Development di Timedoor Academy.
          </Text>
        </Card>

        <Card title="Fitur Template">
          <View style={styles.featureContainer}>
            <FeatureItem icon="✅" text="Struktur folder src yang modular" />
            <FeatureItem icon="✅" text="Komponen reusable (Header, Button, Card)" />
            <FeatureItem icon="✅" text="Constants untuk konsistensi design" />
            <FeatureItem icon="✅" text="Utility functions yang helpful" />
            <FeatureItem icon="✅" text="Dokumentasi lengkap dengan JSDoc" />
            <FeatureItem icon="✅" text="Multi-screen navigation" />
          </View>
        </Card>

        <Card title="Teknologi yang Digunakan">
          <TechItem name="React Native" description="Framework mobile app" />
          <TechItem name="Expo" description="Platform untuk development" />
          <TechItem name="JavaScript" description="Bahasa pemrograman" />
        </Card>

        <Card title="Dibuat Oleh">
          <Text style={styles.creator}>Timedoor Academy</Text>
          <Text style={styles.creatorDesc}>
            Untuk pembelajaran Android App Development
          </Text>
          <Text style={styles.year}>© 2026</Text>
        </Card>

        <View style={styles.buttonContainer}>
          <Button 
            title="Kembali ke Home" 
            onPress={() => onNavigate('Home')}
            variant="primary"
          />
        </View>
      </ScrollView>
    </View>
  );
}

// Komponen helper untuk feature item
function FeatureItem({ icon, text }) {
  return (
    <View style={styles.featureItem}>
      <Text style={styles.featureIcon}>{icon}</Text>
      <Text style={styles.featureText}>{text}</Text>
    </View>
  );
}

// Komponen helper untuk tech item
function TechItem({ name, description }) {
  return (
    <View style={styles.techItem}>
      <Text style={styles.techName}>{name}</Text>
      <Text style={styles.techDesc}>{description}</Text>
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
  logoContainer: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  logoPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  logoText: {
    fontSize: 50,
  },
  appName: {
    fontSize: Typography.sizes.large,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
    marginBottom: 5,
  },
  version: {
    fontSize: Typography.sizes.small,
    color: Colors.textSecondary,
  },
  description: {
    fontSize: Typography.sizes.small,
    color: Colors.text,
    lineHeight: 22,
    marginBottom: 10,
  },
  featureContainer: {
    marginTop: 10,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 6,
  },
  featureIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  featureText: {
    fontSize: Typography.sizes.small,
    color: Colors.text,
    flex: 1,
  },
  techItem: {
    marginVertical: 8,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  techName: {
    fontSize: Typography.sizes.medium,
    fontWeight: Typography.weights.semibold,
    color: Colors.primary,
    marginBottom: 4,
  },
  techDesc: {
    fontSize: Typography.sizes.small,
    color: Colors.textSecondary,
  },
  creator: {
    fontSize: Typography.sizes.medium,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
    textAlign: 'center',
    marginBottom: 8,
  },
  creatorDesc: {
    fontSize: Typography.sizes.small,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 8,
  },
  year: {
    fontSize: Typography.sizes.small,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  buttonContainer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
});
