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
  const d = payload.data || {};
  const title = (payload.notification && payload.notification.title) || d.title || "JOMBO RIDER";
  self.registration.showNotification(title, {
    body: (payload.notification && payload.notification.body) || d.body || "",
    icon: "/icons/icon-192.png",
    badge: "/icons/icon-192.png",
    tag: d.msgId || d.rideId || "jombo",
    renotify: true,
    requireInteraction: d.type === "ride",
    data: { type: d.type || "", rideId: d.rideId || "", msgId: d.msgId || "", threadUid: d.threadUid || "" },
    actions: d.type === "ride" ? [
      { action: "accept", title: "✅ Kubali" },
      { action: "reject", title: "❌ Kataa" }
    ] : []
  });
});

self.addEventListener("notificationclick", function(event) {
  event.notification.close();
  const d = event.notification.data || {};
  let url = "/";
  if (d.type === "chat") url = "/?chat=" + encodeURIComponent(d.threadUid) + "&msg=" + encodeURIComponent(d.msgId || "");
  else if (d.rideId) url = "/?rideId=" + encodeURIComponent(d.rideId);
  if ((event.action === "accept" || event.action === "reject") && d.rideId) {
    url = "/?action=" + event.action + "&rideId=" + encodeURIComponent(d.rideId);
  }
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then(function(list) {
      for (const c of list) {
        if ("navigate" in c) { c.navigate(url); return c.focus(); }
      }
      return clients.openWindow(url);
    })
  );
});
