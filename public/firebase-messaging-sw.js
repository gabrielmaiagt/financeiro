
// Import the Firebase app and messaging services
importScripts('https://www.gstatic.com/firebasejs/9.15.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.15.0/firebase-messaging-compat.js');

// --- IMPORTANT ---
// This file cannot use environment variables. You must copy the values
// from your /src/firebase/config.ts file here.
const firebaseConfig = {
  apiKey: "AIzaSyBSNeb5NQRxbqRffdxT0UzEgq7ysggB12s",
  authDomain: "studio-6692153313-b653e.firebaseapp.com",
  projectId: "studio-6692153313-b653e",
  appId: "1:549989476303:web:39abb8c2d1cdf27b4954ba",
  messagingSenderId: "549989476303",
};
// --- END IMPORTANT ---


// Initialize the Firebase app in the service worker
firebase.initializeApp(firebaseConfig);

// Retrieve an instance of Firebase Messaging so that it can handle background messages.
const messaging = firebase.messaging();

// Handler for background messages
messaging.onBackgroundMessage((payload) => {
  console.log('[firebase-messaging-sw.js] Received background message ', payload);
  
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/icon-192x192.png' // Or the path to your app icon
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
