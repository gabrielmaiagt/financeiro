// Define um nome e versão para o cache
const CACHE_NAME = 'painel-financeiro-cache-v1';
// Lista de URLs para pré-cache (arquivos essenciais do app)
const urlsToCache = [
  '/',
  '/manifest.json',
  '/icon-192x192.png',
  '/icon-512x512.png',
  '/admin'
  // Adicione aqui outros assets estáticos importantes que você queira que funcionem offline
];

// Instala o Service Worker e faz o pré-cache dos assets
self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Cache aberto');
        return cache.addAll(urlsToCache);
      })
  );
});

// Intercepta requisições de rede
self.addEventListener('fetch', event => {
    // Ignora requisições que não são GET ou que são de extensões
    if (event.request.method !== 'GET' || !event.request.url.startsWith('http')) {
        return;
    }
  
    event.respondWith(
        caches.match(event.request)
        .then(response => {
            // Se o recurso estiver no cache, retorna ele
            if (response) {
            return response;
            }

            // Clona a requisição. A requisição é um stream e só pode ser consumida uma vez.
            const fetchRequest = event.request.clone();

            return fetch(fetchRequest).then(
            response => {
                // Verifica se recebemos uma resposta válida
                if (!response || response.status !== 200 || response.type !== 'basic') {
                return response;
                }

                // Clona a resposta. A resposta é um stream e só pode ser consumida uma vez.
                const responseToCache = response.clone();

                caches.open(CACHE_NAME)
                .then(cache => {
                    cache.put(event.request, responseToCache);
                });

                return response;
            }
            );
        })
    );
});


// Ativa o Service Worker e limpa caches antigos
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});


// Importa os scripts do Firebase
self.importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
self.importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

// Configuração do Firebase
// Os valores são injetados aqui, mas devem ser gerenciados de forma segura
const firebaseConfig = {
    apiKey: "AIzaSyBSNeb5NQRxbqRffdxT0UzEgq7ysggB12s",
    authDomain: "studio-6692153313-b653e.firebaseapp.com",
    projectId: "studio-6692153313-b653e",
    storageBucket: "studio-6692153313-b653e.appspot.com",
    messagingSenderId: "549989476303",
    appId: "1:549989476303:web:39abb8c2d1cdf27b4954ba",
};


// Inicializa o Firebase
firebase.initializeApp(firebaseConfig);

// Obtém a instância do Messaging
const messaging = firebase.messaging();

// Lida com mensagens em segundo plano
messaging.onBackgroundMessage(payload => {
  console.log('[firebase-messaging-sw.js] Received background message ', payload);
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/icon-192x192.png'
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
