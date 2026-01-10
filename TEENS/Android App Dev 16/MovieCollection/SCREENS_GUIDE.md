# 📱 Panduan Screens - Expo Snack Template

Template ini memiliki 4 screen yang berbeda untuk pembelajaran. Setiap screen menunjukkan konsep React Native yang berbeda.

## 🏠 HomeScreen - Layar Utama

### Apa yang ditampilkan?
- Welcome message
- Menu navigasi ke screen lain
- Counter app (increment, decrement, reset)
- Info fitur template

### Konsep yang dipelajari:
- ✅ useState untuk state management
- ✅ Event handling dengan onPress
- ✅ Alert dialog
- ✅ Props untuk navigation
- ✅ ScrollView untuk konten yang panjang

### Cara kerja Counter:
```javascript
const [counter, setCounter] = useState(0);

const handleIncrement = () => {
  setCounter(counter + 1);  // Tambah 1
};

const handleDecrement = () => {
  setCounter(counter - 1);  // Kurang 1
};
```

### Tugas untuk Siswa:
1. Ubah nilai awal counter dari 0 ke angka lain
2. Buat button untuk tambah 5 sekaligus
3. Tambah fitur agar counter tidak bisa negatif
4. Ubah warna counter berdasarkan nilainya

---

## 📋 ListScreen - Task List dengan FlatList

### Apa yang ditampilkan?
- Daftar task dengan checkbox
- Statistik (Total, Selesai, Pending)
- Filter: All, Completed, Pending
- Button untuk tambah dan hapus task
- Priority badge untuk setiap task

### Konsep yang dipelajari:
- ✅ FlatList untuk menampilkan list
- ✅ Array methods (map, filter)
- ✅ Toggle state pada item
- ✅ Conditional rendering
- ✅ TouchableOpacity untuk interaksi
- ✅ Complex state management

### Data Structure:
```javascript
{
  id: '1',
  title: 'Belajar React Native',
  completed: false,
  priority: 'high'  // high, medium, low
}
```

### Fitur Utama:

**1. Toggle Complete:**
```javascript
const toggleTask = (id) => {
  setTasks(tasks.map(task => 
    task.id === id ? { ...task, completed: !task.completed } : task
  ));
};
```

**2. Filter Tasks:**
```javascript
const getFilteredTasks = () => {
  if (filter === 'completed') {
    return tasks.filter(task => task.completed);
  } else if (filter === 'pending') {
    return tasks.filter(task => !task.completed);
  }
  return tasks;
};
```

**3. Delete Task:**
```javascript
const deleteTask = (id) => {
  setTasks(tasks.filter(task => task.id !== id));
};
```

### Tugas untuk Siswa:
1. Tambah field "dueDate" untuk deadline task
2. Buat sorting berdasarkan priority
3. Tambah fitur edit task title
4. Buat counter untuk berapa task sudah selesai hari ini
5. Tambah kategori task (Work, Personal, Study)

---

## 👤 ProfileScreen - Form Input & Validation

### Apa yang ditampilkan?
- Form input untuk profile (nama, email, umur, bio)
- Validasi untuk setiap field
- Display profile yang sudah disimpan
- Tips penggunaan form

### Konsep yang dipelajari:
- ✅ TextInput component
- ✅ Form validation
- ✅ Email validation dengan regex
- ✅ Multiple useState
- ✅ KeyboardType untuk input khusus
- ✅ Multiline text input

### Input Fields:

**1. Text Input (Nama):**
```javascript
<TextInput
  style={styles.input}
  placeholder="Masukkan nama lengkap"
  value={name}
  onChangeText={setName}
/>
```

**2. Email Input:**
```javascript
<TextInput
  style={styles.input}
  placeholder="contoh@email.com"
  value={email}
  onChangeText={setEmail}
  keyboardType="email-address"
  autoCapitalize="none"
/>
```

**3. Numeric Input (Umur):**
```javascript
<TextInput
  style={styles.input}
  value={age}
  onChangeText={setAge}
  keyboardType="numeric"
/>
```

**4. Multiline (Bio):**
```javascript
<TextInput
  style={[styles.input, styles.textArea]}
  value={bio}
  onChangeText={setBio}
  multiline
  numberOfLines={4}
/>
```

### Validasi:

**Email Validation:**
```javascript
import { validateEmail } from '../utils';

if (!validateEmail(email)) {
  Alert.alert('Error', 'Format email tidak valid!');
  return;
}
```

**Number Validation:**
```javascript
if (age && (isNaN(age) || age < 1 || age > 150)) {
  Alert.alert('Error', 'Umur harus berupa angka antara 1-150!');
  return;
}
```

### Tugas untuk Siswa:
1. Tambah field phone number dengan validasi
2. Tambah field password dengan show/hide toggle
3. Buat validasi nama minimal 3 karakter
4. Tambah field tanggal lahir dengan date picker
5. Simpan data ke AsyncStorage agar persistent

---

## ℹ️ AboutScreen - Informasi Aplikasi

### Apa yang ditampilkan?
- Logo aplikasi (emoji placeholder)
- Nama dan versi aplikasi
- Deskripsi template
- List fitur
- Teknologi yang digunakan
- Informasi creator

### Konsep yang dipelajari:
- ✅ Component composition
- ✅ Nested components
- ✅ Reusable sub-components
- ✅ Layout design dengan flexbox
- ✅ Styling yang konsisten

### Sub-Components:

**FeatureItem Component:**
```javascript
function FeatureItem({ icon, text }) {
  return (
    <View style={styles.featureItem}>
      <Text style={styles.featureIcon}>{icon}</Text>
      <Text style={styles.featureText}>{text}</Text>
    </View>
  );
}

// Penggunaan:
<FeatureItem icon="✅" text="Struktur folder yang rapi" />
```

**TechItem Component:**
```javascript
function TechItem({ name, description }) {
  return (
    <View style={styles.techItem}>
      <Text style={styles.techName}>{name}</Text>
      <Text style={styles.techDesc}>{description}</Text>
    </View>
  );
}
```

### Tugas untuk Siswa:
1. Ganti emoji logo dengan Image component
2. Tambah link ke GitHub atau website
3. Tambah section "Contact Us" dengan email
4. Buat animasi untuk logo
5. Tambah changelog atau update history

---

## 🧭 Navigation System

### Cara Kerja Hamburger Menu:

Template ini menggunakan **Hamburger Menu** dengan sidebar navigation yang modern dan smooth.

**Di App.js:**
```javascript
const [currentScreen, setCurrentScreen] = useState('Home');
const [menuVisible, setMenuVisible] = useState(false);

const toggleMenu = () => {
  setMenuVisible(!menuVisible);
};

const closeMenu = () => {
  setMenuVisible(false);
};

// Pass props ke screen
<HomeScreen onNavigate={navigateToScreen} onMenuPress={toggleMenu} />

// Render HamburgerMenu
<HamburgerMenu
  visible={menuVisible}
  onClose={closeMenu}
  onNavigate={navigateToScreen}
  currentScreen={currentScreen}
/>
```

**Fitur Hamburger Menu:**
- ✅ **Slide Animation** - Menu slide smooth dari kiri dengan Animated API
- ✅ **Active Indicator** - Tanda visual untuk screen yang sedang aktif
- ✅ **Icon & Description** - Setiap menu punya icon dan deskripsi
- ✅ **Overlay** - Background overlay untuk close menu
- ✅ **Header & Footer** - Logo aplikasi dan informasi versi

**Cara Menggunakan:**
1. Klik icon hamburger (☰) di header setiap screen
2. Menu akan slide dari kiri dengan animasi smooth
3. Pilih screen yang ingin dituju
4. Menu otomatis tertutup setelah navigasi
5. Atau klik di luar menu untuk menutup

**Komponen HamburgerMenu:**

**Props:**
```javascript
<HamburgerMenu
  visible={boolean}        // Status menu terbuka/tertutup
  onClose={function}       // Fungsi untuk menutup menu
  onNavigate={function}    // Fungsi untuk navigasi
  currentScreen={string}   // Screen yang sedang aktif
/>
```

**MenuItem Structure:**
```javascript
function MenuItem({ icon, title, description, active, onPress }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <Text>{icon}</Text>
      <Text>{title}</Text>
      <Text>{description}</Text>
      {active && <View style={activeIndicator} />}
    </TouchableOpacity>
  );
}
```

**Animation:**
```javascript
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
```

### Cara Kerja Navigation (Old - Button Based):

**Di Screen Component:**
```javascript
export default function HomeScreen({ onNavigate, onMenuPress }) {
  return (
    <View>
      <Header title="Home" onMenuPress={onMenuPress} />
      {/* Content */}
    </View>
  );
}
```

### Screen Names:
- `'Home'` - HomeScreen
- `'List'` - ListScreen  
- `'Profile'` - ProfileScreen
- `'About'` - AboutScreen

### Tugas untuk Siswa:
1. Buat screen baru (misalnya SettingsScreen) dan tambahkan ke menu
2. Ubah animasi menu (coba fade atau scale)
3. Tambah gesture swipe untuk buka/tutup menu
4. Buat menu dengan tab navigation di bottom
5. Implementasi React Navigation library untuk production
6. Tambah badge notifikasi di menu item
7. Buat theme switcher (light/dark mode) di menu

---

## 💡 Tips Pembelajaran

### Untuk Pengajar:
1. **Mulai dari HomeScreen** - Paling sederhana
2. **Lanjut ke AboutScreen** - Belajar layout
3. **Kemudian ListScreen** - Data manipulation
4. **Terakhir ProfileScreen** - Form handling

### Untuk Siswa:
1. Baca kode di setiap screen
2. Coba ubah text, warna, atau style
3. Tambah fitur baru secara bertahap
4. Jangan takut error - belajar dari error!
5. Gunakan console.log untuk debugging

### Debugging:
```javascript
// Tambahkan di dalam function
console.log('Counter value:', counter);
console.log('Tasks:', tasks);
console.log('Form data:', { name, email, age });
```

---

## 🚀 Challenge Projects

Setelah memahami semua screen, coba buat project berikut:

### Beginner:
1. **Calculator App** - Gunakan konsep dari Counter
2. **Notes App** - Gunakan konsep dari ListScreen
3. **BMI Calculator** - Gunakan konsep dari ProfileScreen

### Intermediate:
1. **Todo App dengan Categories** - Kombinasi List + Form
2. **Expense Tracker** - List + Form + Statistics
3. **Recipe Book** - List dengan detail page

### Advanced:
1. **Shopping Cart** - Multiple screens dengan shared state
2. **Social Media Feed** - FlatList + Images + Comments
3. **Weather App** - API integration + Multiple screens

---

**Selamat Belajar!** 🎉

Jangan lupa eksplorasi dan modifikasi setiap screen untuk memahami konsepnya lebih dalam!
