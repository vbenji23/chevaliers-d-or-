// Petit serveur Express pour lancer le site en local
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const RACINE = __dirname;

// Ne servir que les fichiers du site (pas server.js, package.json, .git…)
app.use("/css", express.static(path.join(RACINE, "css")));
app.use("/js", express.static(path.join(RACINE, "js")));

// Pages du site (liste blanche)
const PAGES = ["index", "chronologie", "quiz", "memoire", "duel", "ton-chevalier", "trophees", "sanctuaire", "bronzes", "aventure", "creer", "avent"];

app.get("/", (req, res) => res.sendFile(path.join(RACINE, "index.html")));
app.use("/icons", express.static(path.join(RACINE, "icons")));
for (const fichier of ["favicon.svg", "manifest.webmanifest", "sw.js"]) {
  app.get(`/${fichier}`, (req, res) => res.sendFile(path.join(RACINE, fichier)));
}
for (const page of PAGES) {
  app.get([`/${page}`, `/${page}.html`], (req, res) =>
    res.sendFile(path.join(RACINE, `${page}.html`))
  );
}

// Page introuvable → retour à l'accueil
// (404.html est prévue pour GitHub Pages, avec des chemins en /chevaliers-d-or-/)
app.use((req, res) => res.redirect("/"));

app.listen(PORT, () => {
  console.log(`Sanctuaire ouvert sur http://localhost:${PORT}`);
});
