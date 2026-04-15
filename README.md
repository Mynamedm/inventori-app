
Copy

# 📦 Inventori App
 
Aplikasi manajemen inventori berbasis web. Mendukung Firebase Firestore sebagai database utama, dengan fallback otomatis ke `localStorage` jika Firebase belum dikonfigurasi.
 
---
 
## 🚀 Cara Menjalankan
 
1. Clone repository
   ```bash
   git clone https://github.com/Mynamedm/inventori-app.git
   ```
2. Masuk ke folder project
   ```bash
   cd inventori-app
   ```
3. Buka `index.html` di browser *(atau gunakan Live Server di VS Code)*
---
 
## 🔥 Setup Firebase (Opsional)
 
1. Buat project di [Firebase Console](https://console.firebase.google.com/)
2. Aktifkan **Firestore Database** dan **Storage**
3. Salin konfigurasi dari **Project Settings → Your Apps → Web App**
4. Tempelkan ke file `js/firebase.js`:
   ```javascript
   const firebaseConfig = {
     apiKey: "YOUR_API_KEY",
     authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
     projectId: "YOUR_PROJECT_ID",
     storageBucket: "YOUR_PROJECT_ID.appspot.com",
     messagingSenderId: "YOUR_SENDER_ID",
     appId: "YOUR_APP_ID"
   };
   ```
 
---
 
## 📝 Catatan
 
- Tanpa Firebase, data tersimpan di `localStorage` (hanya lokal, tidak tersinkronisasi antar perangkat)
- Cocok untuk skala kecil: sekolah, UKM, atau organisasi
