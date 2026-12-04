
self.addEventListener("install", event => {
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("notificationclick", event => {
  event.notification.close();

  event.waitUntil(
    self.clients.matchAll({
      type: "window",
      includeUncontrolled: true
    }).then(clients => {
      for (const client of clients) {
        if ("focus" in client) return client.focus();
      }

      return self.clients.openWindow("./");
    })
  );
});

// Recebe notificações push quando houver
// um servidor autorizado enviando mensagens.
self.addEventListener("push", event => {
  let data = {};

  try {
    data = event.data ? event.data.json() : {};
  } catch(e) {}

  event.waitUntil(
    self.registration.showNotification(
      data.title || "Pix Alerta • SIMULAÇÃO",
      {
        body: data.body || "Nova notificação de demonstração.",
        tag: "pix-alerta-push"
      }
    )
  );
});
