import React, { useState } from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { HomeScreen, AboutScreen, ProfileScreen, ListScreen } from './src/screens';
import { HamburgerMenu } from './src/components';
import { Colors } from './src/constants/Colors';
import TryCodeScreen from './src/screens/TryCodeScreen';

/**
 * App - Komponen utama aplikasi
 * Menangani navigation sederhana antar screen dengan hamburger menu
 */
export default function App() {
  const [currentScreen, setCurrentScreen] = useState('Home');
  const [menuVisible, setMenuVisible] = useState(false);

  // Fungsi untuk navigasi antar screen
  const navigateToScreen = (screenName) => {
    setCurrentScreen(screenName);
  };

  // Fungsi untuk toggle menu
  const toggleMenu = () => {
    setMenuVisible(!menuVisible);
  };

  // Fungsi untuk close menu
  const closeMenu = () => {
    setMenuVisible(false);
  };

  // Render screen berdasarkan currentScreen
  const renderScreen = () => {
    const screenProps = {
      onNavigate: navigateToScreen,
      onMenuPress: toggleMenu,
    };

    switch (currentScreen) {
      case 'Home':
        return <HomeScreen {...screenProps} />;
      case 'About':
        return <AboutScreen {...screenProps} />;
      case 'Profile':
        return <ProfileScreen {...screenProps} />;
      case 'List':
        return <ListScreen {...screenProps} />;
      case 'Try':
        return <TryCodeScreen {...screenProps} />;
      default:
        return <HomeScreen {...screenProps} />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {renderScreen()}
      <HamburgerMenu
        visible={menuVisible}
        onClose={closeMenu}
        onNavigate={navigateToScreen}
        currentScreen={currentScreen}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
});
