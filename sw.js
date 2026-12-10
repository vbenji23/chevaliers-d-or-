// Service worker : le site reste consultable hors ligne une fois visité
const VERSION = "sanctuaire-v5";
const FICHIERS = [
  "./", "index.html", "chronologie.html", "quiz.html", "memoire.html", "duel.html",
  "ton-chevalier.html", "trophees.html", "sanctuaire.html", "bronzes.html", "404.html",
  "css/style.css", "js/data.js", "js/main.js", "js/activites.js", "js/duel.js", "js/sanctuaire.js", "js/bronzes.js",
  "favicon.svg", "manifest.webmanifest", "icons/icone-192.png", "icons/icone-512.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});

// Supprime les anciennes versions du cache
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((cles) => Promise.all(cles.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Réseau d'abord (contenu toujours à jour), cache en secours hors ligne
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req)
      .then((rep) => {
        if (rep.ok) {
          const copie = rep.clone();
          caches.open(VERSION).then((c) => c.put(req, copie));
        }
        return rep;
      })
      .catch(() =>
        caches.match(req, { ignoreSearch: true })
          .then((r) => r || (req.mode === "navigate" ? caches.match("index.html") : Response.error()))
      )
  );
});
