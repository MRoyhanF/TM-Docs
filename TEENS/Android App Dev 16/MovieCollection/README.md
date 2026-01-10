# 📱 Template Expo Snack - Pembelajaran Android App Development

Template ini dibuat khusus untuk memudahkan pembelajaran pengembangan aplikasi mobile dengan React Native menggunakan Expo Snack.

## 🚀 Quick Start (Mulai Cepat)

```bash
# 1. Install dependencies
npm install

# 2. Install web dependencies
npx expo install react-native-web react-dom @expo/metro-runtime

# 3. Jalankan di web (paling mudah untuk testing)
npm run web
# Buka http://localhost:8081 di browser

# 4. Jalankan di HP (scan QR code)
npx expo start --tunnel
# Scan QR dengan Expo Go app
```

**Tidak mau install apa-apa?** Langsung pakai [Expo Snack](https://snack.expo.dev) di browser! Upload semua file template ini dan langsung jalan.

📖 **[Lihat Panduan Lengkap Semua Screens →](SCREENS_GUIDE.md)**

---

## 🎯 Mengapa Template Ini Dibuat?

Template ini dirancang dengan tujuan:

1. **Kemudahan Akses** - Tidak perlu setup environment lokal atau install Android SDK
2. **Belajar Langsung** - Langsung coding di browser dengan Expo Snack
3. **Struktur yang Jelas** - Membiasakan siswa dengan best practices sejak awal
4. **Modularisasi** - Mengajarkan cara mengorganisir kode dengan baik
5. **Reusable Components** - Belajar membuat komponen yang dapat digunakan kembali

## ✨ Kenapa Sederhana?

Template ini sengaja dibuat sederhana karena:

- ✅ **Fokus pada Pembelajaran** - Tidak membingungkan dengan fitur yang terlalu kompleks
- ✅ **Easy to Understand** - Siswa dapat langsung memahami struktur kode
- ✅ **Mudah Dikembangkan** - Template ini adalah starting point yang bisa dikustomisasi
- ✅ **Tidak Overwhelming** - Cocok untuk pemula yang baru belajar React Native
- ✅ **Production-Ready Structure** - Meski sederhana, strukturnya mengikuti best practices

## 📁 Struktur Folder

```
expo-snack/
├── App.js                    # Entry point aplikasi dengan navigation
├── package.json              # Dependencies dan metadata
├── app.json                  # Konfigurasi Expo
└── src/                      # Folder utama source code
    ├── components/           # Komponen yang dapat digunakan kembali
    │   ├── Header.js         # Komponen header dengan hamburger icon
    │   ├── Button.js         # Komponen button dengan variants
    │   ├── Card.js           # Komponen card
    │   ├── HamburgerMenu.js  # Sidebar navigation menu
    │   └── index.js          # Export semua components
    ├── screens/              # Layar-layar aplikasi
    │   ├── HomeScreen.js     # Layar utama dengan counter
    │   ├── AboutScreen.js    # Layar tentang aplikasi
    │   ├── ProfileScreen.js  # Layar profile dengan form
    │   ├── ListScreen.js     # Layar task list dengan FlatList
    │   └── index.js          # Export semua screens
    ├── constants/            # Konstanta aplikasi
    │   ├── Colors.js         # Palet warna
    │   ├── Typography.js     # Ukuran dan style font
    │   └── index.js          # Export semua constants
    └── utils/                # Utility functions
        ├── helpers.js        # Fungsi-fungsi helper
        └── index.js          # Export semua utils
```

## 🎨 Keunggulan Modularisasi

### 1. **Components yang Reusable**
Setiap komponen dibuat agar dapat digunakan berulang kali:
- `Header` - Header dengan hamburger menu icon
- `Button` - Button dengan 3 variant (primary, secondary, danger)
- `Card` - Card container untuk menampilkan konten
- `HamburgerMenu` - Sidebar navigation menu dengan animasi

### 2. **Constants yang Terpusat**
- **Colors** - Semua warna disimpan di satu tempat, mudah diubah
- **Typography** - Ukuran dan berat font yang konsisten

### 3. **Utils untuk Logic**
Fungsi-fungsi helper yang dapat digunakan di berbagai tempat:
- Format tanggal
- Validasi email
- String manipulation

### 4. **Screens yang Terpisah**
Setiap layar aplikasi ada di folder sendiri, memudahkan navigasi kode

## 📱 Screens yang Tersedia

Template ini memiliki **4 screen berbeda** untuk pembelajaran:

### 🏠 **HomeScreen** (Layar Utama)
**Fitur:**
- Counter app dengan increment/decrement
- Tombol reset dengan Alert
- Menu navigasi ke screen lain
- Info fitur template

**Konsep yang Dipelajari:**
- useState untuk state management
- Event handling
- Alert dialog
- Props untuk navigation

**File:** [src/screens/HomeScreen.js](src/screens/HomeScreen.js)

---

### 📋 **ListScreen** (Task List)
**Fitur:**
- Daftar task dengan FlatList
- Toggle complete/incomplete
- Filter (All, Completed, Pending)
- Tambah dan hapus task
- Statistik task
- Priority badge (high, medium, low)

**Konsep yang Dipelajari:**
- FlatList untuk render list
- Array manipulation (map, filter)
- Conditional rendering
- TouchableOpacity
- Complex state management

**File:** [src/screens/ListScreen.js](src/screens/ListScreen.js)

---

### 👤 **ProfileScreen** (Form Profile)
**Fitur:**
- Form input (nama, email, umur, bio)
- Validasi input
- Email validation dengan regex
- TextInput multiline untuk bio
- Display saved profile

**Konsep yang Dipelajari:**
- TextInput component
- Form validation
- Regex untuk email validation
- Multiple useState
- Conditional rendering untuk saved data

**File:** [src/screens/ProfileScreen.js](src/screens/ProfileScreen.js)

---

### ℹ️ **AboutScreen** (Tentang App)
**Fitur:**
- Info aplikasi
- List fitur template
- Teknologi yang digunakan
- Logo placeholder
- Informasi creator

**Konsep yang Dipelajari:**
- Component composition
- Nested components
- Layout design
- Reusable sub-components

**File:** [src/screens/AboutScreen.js](src/screens/AboutScreen.js)

---

### 🧭 **Navigation**
Template menggunakan **hamburger menu** dengan sidebar navigation:
```javascript
const [currentScreen, setCurrentScreen] = useState('Home');
const [menuVisible, setMenuVisible] = useState(false);

// Toggle menu
const toggleMenu = () => {
  setMenuVisible(!menuVisible);
};

// Navigasi dengan props
<HomeScreen onNavigate={navigateToScreen} onMenuPress={toggleMenu} />
```

**Fitur Hamburger Menu:**
- ✅ Slide animation yang smooth
- ✅ Indicator untuk screen yang aktif
- ✅ Icon dan deskripsi untuk setiap menu
- ✅ Header dengan logo aplikasi
- ✅ Footer dengan informasi versi
- ✅ Overlay untuk close menu

**Cara Menggunakan:**
1. Klik icon hamburger (☰) di header
2. Menu akan slide dari kiri
3. Pilih screen yang ingin dituju
4. Menu otomatis tertutup setelah navigasi

**Catatan:** Untuk project yang lebih kompleks, disarankan menggunakan React Navigation library dengan Drawer Navigator.

## 📝 Detail dan Kerapian Kode

### Dokumentasi dengan JSDoc
Setiap komponen dan fungsi dilengkapi dokumentasi:
```javascript
/**
 * Komponen Button yang dapat digunakan kembali
 * @param {string} title - Teks pada button
 * @param {function} onPress - Fungsi yang dipanggil saat button ditekan
 * @param {string} variant - Varian button (primary, secondary, atau danger)
 */
```

### Import/Export yang Rapi
Menggunakan index.js untuk centralized exports:
```javascript
import { Header, Button, Card } from './components';
```

### Consistent Styling
- Menggunakan StyleSheet dari React Native
- Warna dan typography dari constants
- Naming convention yang jelas

## 🚀 Cara Menjalankan Template

### Opsi 1: Menggunakan Expo Snack (Recommended untuk Pemula)

**Langkah 1: Buka Expo Snack**
- Buka browser dan kunjungi [snack.expo.dev](https://snack.expo.dev)
- Klik "Create a new Snack"

**Langkah 2: Upload Template**
- Klik ikon folder di sidebar kiri
- Hapus file default yang ada
- Drag & drop semua folder dan file dari template ini ke Expo Snack
- Atau gunakan "Import Git Repository" jika template sudah ada di GitHub

**Langkah 3: Jalankan Aplikasi**

*Pilihan A - Menggunakan Smartphone:*
1. Install aplikasi **Expo Go** dari:
   - [Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent) untuk Android
   - [App Store](https://apps.apple.com/app/expo-go/id982107779) untuk iOS
2. Buka Expo Go di smartphone
3. Scan QR code yang muncul di Expo Snack
4. Aplikasi akan running di smartphone Anda!

*Pilihan B - Menggunakan Emulator di Browser:*
1. Klik tab "Android" atau "iOS" di sebelah kanan layar Expo Snack
2. Aplikasi akan berjalan di preview browser
3. (Catatan: Beberapa fitur mungkin terbatas di preview browser)

*Pilihan C - Menggunakan Web Preview:*
1. Klik tab "Web" di bagian atas
2. Aplikasi akan berjalan sebagai web app
3. Cocok untuk testing cepat UI

**Langkah 4: Live Reload**
- Setiap kali Anda mengubah kode, aplikasi akan otomatis reload
- Tidak perlu refresh manual!

### Opsi 2: Menjalankan Secara Lokal (Opsional)

Jika ingin development secara lokal di komputer:

**Persiapan:**
```bash
# Install Node.js terlebih dahulu dari nodejs.org
# Kemudian install Expo CLI
npm install -g expo-cli
```

**Langkah-langkah:**
```bash
# 1. Masuk ke folder project
cd expo-snack

# 2. Install dependencies
npm install

# 3. Jalankan development server
npx expo start
```

**Pilihan Running:**
- Tekan `a` - Buka di Android emulator
- Tekan `i` - Buka di iOS simulator (hanya Mac)
- Tekan `w` - Buka di web browser
- Scan QR code dengan Expo Go app untuk running di device fisik

### Untuk Pembelajaran:
1. **Pahami Struktur** - Lihat bagaimana file-file diorganisir
2. **Modifikasi Components** - Coba ubah warna, ukuran, atau style
3. **Tambah Fitur Baru** - Buat komponen atau screen baru
4. **Eksperimen** - Jangan takut untuk mencoba hal baru!

## 📚 Apa yang Bisa Dipelajari?

Dengan template ini, siswa akan belajar:

### 1. **HomeScreen - State Management & Counter**
   - Menggunakan `useState` untuk state management
   - Event handling dengan button
   - Conditional rendering
   - Navigation antar screen

### 2. **ListScreen - FlatList & Data Manipulation**
   - Menggunakan `FlatList` untuk render list
   - Filter dan manipulasi data array
   - Toggle state pada item
   - Delete dan add item
   - Conditional rendering untuk empty state

### 3. **ProfileScreen - Form & Validation**
   - Menggunakan `TextInput` untuk input data
   - Form validation
   - Email validation dengan regex
   - Multi-line text input
   - Display saved data

### 4. **AboutScreen - Layout & Composition**
   - Component composition
   - Nested components
   - Layout dengan Flexbox
   - Reusable sub-components

### React & JavaScript Concepts:
- **React Basics**
  - Components dan Props
  - State management dengan useState
  - Event handling
  - Conditional rendering

- **React Native UI**
  - View, Text, ScrollView
  - TouchableOpacity
  - TextInput
  - FlatList
  - StyleSheet
  - Flexbox layout

- **Best Practices**
  - Struktur folder yang terorganisir
  - Reusable components
  - Constants dan configuration
  - Code documentation dengan JSDoc
  - Props drilling untuk navigation

- **JavaScript Modern**
  - ES6+ syntax
  - Arrow functions
  - Destructuring
  - Template literals
  - Array methods (map, filter)
  - Spread operator

## 🎓 Tips untuk Pengajar

1. **Start Simple** - Mulai dengan menjelaskan App.js dan HomeScreen
2. **Show, Don't Tell** - Live coding untuk menambah fitur baru
3. **Encourage Exploration** - Biarkan siswa mengubah warna, teks, dll
4. **Build Together** - Buat project sederhana bersama (Todo List, Calculator, dll)
5. **Code Review** - Diskusikan kode yang ditulis siswa

## 🔧 Cara Mengkustomisasi Template

### 1. Mengubah Warna Aplikasi

**File:** `src/constants/Colors.js`

```javascript
export const Colors = {
  // Ubah warna primary (biru) menjadi ungu
  primary: '#9b59b6',      // Dari '#3498db' ke '#9b59b6'
  
  // Ubah warna secondary (hijau) menjadi orange
  secondary: '#e67e22',    // Dari '#2ecc71' ke '#e67e22'
  
  // Tambah warna custom sendiri
  customColor: '#ff6b6b',
  // ...
};
```

**Tips:** Gunakan color picker online seperti [coolors.co](https://coolors.co) untuk memilih warna yang bagus!

### 2. Mengubah Ukuran Font

**File:** `src/constants/Typography.js`

```javascript
export const Typography = {
  sizes: {
    small: 12,      // Dari 14 ke 12 (lebih kecil)
    medium: 18,     // Dari 16 ke 18 (lebih besar)
    large: 28,      // Dari 24 ke 28
    xlarge: 36,     // Dari 32 ke 36
  },
  // ...
};
```

### 3. Memodifikasi Komponen yang Ada

**Contoh: Mengubah Button**

**File:** `src/components/Button.js`

```javascript
// Tambah variant baru "success"
const styles = StyleSheet.create({
  button: {
    paddingVertical: 20,        // Dari 15 ke 20 (button lebih tinggi)
    paddingHorizontal: 40,      // Dari 30 ke 40 (button lebih lebar)
    borderRadius: 25,           // Dari 10 ke 25 (lebih rounded)
    // ...
  },
  // Tambah style baru untuk variant success
  success: {
    backgroundColor: Colors.success,
  },
  // ...
});
```

Kemudian gunakan variant baru:
```javascript
<Button title="Sukses!" onPress={handleClick} variant="success" />
```

### 4. Membuat Komponen Baru

**Langkah-langkah:**

**Step 1:** Buat file baru di `src/components/`

Contoh: `src/components/Avatar.js`
```javascript
import React from 'react';
import { View, Image, StyleSheet } from 'react-native';

/**
 * Komponen Avatar untuk menampilkan foto profil
 * @param {string} imageUri - URL gambar avatar
 * @param {number} size - Ukuran avatar (default 50)
 */
export default function Avatar({ imageUri, size = 50 }) {
  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Image 
        source={{ uri: imageUri }} 
        style={[styles.image, { width: size, height: size }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 999,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#ddd',
  },
  image: {
    borderRadius: 999,
  },
});
```

**Step 2:** Export komponen di `src/components/index.js`
```javascript
export { default as Header } from './Header';
export { default as Button } from './Button';
export { default as Card } from './Card';
export { default as Avatar } from './Avatar';  // Tambahkan ini
```

**Step 3:** Gunakan komponen baru di Screen
```javascript
import { Avatar } from '../components';

// Di dalam component
<Avatar 
  imageUri="https://via.placeholder.com/150" 
  size={80} 
/>
```

### 5. Membuat Screen Baru

**Langkah-langkah:**

**Step 1:** Buat file screen baru di `src/screens/`

Contoh: `src/screens/ProfileScreen.js`
```javascript
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Header, Card, Button } from '../components';
import { Colors } from '../constants';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Header title="Profile" />
      <Card title="Informasi User">
        <Text style={styles.text}>Nama: John Doe</Text>
        <Text style={styles.text}>Email: john@example.com</Text>
      </Card>
      <Button title="Edit Profile" onPress={() => alert('Edit!')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  text: {
    fontSize: 16,
    marginVertical: 5,
  },
});
```

**Step 2:** Export di `src/screens/index.js`
```javascript
export { default as HomeScreen } from './HomeScreen';
export { default as ProfileScreen } from './ProfileScreen';  // Tambahkan
```

**Step 3:** Gunakan di `App.js` (dengan navigation nanti)
```javascript
import ProfileScreen from './src/screens/ProfileScreen';

// Di dalam App component
<ProfileScreen />  // Ganti HomeScreen dengan ProfileScreen
```

### 6. Menambah Fungsi Utility Baru

**File:** `src/utils/helpers.js`

```javascript
// Tambahkan fungsi baru di akhir file

/**
 * formatCurrency - Format angka menjadi format mata uang Rupiah
 * @param {number} amount - Jumlah uang
 * @returns {string} - Format Rp 1.000.000
 */
export const formatCurrency = (amount) => {
  return `Rp ${amount.toLocaleString('id-ID')}`;
};

/**
 * getGreeting - Dapatkan sapaan berdasarkan waktu
 * @returns {string} - "Selamat Pagi/Siang/Sore/Malam"
 */
export const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Selamat Pagi';
  if (hour < 15) return 'Selamat Siang';
  if (hour < 18) return 'Selamat Sore';
  return 'Selamat Malam';
};
```

**Cara menggunakan:**
```javascript
import { formatCurrency, getGreeting } from '../utils';

// Di dalam component
const price = 150000;
console.log(formatCurrency(price));  // Output: Rp 150.000
console.log(getGreeting());          // Output: Selamat Pagi (tergantung waktu)
```

### 7. Mengubah Judul Aplikasi

**File:** `app.json`

```javascript
{
  "expo": {
    "name": "My Awesome App",        // Ubah nama aplikasi
    "slug": "my-awesome-app",        // Ubah slug (untuk URL)
    // ...
  }
}
```

**File:** `src/screens/HomeScreen.js`

```javascript
<Header title="Aplikasi Keren Saya" />  // Ubah judul di header
```

### 8. Menambah State Management

**Contoh menambah state di HomeScreen:**

```javascript
import React, { useState } from 'react';

export default function HomeScreen() {
  // State untuk input text
  const [name, setName] = useState('');
  
  // State untuk toggle
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  // State untuk list
  const [items, setItems] = useState([]);
  
  // Fungsi untuk menambah item
  const addItem = (newItem) => {
    setItems([...items, newItem]);
  };
  
  // ...rest of component
}
```

### 9. Tips Kustomisasi Lanjutan

**A. Customize Hamburger Menu**

Ubah warna dan style menu di `src/components/HamburgerMenu.js`:

```javascript
// Ubah warna header menu
menuHeader: {
  backgroundColor: Colors.secondary,  // Ganti warna header
  // ...
}

// Ubah lebar menu
const MENU_WIDTH = width * 0.85;  // Dari 0.75 ke 0.85 (lebih lebar)

// Ubah animasi
Animated.spring(slideAnim, {
  toValue: 0,
  tension: 80,      // Lebih cepat
  friction: 10,     // Lebih bouncy
}).start();
```

Tambah menu item baru:
```javascript
<MenuItem
  icon="⚙️"
  title="Settings"
  description="Pengaturan app"
  active={currentScreen === 'Settings'}
  onPress={() => handleNavigate('Settings')}
/>
```

**B. Tambah Icon dengan @expo/vector-icons**

Di Expo Snack, icon sudah tersedia. Cara pakai:
```javascript
import { Ionicons } from '@expo/vector-icons';

<Ionicons name="home" size={24} color={Colors.primary} />
```

**B. Tambah Image dari URL**
```javascript
import { Image } from 'react-native';

<Image 
  source={{ uri: 'https://picsum.photos/200/300' }}
  style={{ width: 200, height: 300 }}
/>
```

**C. Gunakan ScrollView untuk Konten Panjang**
```javascript
import { ScrollView } from 'react-native';

<ScrollView>
  {/* Konten panjang di sini */}
</ScrollView>
```

**D. Tambah TouchableOpacity untuk Interactive Elements**
```javascript
import { TouchableOpacity, Text } from 'react-native';

<TouchableOpacity onPress={() => alert('Clicked!')}>
  <Text>Klik Saya</Text>
</TouchableOpacity>
```

### 10. Debugging dan Testing

**Cara melihat Console Log:**
- Di Expo Snack: Buka tab "Logs" di bagian bawah
- Gunakan `console.log()` untuk debugging:
```javascript
console.log('Nilai counter:', counter);
console.log('User data:', userData);
```

**Cara menangani Error:**
```javascript
try {
  // Kode yang mungkin error
  const data = JSON.parse(jsonString);
} catch (error) {
  console.error('Error:', error);
  Alert.alert('Error', 'Terjadi kesalahan!');
}
```

## 📱 Compatibility

Template ini kompatibel dengan:
- ✅ Expo Snack (Web)
- ✅ Expo Go (iOS)
- ✅ Expo Go (Android)
- ✅ Web Browser

## 🔍 Troubleshooting - Mengatasi Masalah

### ❌ Problem: Aplikasi tidak muncul di HP setelah scan QR code

**Penyebab:** HP dan komputer tidak terhubung ke jaringan yang sama, atau menggunakan localhost yang tidak bisa diakses dari HP.

**Solusi 1 - Gunakan Tunnel Mode (Recommended):**
```bash
npx expo start --tunnel
```
- Tunnel mode membuat aplikasi bisa diakses dari mana saja
- Tidak perlu satu WiFi yang sama
- Tunggu sampai muncul "Tunnel ready" di terminal
- Scan QR code yang baru muncul

**Solusi 2 - Pastikan Satu WiFi:**
- Pastikan HP dan komputer terhubung ke WiFi yang sama
- Jalankan `npx expo start` (tanpa tunnel)
- Router WiFi harus mengizinkan komunikasi antar device (tidak block)

**Solusi 3 - Gunakan LAN Mode:**
```bash
npx expo start --lan
```
- Mode ini menggunakan IP address lokal
- HP dan komputer harus di network yang sama

### ❌ Problem: Error "Cannot find module" di web

**Penyebab:** Dependencies untuk web belum terinstall.

**Solusi:**
```bash
npx expo install react-native-web react-dom @expo/metro-runtime
```

### ❌ Problem: Error "Unable to resolve asset"

**Penyebab:** File asset (icon, splash screen) yang didefinisikan di app.json tidak ada.

**Solusi 1 - Hapus referensi asset (untuk development):**
Edit `app.json` dan hapus bagian icon, splash image, dll. Lihat file app.json di template ini.

**Solusi 2 - Tambahkan file asset:**
- Buat folder `assets/` di root project
- Tambahkan file icon.png, splash.png sesuai kebutuhan

### ❌ Problem: Warning "packages should be updated"

**Penyebab:** Versi package tidak sesuai dengan versi Expo SDK.

**Solusi:**
```bash
npx expo install --fix
```
Atau install manual package yang diminta:
```bash
npx expo install react-native@0.74.5
```

### ❌ Problem: Server tidak bisa diakses / stuck

**Solusi:**
1. Stop semua proses Node.js yang running:
```bash
# Windows PowerShell
Stop-Process -Name "node" -Force
```

2. Clear cache dan restart:
```bash
npx expo start --clear
```

3. Jika masih error, hapus node_modules dan install ulang:
```bash
rm -r node_modules
npm install
npx expo start
```

### ❌ Problem: QR Code tidak terbaca oleh Expo Go

**Solusi:**
1. Pastikan Expo Go sudah terinstall dan up-to-date
2. Coba manual: Di Expo Go app, ketuk "Enter URL manually"
3. Masukkan URL yang muncul di terminal (contoh: `exp://toxezke-anonymous-8081.exp.direct`)
4. Pastikan cahaya cukup terang saat scan QR code
5. Zoom out browser jika QR code terpotong

### ❌ Problem: App crash atau blank screen di HP

**Penyebab:** Biasanya karena error di kode.

**Solusi:**
1. Lihat error di terminal (bukan di HP)
2. Shake HP untuk buka Dev Menu
3. Pilih "Reload" atau "Debug Remote JS"
4. Check console log di terminal untuk error message
5. Pastikan semua import sudah benar

### 💡 Tips Debugging:

**Lihat Log Error:**
```javascript
// Tambahkan console.log untuk debugging
console.log('Data:', yourData);
console.error('Error terjadi:', error);
```

**Test di Web dulu:**
```bash
npm run web
```
- Lebih mudah debugging di browser
- Bisa lihat console di DevTools (F12)
- Fix error di web dulu baru test di HP

**Restart Development Server:**
```bash
# Di terminal yang running expo
Tekan: r (reload)
Tekan: c (clear cache)
```

**Network Issues:**
- Matikan VPN jika ada
- Matikan firewall sementara untuk testing
- Pastikan antivirus tidak block port 8081

## 🤝 Support

Untuk pertanyaan atau bantuan:
- Tanyakan ke pengajar
- Baca dokumentasi [React Native](https://reactnative.dev/)
- Baca dokumentasi [Expo](https://docs.expo.dev/)

## 📜 License

Template ini bebas digunakan untuk keperluan pembelajaran.

---

**Selamat Belajar! 🎉**

Dibuat dengan ❤️ untuk pembelajaran Android App Development di Timedoor Academy
