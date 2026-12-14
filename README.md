# Les Chevaliers d'Or ✦ Les Chevaliers du Zodiaque

Site de fan consacré aux douze Chevaliers d'Or du Sanctuaire, tirés de la série *Les Chevaliers du Zodiaque* (*Saint Seiya*).

🔗 **Démo en ligne :**  https://vbenji23.github.io/chevaliers-d-or-/

## ✨ Fonctionnalités

- **Accueil** : les 12 Chevaliers d'Or en cartes, avec recherche (nom, signe, technique) et filtre par élément.
- **Fiche détaillée** : clic sur une carte → histoire, origine, techniques, radar de statistiques et rôle dans la Bataille du Sanctuaire. Navigation maison précédente / suivante (flèches du clavier) et **lien partageable** (`index.html#shaka` ouvre directement la fiche).
- **Les Douze Maisons** : chronologie animée au défilement, avec l'horloge de feu circulaire dont les douze flammes s'éteignent maison après maison (elle reste visible sur le côté sur grand écran).
- **Crée ton Chevalier** : invente ton chevalier (nom, constellation, élément, 32 points de cosmos à répartir, technique secrète avec générateur), aperçu radar en direct, carte PNG… puis affronte les Chevaliers d'Or dans le Duel.
- **Calendrier de l'Avent** : 24 cases (anecdotes, questions du jour, défis liés aux trophées), qui s'ouvrent jour après jour en décembre ; mode archive le reste de l'année.
- **Tournoi des Ors** (page Duel) : 8 chevaliers tirés au sort, ton pronostic, puis un tableau à élimination directe révélé match par match.
- **Duel** : oppose deux Chevaliers d'Or, compare leurs statistiques (radar + jauges) et lance un combat en trois manches. En cas d'égalité… la Guerre des Mille Jours. Lien partageable : `duel.html#camus-milo`.
- **Bronze & Argent** : Seiya, Shiryu, Hyoga, Shun et Ikki (maître, lieu d'entraînement, techniques, Chevaliers d'Or affrontés) et six Chevaliers d'Argent marquants : Marin, Shaina, Misty, Asterion, Algol, Orphée (`bronzes.html#hyoga` ouvre directement la fiche).
- **L'Aventure** : mode jouable où tu choisis un Bronze et traverses les douze maisons en moins de 12 heures. À chaque temple : affronter le gardien, brûler ton cosmos jusqu'au septième sens, ou laisser un compagnon combattre à ta place. Fin heureuse… ou la dernière flamme s'éteint.
- **Recherche rapide** : `Ctrl + K` (ou `/`) sur n'importe quelle page pour trouver un chevalier, une technique ou une page, au clavier.
- **Partage des résultats** (quiz, aventure, tournoi, ton chevalier) : menu de partage du téléphone, ou copie dans le presse-papiers sur ordinateur.
- **Balayage tactile** : sur mobile, glisse à gauche ou à droite dans une fiche pour changer de maison.
- **Lecture à voix haute** : bouton « Écouter » sur les fiches des Ors et des Bronzes (synthèse vocale du navigateur, en français).
- **Carte à collectionner** : télécharge la carte PNG d'un Chevalier d'Or (symbole, stats, technique phare), depuis sa fiche ou le résultat de « Ton Chevalier ».
- **Carte du Sanctuaire** : la montagne et ses douze temples en SVG, cliquables (ou au clavier), avec le combat de chaque maison ; le bouton « Lancer l'ascension » fait grimper le cosmos des Bronzes jusqu'au palais du Grand Pope.
- **Question du jour** (accueil) : la même pour tout le monde chaque jour, avec une série de bonnes réponses d'affilée.
- **Quiz** : 10 questions tirées au hasard parmi plus de 90, mode **classique**, **contre la montre** (15 s par question), **survie** (jusqu'à la première erreur) ou **à deux joueurs** sur le même écran, réponses au clavier (touches 1 à 4), récapitulatif des erreurs, avec correction, rang final (d'Apprenti à Grand Pope) et meilleur score enregistré.
- **Jeu de mémoire** : 2 modes (paires de signes, ou associer chaque chevalier à sa technique), 3 niveaux (4, 6 ou 12 paires), chrono, compteur de coups et record par niveau et par mode.
- **Trophées** : 24 trophées à débloquer sur tout le site (notification à chaque déblocage), page de suivi avec **rang du joueur** (Apprenti → Bronze → Argent → Or → Grand Pope), statistiques et records, remise à zéro.
- **Quel Chevalier d'Or es-tu ?** : par ta date de naissance ou par un test de personnalité en 6 questions.
- Ciel étoilé animé (canvas), roue du zodiaque, couleur par élément sur les cartes, bouton « retour en haut », menu avec sous-menu « Jeux » (burger sur mobile), **effets sonores** synthétisés (Web Audio, désactivés par défaut, bouton 🔇/🔊), favicon, page 404 thématique, **site installable et consultable hors ligne** (manifest + service worker), design responsive (mobile) et respect du réglage « réduire les animations ».
- **Accessibilité** : audit automatique axe-core sur les 13 pages, 0 problème détecté (repères, ordre des titres, noms accessibles, navigation complète au clavier).

## 🗂️ Structure

```
├── index.html          # Accueil + grille des chevaliers
├── bronzes.html        # Chevaliers de Bronze et d'Argent
├── aventure.html       # Mode aventure des douze maisons
├── creer.html          # Crée ton Chevalier
├── avent.html          # Calendrier de l'Avent
├── chronologie.html    # Bataille des Douze Maisons
├── sanctuaire.html     # Carte interactive du Sanctuaire
├── quiz.html           # Quiz
├── memoire.html        # Jeu de mémoire
├── duel.html           # Duel entre deux Chevaliers d'Or
├── ton-chevalier.html  # Quel Chevalier d'Or es-tu ?
├── trophees.html       # Salle des trophées
├── 404.html            # Page introuvable (GitHub Pages)
├── favicon.svg
├── icons/              # Icônes de l'application installable
├── manifest.webmanifest
├── sw.js               # Service worker (mode hors ligne)
├── css/style.css       # Styles communs
├── js/data.js          # Données des 12 Ors (+ stats de fan), 5 Bronzes et 6 Argents
├── js/main.js          # Étoiles, menu, recherche, trophées, radar, carte PNG, fiches, chronologie
├── js/activites.js     # Quiz, question du jour, mémoire, test de personnalité
├── js/duel.js          # Comparaison et combat
├── js/sanctuaire.js    # Carte SVG et ascension
├── js/bronzes.js       # Fiches des Bronzes et des Argents
├── js/aventure.js      # Moteur du mode aventure
├── js/creer.js         # Création de chevalier
├── js/avent.js         # Calendrier de l'Avent
├── server.js           # Serveur Express (optionnel)
└── package.json
```

## 🚀 Lancer le site

### Option 1 : ouvrir directement
Double-clique sur `index.html` : le site fonctionne sans serveur.

### Option 2 : avec Node.js
```bash
npm install
npm start
```
Puis ouvre http://localhost:3000

### Option 3 : GitHub Pages
Dans **Settings → Pages**, choisis la branche `main` et le dossier `/ (root)`.

## 🛠️ Technologies

HTML5, CSS3 (Grid, variables, animations), JavaScript vanilla (IntersectionObserver, `<dialog>`, Canvas, SVG, Web Audio, Web Speech, localStorage, Service Worker), Node.js / Express.

> Les statistiques du radar et du duel sont des estimations de fan : la série ne donne aucun chiffre officiel.

---

*Site de fan non officiel. Les Chevaliers du Zodiaque (Saint Seiya) © Masami Kurumada / Toei Animation.*
