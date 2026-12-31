importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyCD1JZ8aHURpRJO9v-L19PTwOqviv5-O2s",
  authDomain: "jombo-rider.firebaseapp.com",
  projectId: "jombo-rider",
  storageBucket: "jombo-rider.firebasestorage.app",
  messagingSenderId: "676236829773",
  appId: "1:676236829773:web:a105b37c32e6e5979a6804"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(function(payload) {
  const title = (payload.notification && payload.notification.title) || "JOMBO RIDER";
  const options = {
    body: (payload.notification && payload.notification.body) || "",
    icon: "icon-192.png",
    badge: "icon-192.png",
    data: { url: (payload.data && payload.data.url) || "/" }
  };
  self.registration.showNotification(title, options);
});

self.addEventListener("notificationclick", function(event) {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || "/";
  event.waitUntil(clients.openWindow(url));
});
