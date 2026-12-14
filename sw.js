// Service worker : le site reste consultable hors ligne une fois visité
const VERSION = "sanctuaire-v10";
const FICHIERS = [
  "./", "index.html", "chronologie.html", "quiz.html", "memoire.html", "duel.html",
  "ton-chevalier.html", "trophees.html", "sanctuaire.html", "bronzes.html", "aventure.html", "creer.html", "avent.html", "404.html",
  "css/style.css?v=10", "js/data.js?v=10", "js/main.js?v=10", "js/activites.js?v=10", "js/duel.js?v=10",
  "js/sanctuaire.js?v=10", "js/bronzes.js?v=10", "js/aventure.js?v=10", "js/creer.js?v=10", "js/avent.js?v=10",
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
    // « no-cache » : on revérifie toujours auprès du serveur (pas de vieux fichier du cache HTTP)
    fetch(req, { cache: "no-cache" })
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
