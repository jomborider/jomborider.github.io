importScripts("https://www.gstatic.com/firebasejs/10.12.5/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.5/firebase-messaging-compat.js");
firebase.initializeApp({apiKey:"AIzaSyCD1JZ8aHURpRJO9v-L19PTwOqviv5-O2s",authDomain:"jombo-rider.firebaseapp.com",projectId:"jombo-rider",storageBucket:"jombo-rider.firebasestorage.app",messagingSenderId:"676236829773",appId:"1:676236829773:web:a105b37c32e6e5979a6804"});
const messaging=firebase.messaging();
messaging.onBackgroundMessage(p=>{
self.registration.showNotification(p.notification?.title||"JOMBO RIDER",{
body:p.notification?.body||"",icon:"icon-192.png",badge:"icon-192.png",
data:{url:(p.fcmOptions&&p.fcmOptions.link)||"/"}})});
self.addEventListener("notificationclick",e=>{e.notification.close();
e.waitUntil(clients.openWindow(e.notification.data.url||"/"))});
