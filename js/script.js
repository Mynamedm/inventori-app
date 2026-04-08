// =========================================================
// STATE
// =========================================================
let inventory = [];
let historyData = [];
let selectedPhotosBase64 = [];
let editingId = null;
let unsubscribeInventory = null;
let unsubscribeHistory = null;
let firebaseReady = false;
let F = null; // firebase helpers

// =========================================================
// FIREBASE INIT
// =========================================================
window.addEventListener('firebase-ready', async () => {
  F = window._firebase;
  firebaseReady = F.isFirebaseReady;

  if (firebaseReady) {
    document.getElementById('status-dot').className = 'status-dot online';
    document.getElementById('status-text').textContent = 'Tersambung ke Cloud ☁️';
    startRealtimeSync();
  } else {
    document.getElementById('status-dot').className = 'status-dot offline';
    document.getElementById('status-text').textContent = 'Mode Lokal ⚠️';
    showSetupBanner();
    loadLocalFallback();
  }
});

// Timeout fallback jika Firebase tidak siap dalam 4 detik
setTimeout(() => {
  if (!firebaseReady) {
    document.getElementById('status-dot').className = 'status-dot offline';
    document.getElementById('status-text').textContent = 'Mode Lokal ⚠️';
    showSetupBanner();
    loadLocalFallback();
  }
}, 4000);