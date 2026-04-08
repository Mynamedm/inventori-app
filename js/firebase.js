// firebase.js (MODULE)

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getFirestore, collection, addDoc, getDocs,
  updateDoc, deleteDoc, doc, onSnapshot,
  serverTimestamp, query, orderBy
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

import {
  getStorage, ref, uploadString,
  getDownloadURL, deleteObject
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-storage.js";

// ================= CONFIG =================
const firebaseConfig = {
  apiKey: "GANTI_API_KEY_ANDA",
  authDomain: "GANTI_PROJECT_ID.firebaseapp.com",
  projectId: "GANTI_PROJECT_ID",
  storageBucket: "GANTI_PROJECT_ID.appspot.com",
  messagingSenderId: "GANTI_MESSAGING_SENDER_ID",
  appId: "GANTI_APP_ID"
};

// ================= INIT =================
let db, storage, isFirebaseReady = false;

try {
  const app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  storage = getStorage(app);
  isFirebaseReady = true;
  console.log("✅ Firebase terhubung!");
} catch (e) {
  console.warn("⚠️ Firebase belum dikonfigurasi.");
}

// ================= EXPORT GLOBAL =================
window._firebase = {
  db, storage, isFirebaseReady,
  collection, addDoc, getDocs,
  updateDoc, deleteDoc, doc,
  onSnapshot, serverTimestamp,
  query, orderBy,
  ref, uploadString,
  getDownloadURL, deleteObject
};

// trigger event
window.dispatchEvent(new Event('firebase-ready'));