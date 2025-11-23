// Importa os scripts do Firebase necessários a partir da CDN
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

// A configuração do seu projeto Firebase (obtida do seu app)
// É seguro expor essas chaves em um Service Worker
const firebaseConfig = {
  "projectId": "studio-6692153313-b653e",
  "appId": "1:549989476303:web:39abb8c2d1cdf27b4954ba",
  "apiKey": "AIzaSyBSNeb5NQRxbqRffdxT0UzEgq7ysggB12s",
  "authDomain": "studio-6692153313-b653e.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "549989476303"
};

// Inicializa o app Firebase
firebase.initializeApp(firebaseConfig);

// Obtém a instância do Messaging
const messaging = firebase.messaging();

// Adiciona um manipulador para exibir as notificações recebidas em segundo plano
messaging.onBackgroundMessage((payload) => {
  console.log('[firebase-messaging-sw.js] Received background message ', payload);
  
  // Extrai o título e as opções da notificação do payload
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: payload.notification.icon || '/icon-192x192.png'
  };

  // Exibe a notificação para o usuário
  self.registration.showNotification(notificationTitle, notificationOptions);
});
