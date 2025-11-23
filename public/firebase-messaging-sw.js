
// Import the Firebase app and messaging libraries
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "studio-6692153313-b653e",
  "appId": "1:549989476303:web:39abb8c2d1cdf27b4954ba",
  "apiKey": "AIzaSyBSNeb5NQRxbqRffdxT0UzEgq7ysggB12s",
  "authDomain": "studio-6692153313-b653e.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "549989476303"
};


// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Get a messaging instance
const messaging = firebase.messaging();

// Set a background message handler to display notifications
messaging.onBackgroundMessage((payload) => {
  console.log('[firebase-messaging-sw.js] Received background message ', payload);

  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: payload.notification.icon || '/icon-192x192.png',
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
