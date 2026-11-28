importScripts('https://www.gstatic.com/firebasejs/12.0.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/12.0.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyA4ekMcGRaPhoGPTybiuqIKopJPky7GH8Q",
  authDomain: "barhat-dance-studio.firebaseapp.com",
  projectId: "barhat-dance-studio",
  storageBucket: "barhat-dance-studio.firebasestorage.app",
  messagingSenderId: "201807740039",
  appId: "1:201807740039:web:4abdd8ce611555def64c22",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || 'Бархат';
  const options = {
    body: payload.notification?.body || 'Изменилось расписание занятий',
    icon: '/barhat-web/icon.png',
    data: payload.data || {},
  };

  self.registration.showNotification(title, options);
});