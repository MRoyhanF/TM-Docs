# TIMEDOOR - Project Collection

Repositori ini berisi kumpulan project-project pembelajaran dan pengembangan aplikasi dari TIMEDOOR Academy.

## 📂 Struktur Folder

### KIDS
Project-project untuk pembelajaran anak-anak.

### TEENS
Project-project untuk pembelajaran remaja, khususnya pengembangan aplikasi mobile.

#### Android App Dev 16
Kumpulan project React Native & Expo untuk pembelajaran Android App Development:

1. **expo-snack-template**
   - Template dasar Expo Snack
   - Berisi komponen-komponen UI reusable (Button, Card, Header, HamburgerMenu)
   - Screen examples: Home, About, List, Profile
   - [Lihat panduan screens](TEENS/Android%20App%20Dev%2016/expo-snack-template/SCREENS_GUIDE.md)

2. **ig**
   - Project Instagram Clone dengan TypeScript
   - Fitur: Instagram Home Screen, Story, Feed
   - Implementasi Guess The Country game
   - Tab-based navigation

3. **MovieCollection**
   - Aplikasi koleksi film
   - Pembelajaran pengelolaan data dan tampilan list

4. **Stack Navigation**
   - Pembelajaran Stack Navigation di React Native
   - Implementasi Guess The Country Game
   - Screen: GuessTheCountryScreen, WinScreen

## 🛠️ Teknologi yang Digunakan

- **React Native** - Framework untuk mobile app development
- **Expo** - Platform untuk mempermudah development React Native
- **TypeScript** - Untuk project dengan type safety
- **React Navigation** - Untuk navigasi antar screen

## 📝 Git Management

Setiap project memiliki `.gitignore` sendiri yang mengexclude:
- `node_modules/` - Dependencies npm/yarn
- `.expo/` - Cache Expo
- `dist/` & `web-build/` - Build artifacts
- Environment files (`.env*.local`)
- Native build folders (`/ios`, `/android`)
- Debug logs dan file temporary

## 🚀 Cara Menggunakan

### Setup Project
```bash
# Masuk ke folder project yang ingin dijalankan
cd "TEENS/Android App Dev 16/[nama-project]"

# Install dependencies
npm install
# atau
yarn install
```

### Menjalankan Project
```bash
# Jalankan dengan Expo
npm start
# atau
expo start
```

### Scan QR Code
Gunakan aplikasi Expo Go di smartphone untuk scan QR code dan melihat aplikasi berjalan.

## 📖 Dokumentasi Tambahan

Setiap project memiliki `README.md` sendiri dengan informasi spesifik tentang project tersebut.

## 👨‍💻 Development Guidelines

- Pastikan selalu menjalankan `npm install` atau `yarn install` sebelum menjalankan project
- Jangan commit folder `node_modules/`, `.expo/`, atau build artifacts
- Gunakan environment file untuk konfigurasi sensitif
- Update README project jika ada perubahan signifikan

## 📄 License

Project-project ini dibuat untuk keperluan pembelajaran di TIMEDOOR Academy.

---

**TIMEDOOR Academy** - Empowering the next generation of developers
