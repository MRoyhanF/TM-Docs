import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  Modal, 
  StyleSheet, 
  Animated,
  Dimensions,
  TouchableWithoutFeedback
} from 'react-native';
import { Colors, Typography } from '../constants';

const { width } = Dimensions.get('window');
const MENU_WIDTH = width * 0.75; // 75% dari lebar layar

/**
 * HamburgerMenu - Komponen sidebar navigation menu
 * @param {boolean} visible - Status menu terbuka/tertutup
 * @param {function} onClose - Fungsi untuk menutup menu
 * @param {function} onNavigate - Fungsi untuk navigasi
 * @param {string} currentScreen - Screen yang sedang aktif
 */
export default function HamburgerMenu({ visible, onClose, onNavigate, currentScreen }) {
  const [slideAnim] = useState(new Animated.Value(-MENU_WIDTH));

  React.useEffect(() => {
    if (visible) {
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
        tension: 65,
        friction: 11,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: -MENU_WIDTH,
        duration: 250,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  const handleNavigate = (screen) => {
    onClose();
    setTimeout(() => {
      onNavigate(screen);
    }, 300);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <Animated.View 
              style={[
                styles.menuContainer,
                {
                  transform: [{ translateX: slideAnim }]
                }
              ]}
            >
              {/* Header Menu */}
              <View style={styles.menuHeader}>
                <View style={styles.logoContainer}>
                  <Text style={styles.logo}>📱</Text>
                </View>
                <Text style={styles.menuTitle}>Menu Navigasi</Text>
                <Text style={styles.menuSubtitle}>Expo Snack Template</Text>
              </View>

              {/* Menu Items */}
              <View style={styles.menuItems}>
                <MenuItem
                  icon="🏠"
                  title="Home"
                  description="Layar utama"
                  active={currentScreen === 'Home'}
                  onPress={() => handleNavigate('Home')}
                />
                <MenuItem
                  icon="📋"
                  title="Task List"
                  description="Daftar task"
                  active={currentScreen === 'List'}
                  onPress={() => handleNavigate('List')}
                />
                <MenuItem
                  icon="👤"
                  title="Profile"
                  description="Form profile"
                  active={currentScreen === 'Profile'}
                  onPress={() => handleNavigate('Profile')}
                />
                <MenuItem
                  icon="ℹ️"
                  title="Tentang"
                  description="Info aplikasi"
                  active={currentScreen === 'About'}
                  onPress={() => handleNavigate('About')}
                />
                <MenuItem
                  icon="💻"
                  title="Try Code"
                  description="Coba kode"
                  active={currentScreen === 'Try'}
                  onPress={() => handleNavigate('Try')}
                />
              </View>

              {/* Footer Menu */}
              <View style={styles.menuFooter}>
                <Text style={styles.footerText}>Template v1.0.0</Text>
                <Text style={styles.footerSubtext}>© 2026 Timedoor Academy</Text>
              </View>

              {/* Close Button */}
              <TouchableOpacity 
                style={styles.closeButton}
                onPress={onClose}
              >
                <Text style={styles.closeText}>✕</Text>
              </TouchableOpacity>
            </Animated.View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

// Komponen MenuItem
function MenuItem({ icon, title, description, active, onPress }) {
  return (
    <TouchableOpacity 
      style={[styles.menuItem, active && styles.menuItemActive]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.menuItemIcon}>
        <Text style={styles.menuItemIconText}>{icon}</Text>
      </View>
      <View style={styles.menuItemContent}>
        <Text style={[styles.menuItemTitle, active && styles.menuItemTitleActive]}>
          {title}
        </Text>
        <Text style={styles.menuItemDescription}>{description}</Text>
      </View>
      {active && <View style={styles.activeIndicator} />}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  menuContainer: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: MENU_WIDTH,
    backgroundColor: Colors.white,
    shadowColor: '#000',
    shadowOffset: {
      width: 2,
      height: 0,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },
  menuHeader: {
    padding: 30,
    paddingTop: 50,
    backgroundColor: Colors.primary,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 30,
  },
  logoContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  logo: {
    fontSize: 32,
  },
  menuTitle: {
    fontSize: Typography.sizes.large,
    fontWeight: Typography.weights.bold,
    color: Colors.white,
    marginBottom: 5,
  },
  menuSubtitle: {
    fontSize: Typography.sizes.small,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  menuItems: {
    flex: 1,
    paddingTop: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderLeftWidth: 4,
    borderLeftColor: 'transparent',
  },
  menuItemActive: {
    backgroundColor: 'rgba(52, 152, 219, 0.1)',
    borderLeftColor: Colors.primary,
  },
  menuItemIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  menuItemIconText: {
    fontSize: 24,
  },
  menuItemContent: {
    flex: 1,
  },
  menuItemTitle: {
    fontSize: Typography.sizes.medium,
    fontWeight: Typography.weights.semibold,
    color: Colors.text,
    marginBottom: 3,
  },
  menuItemTitleActive: {
    color: Colors.primary,
  },
  menuItemDescription: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  activeIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
  },
  menuFooter: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    alignItems: 'center',
  },
  footerText: {
    fontSize: Typography.sizes.small,
    color: Colors.text,
    fontWeight: Typography.weights.semibold,
    marginBottom: 4,
  },
  footerSubtext: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  closeButton: {
    position: 'absolute',
    top: 15,
    right: 15,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: {
    fontSize: 20,
    color: Colors.white,
    fontWeight: Typography.weights.bold,
  },
});
