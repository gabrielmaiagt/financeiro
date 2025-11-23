// DO NOT USE import, it's not supported in service workers.
// Use importScripts instead.
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

// Initialize the Firebase app in the service worker by passing in
// the messagingSenderId.
firebase.initializeApp({
  apiKey: "AIzaSyBSNeb5NQRxbqRffdxT0UzEgq7ysggB12s",
  authDomain: "studio-6692153313-b653e.firebaseapp.com",
  projectId: "studio-6692153313-b653e",
  storageBucket: "studio-6692153313-b653e.appspot.com",
  messagingSenderId: "549989476303",
  appId: "1:549989476303:web:39abb8c2d1cdf27b4954ba",
  measurementId: ""
});

// Retrieve an instance of Firebase Messaging so that it can handle background
// messages.
const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log(
    '[firebase-messaging-sw.js] Received background message ',
    payload
  );
  // Customize notification here
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/icon-192x192.png'
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
