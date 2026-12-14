// ---------- Ciel étoilé (toutes les pages) ----------
function cielEtoile() {
  const canvas = document.getElementById("etoiles");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const calme = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let etoiles = [];

  function redimensionner() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const nombre = Math.floor((canvas.width * canvas.height) / 6000);
    etoiles = Array.from({ length: nombre }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.3 + 0.2,
      phase: Math.random() * Math.PI * 2,
      vitesse: Math.random() * 0.02 + 0.005,
    }));
  }

  function dessiner() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const e of etoiles) {
      e.phase += e.vitesse;
      ctx.globalAlpha = 0.35 + Math.sin(e.phase) * 0.35;
      ctx.fillStyle = e.r > 1.2 ? "#f5d97a" : "#ffffff";
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
      ctx.fill();
    }
    if (!calme) requestAnimationFrame(dessiner);
  }

  window.addEventListener("resize", redimensionner);
  redimensionner();
  dessiner();
}

// ---------- Roue du zodiaque (accueil) ----------
function roueZodiaque() {
  const roue = document.querySelector(".roue");
  if (!roue) return;
  CHEVALIERS.forEach((c, i) => {
    const span = document.createElement("span");
    span.textContent = symboleTexte(c.symbole);
    span.style.setProperty("--a", `${i * 30}deg`);
    span.setAttribute("aria-hidden", "true");
    roue.appendChild(span);
  });
}

// ---------- Trophées (toutes les pages) ----------
const TROPHEES = [
  { id: "premiere-fiche", icone: "✦", titre: "Premier pas", texte: "Ouvrir la fiche d'un Chevalier d'Or." },
  { id: "douze-fiches", icone: "♈︎", titre: "Pèlerin des douze maisons", texte: "Ouvrir les fiches des douze Chevaliers d'Or." },
  { id: "chronologie", icone: "⌛", titre: "Bataille du Sanctuaire", texte: "Suivre la chronologie jusqu'au palais du Grand Pope." },
  { id: "quiz-fini", icone: "✎", titre: "Apprenti studieux", texte: "Terminer un quiz." },
  { id: "quiz-parfait", icone: "♛", titre: "Grand Pope", texte: "Obtenir 10 / 10 au quiz." },
  { id: "quiz-chrono", icone: "⏱", titre: "Vitesse de la lumière", texte: "Obtenir au moins 7 / 10 en mode contre la montre." },
  { id: "memoire-or", icone: "◆", titre: "Mémoire d'or", texte: "Gagner le jeu de mémoire au niveau Or (12 paires)." },
  { id: "duel", icone: "⚔", titre: "Choc des cosmos", texte: "Terminer un duel." },
  { id: "mille-jours", icone: "∞", titre: "La Guerre des Mille Jours", texte: "Obtenir une égalité parfaite lors d'un duel." },
  { id: "ton-chevalier", icone: "☉", titre: "Connais-toi toi-même", texte: "Découvrir ton Chevalier d'Or." },
  { id: "ascension", icone: "▲", titre: "L'ascension", texte: "Gravir les douze maisons sur la carte du Sanctuaire." },
  { id: "question-jour", icone: "☀", titre: "Fidèle du Sanctuaire", texte: "Bien répondre à la question du jour." },
  { id: "cinq-bronzes", icone: "✧", titre: "Les cinq héros", texte: "Lire les fiches des cinq Chevaliers de Bronze." },
  { id: "recherche", icone: "⌕", titre: "L'œil du Sanctuaire", texte: "Utiliser la recherche rapide (Ctrl + K)." },
  { id: "carte", icone: "▣", titre: "Collectionneur", texte: "Télécharger la carte d'un Chevalier d'Or." },
  { id: "memoire-tech", icone: "✺", titre: "Maître des techniques", texte: "Gagner le mémoire en mode Techniques (6 paires ou plus)." },
  { id: "athena-sauvee", icone: "♀", titre: "Athéna est sauvée", texte: "Gagner le mode aventure des douze maisons." },
  { id: "seul-contre-tous", icone: "⚡", titre: "Seul contre tous", texte: "Gagner l'aventure sans laisser un compagnon combattre à ta place." },
  { id: "prophete", icone: "◎", titre: "Le Prophète", texte: "Deviner le vainqueur du Tournoi des Ors." },
  { id: "duo", icone: "⚭", titre: "Frères d'armes", texte: "Terminer un quiz à deux joueurs." },
  { id: "createur", icone: "✦", titre: "Nouvelle armure", texte: "Créer ton propre chevalier." },
  { id: "disciple", icone: "⚑", titre: "Le disciple dépasse le maître", texte: "Battre un Chevalier d'Or en duel avec ton chevalier." },
  { id: "survie", icone: "♥", titre: "Increvable", texte: "Enchaîner 10 bonnes réponses en mode Survie." },
  { id: "avent", icone: "❄", titre: "Esprit de décembre", texte: "Ouvrir 5 cases du calendrier de l'Avent." },
];

// Rang du joueur selon le nombre de trophées
const RANGS = [
  [0, "Apprenti", "Ton entraînement ne fait que commencer."],
  [5, "Chevalier de Bronze", "Tu as gagné ta première armure."],
  [11, "Chevalier d'Argent", "Le Sanctuaire commence à te craindre."],
  [17, "Chevalier d'Or", "Tu gardes l'une des douze maisons."],
  [24, "Grand Pope", "Tout le Sanctuaire s'incline devant toi."],
];

// ---------- Effets sonores (synthétisés, désactivés par défaut) ----------
const son = {
  ctx: null,
  actif() { try { return localStorage.getItem("son") === "oui"; } catch { return false; } },
  basculer() {
    const nouveau = !this.actif();
    try { localStorage.setItem("son", nouveau ? "oui" : "non"); } catch { /* ignoré */ }
    if (nouveau) this.jouer("bon");
    return nouveau;
  },
  // Une note : fréquence (Hz), début (s), durée (s), forme d'onde, volume
  note(freq, debut, duree, forme = "sine", volume = 0.12) {
    const t = this.ctx.currentTime + debut;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = forme;
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(volume, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duree);
    osc.connect(gain).connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + duree + 0.05);
  },
  jouer(nom) {
    if (!this.actif()) return;
    try {
      this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (this.ctx.state === "suspended") this.ctx.resume();
    } catch { return; }
    const n = (...a) => this.note(...a);
    const sons = {
      clic: () => n(880, 0, 0.06, "triangle", 0.06),
      retourne: () => n(520, 0, 0.08, "sine", 0.08),
      bon: () => { n(660, 0, 0.12); n(990, 0.1, 0.2); },
      faux: () => { n(220, 0, 0.18, "sawtooth", 0.06); n(165, 0.12, 0.25, "sawtooth", 0.06); },
      paire: () => { n(784, 0, 0.12); n(1175, 0.08, 0.25); },
      coup: () => { n(140, 0, 0.15, "square", 0.08); n(90, 0.05, 0.2, "sawtooth", 0.06); },
      trophee: () => [523, 659, 784, 1047].forEach((f, i) => n(f, i * 0.09, 0.3, "triangle", 0.1)),
      victoire: () => [392, 523, 659, 784, 1047].forEach((f, i) => n(f, i * 0.11, i === 4 ? 0.6 : 0.2, "triangle", 0.1)),
    };
    (sons[nom] || sons.clic)();
  },
};

function boutonSon() {
  const nav = document.querySelector(".nav");
  if (!nav) return;
  const b = document.createElement("button");
  b.className = "nav__son";
  b.type = "button";
  const maj = () => {
    const on = son.actif();
    b.textContent = on ? "🔊" : "🔇";
    b.setAttribute("aria-pressed", on);
    b.setAttribute("aria-label", on ? "Couper les sons" : "Activer les sons");
    b.title = b.getAttribute("aria-label");
  };
  b.addEventListener("click", () => { son.basculer(); maj(); });
  maj();
  nav.insertBefore(b, nav.querySelector(".nav__burger") || nav.querySelector(".nav__liens"));
}

const trophees = {
  lire() {
    try { return JSON.parse(localStorage.getItem("trophees")) || {}; } catch { return {}; }
  },
  ecrire(etat) {
    try { localStorage.setItem("trophees", JSON.stringify(etat)); } catch { /* stockage refusé */ }
  },
  debloque(id) { return Boolean(this.lire()[id]); },
  debloquer(id) {
    const etat = this.lire();
    if (etat[id]) return;
    etat[id] = new Date().toISOString();
    this.ecrire(etat);
    const t = TROPHEES.find((x) => x.id === id);
    if (t) { notifier(`${t.icone}  Trophée débloqué : ${t.titre}`); son.jouer("trophee"); }
  },
  // Fiches consultées (pour le trophée des douze maisons)
  voirFiche(id) {
    let vues;
    try { vues = new Set(JSON.parse(localStorage.getItem("fiches-vues")) || []); } catch { vues = new Set(); }
    vues.add(id);
    try { localStorage.setItem("fiches-vues", JSON.stringify([...vues])); } catch { /* ignoré */ }
    this.debloquer("premiere-fiche");
    if (vues.size >= CHEVALIERS.length) this.debloquer("douze-fiches");
    return vues.size;
  },
  fichesVues() {
    try { return (JSON.parse(localStorage.getItem("fiches-vues")) || []).length; } catch { return 0; }
  },
};

// Petite notification en bas de l'écran
function notifier(texte) {
  let zone = document.querySelector(".toasts");
  if (!zone) {
    zone = document.createElement("div");
    zone.className = "toasts";
    zone.setAttribute("role", "status");
    zone.setAttribute("aria-live", "polite");
  }
  // Dans la fenêtre <dialog> ouverte s'il y en a une, sinon elle serait cachée derrière
  const parent = document.querySelector("dialog[open]") || document.body;
  if (zone.parentNode !== parent) parent.appendChild(zone);
  const t = document.createElement("a");
  t.className = "toast";
  t.href = "trophees.html";
  t.textContent = texte;
  zone.appendChild(t);
  setTimeout(() => t.classList.add("toast--sortie"), 3800);
  setTimeout(() => { t.remove(); if (!zone.children.length) zone.remove(); }, 4300);
}

// ---------- Profil du joueur (page Trophées) ----------
function afficherProfil(nb) {
  const zone = document.getElementById("profil");
  if (!zone) return;
  const lire = (cle) => { try { return JSON.parse(localStorage.getItem(cle)); } catch { return null; } };
  const [, rang, phrase] = [...RANGS].reverse().find(([min]) => nb >= min);
  const suivant = RANGS.find(([min]) => min > nb);
  const memo = (n, tech) => {
    const r = lire(`memoire-record-${tech ? "tech-" : ""}${n}`);
    return r ? `${r.coups} coups · ${r.secondes}s` : "—";
  };
  const qdj = lire("question-jour");
  const lignes = [
    ["Quiz classique", lire("quiz-record") === null ? "—" : `${lire("quiz-record")} / 10`],
    ["Quiz contre la montre", lire("quiz-record-chrono") === null ? "—" : `${lire("quiz-record-chrono")} / 10`],
    ["Quiz survie (meilleure série)", lire("quiz-record-survie") === null ? "—" : String(lire("quiz-record-survie"))],
    ["Ton chevalier", lirePerso() ? `${lirePerso().nom} (${lirePerso().signe})` : "pas encore créé"],
    ["Mémoire Bronze / Argent / Or", `${memo(4)} · ${memo(6)} · ${memo(12)}`],
    ["Mémoire Techniques (Argent / Or)", `${memo(6, true)} · ${memo(12, true)}`],
    ["Fiches des Ors consultées", `${trophees.fichesVues()} / 12`],
    ["Fiches des Bronzes lues", `${(lire("bronzes-lus") || []).length} / 5`],
    ["Série de la question du jour", `${qdj ? qdj.serie : 0} jour(s)`],
    ["Aventure : meilleur temps restant", lire("aventure-record") === null ? "—" : `${Math.floor(lire("aventure-record"))} h${lire("aventure-record") % 1 ? " 30" : ""}`],
  ];
  zone.innerHTML = `
    <div class="profil__rang">
      <p class="hero__sur-titre">Ton rang</p>
      <h2>${rang}</h2>
      <p>${phrase}${suivant ? ` Encore ${suivant[0] - nb} trophée${suivant[0] - nb > 1 ? "s" : ""} pour devenir ${suivant[1]}.` : ""}</p>
    </div>
    <dl class="profil__stats">${lignes.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
}

// ---------- Page Trophées ----------
function pageTrophees() {
  const grille = document.getElementById("trophees");
  if (!grille) return;
  function afficher() {
    const etat = trophees.lire();
    const nb = TROPHEES.filter((t) => etat[t.id]).length;
    document.getElementById("trophees-total").textContent = `${nb} / ${TROPHEES.length}`;
    afficherProfil(nb);
    document.querySelector(".trophees__barre span").style.width = `${(nb / TROPHEES.length) * 100}%`;
    grille.innerHTML = TROPHEES.map((t) => {
      const date = etat[t.id] ? new Date(etat[t.id]).toLocaleDateString("fr-FR") : null;
      const extra = t.id === "douze-fiches" && !date ? ` (${trophees.fichesVues()} / 12)` : "";
      return `
        <li class="trophee${date ? " trophee--ok" : ""}">
          <span class="trophee__icone" aria-hidden="true">${date ? t.icone : "?"}</span>
          <h3>${t.titre}</h3>
          <p>${t.texte}${extra}</p>
          <small>${date ? `Débloqué le ${date}` : "Verrouillé"}</small>
        </li>`;
    }).join("");
  }
  document.getElementById("trophees-reset").addEventListener("click", () => {
    if (!confirm("Effacer tous tes trophées et records ?")) return;
    try {
      for (const cle of Object.keys(localStorage)) {
        if (/^(trophees|fiches-vues|quiz-record|memoire-record-|bronzes-lus|question-jour|aventure-record|avent-|chevalier-perso|quiz-joueurs)/.test(cle)) localStorage.removeItem(cle);
      }
    } catch { /* ignoré */ }
    afficher();
  });
  afficher();
}



// ---------- Partager un résultat (menu de partage du téléphone, sinon copie) ----------
async function partager(texte) {
  const url = location.origin + location.pathname;
  const donnees = { title: "Les Chevaliers d'Or", text: texte, url };
  try {
    if (navigator.share) {
      await navigator.share(donnees);
      return;
    }
    await navigator.clipboard.writeText(`${texte} ${url}`);
    notifier("✔  Résultat copié : colle-le où tu veux !");
  } catch (e) {
    if (e && e.name === "AbortError") return; // partage annulé
    notifier("Impossible de partager ici, désolé.");
  }
}

// Crée un bouton « Partager » prêt à insérer
function boutonPartage(texte) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "btn btn--discret btn--partage";
  b.textContent = "⤴ Partager";
  b.addEventListener("click", () => partager(texte));
  return b;
}

// ---------- Lecture à voix haute (synthèse vocale du navigateur) ----------
function lireAVoix(texte, bouton) {
  if (!("speechSynthesis" in window)) return;
  const synth = window.speechSynthesis;
  const enCours = bouton.classList.contains("lecture--active");
  synth.cancel();
  document.querySelectorAll(".lecture--active").forEach((b) => {
    b.classList.remove("lecture--active");
    b.textContent = "🔈 Écouter";
  });
  if (enCours) return; // deuxième clic = stop
  const phrase = new SpeechSynthesisUtterance(texte);
  phrase.lang = "fr-FR";
  const voix = synth.getVoices().find((v) => v.lang && v.lang.startsWith("fr"));
  if (voix) phrase.voice = voix;
  phrase.rate = 1;
  const fin = () => { bouton.classList.remove("lecture--active"); bouton.textContent = "🔈 Écouter"; };
  phrase.onend = fin;
  phrase.onerror = fin;
  bouton.classList.add("lecture--active");
  bouton.textContent = "■ Arrêter";
  synth.speak(phrase);
}
const voixDisponible = () => "speechSynthesis" in window;

// ---------- Chevalier personnalisé (« Crée ton Chevalier ») ----------
function lirePerso() {
  let p;
  try { p = JSON.parse(localStorage.getItem("chevalier-perso")); } catch { return null; }
  if (!p || !p.nom || !p.stats) return null;
  const [constellation, prep] = CONSTELLATIONS_PERSO.find(([n]) => n === p.constellation) || CONSTELLATIONS_PERSO[0];
  return {
    id: "perso", slug: "perso", perso: true,
    nom: p.nom, symbole: "✦", element: p.element,
    signe: constellation, de: prep,
    alias: `Chevalier de Bronze ${avecPrep(prep, constellation)}`,
    techniques: [p.technique || "Poing du Cosmos"],
    stats: p.stats,
  };
}

// ---------- Recherche rapide (Ctrl + K ou « / ») ----------
const sansAccents = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

function indexRecherche() {
  const items = [
    ["Les Chevaliers d'Or", "Page", "index.html"],
    ["Les Chevaliers de Bronze et d'Argent", "Page", "bronzes.html"],
    ["Aventure : traverse les douze maisons", "Jeu", "aventure.html"],
    ["Crée ton Chevalier", "Jeu", "creer.html"],
    ["Calendrier de l'Avent", "Page", "avent.html"],
    ["Tournoi des Ors", "Jeu", "duel.html#tournoi"],
    ["Les Douze Maisons (chronologie)", "Page", "chronologie.html"],
    ["Carte du Sanctuaire", "Page", "sanctuaire.html"],
    ["Quiz", "Jeu", "quiz.html"],
    ["Jeu de mémoire", "Jeu", "memoire.html"],
    ["Duel", "Jeu", "duel.html"],
    ["Quel Chevalier d'Or es-tu ?", "Jeu", "ton-chevalier.html"],
    ["Trophées", "Page", "trophees.html"],
  ].map(([titre, type, url]) => ({ titre, type, url, mots: titre }));
  for (const c of CHEVALIERS) {
    items.push({
      titre: `${symboleTexte(c.symbole)} ${c.nom}`, type: `Or · ${c.signe}`, url: `index.html#${c.slug}`,
      mots: `${c.nom} ${c.signe} ${c.alias} ${c.origine} ${c.element}`,
    });
    for (const t of c.techniques) items.push({ titre: t, type: `Technique de ${c.nom}`, url: `index.html#${c.slug}`, mots: `${t} ${c.nom}` });
  }
  if (typeof BRONZES !== "undefined") {
    for (const b of BRONZES) {
      items.push({ titre: b.nom, type: `Bronze · ${b.constellation}`, url: `bronzes.html#${b.id}`, mots: `${b.nom} ${b.constellation} ${b.maitre} ${b.lieu}` });
      for (const t of b.techniques) items.push({ titre: t, type: `Technique de ${b.nom}`, url: `bronzes.html#${b.id}`, mots: `${t} ${b.nom}` });
    }
  }
  if (typeof ARGENTS !== "undefined") {
    for (const s of ARGENTS) {
      items.push({ titre: s.nom, type: `Argent · ${s.constellation}`, url: `bronzes.html#${s.id}`, mots: `${s.nom} ${s.constellation} argent` });
      for (const t of s.techniques) items.push({ titre: t, type: `Technique de ${s.nom}`, url: `bronzes.html#${s.id}`, mots: `${t} ${s.nom}` });
    }
  }
  for (const it of items) it.cle = sansAccents(it.mots);
  return items;
}

function rechercheRapide() {
  const nav = document.querySelector(".nav");
  if (!nav || typeof CHEVALIERS === "undefined") return;
  const items = indexRecherche();
  // Les liens sont relatifs à la racine du site (utile pour la page 404)
  const racine = document.querySelector('link[rel="manifest"]');
  const base = racine ? new URL(".", racine.href).href : "";

  const fen = document.createElement("dialog");
  fen.className = "recherche";
  fen.setAttribute("aria-label", "Recherche rapide");
  fen.innerHTML = `
    <div class="recherche__boite">
      <input type="search" placeholder="Chercher un chevalier, une technique, une page…" aria-label="Rechercher" autocomplete="off" role="combobox" aria-expanded="true" aria-controls="recherche-liste">
      <ul id="recherche-liste" role="listbox"></ul>
      <p class="recherche__aide"><kbd>↑</kbd><kbd>↓</kbd> naviguer · <kbd>Entrée</kbd> ouvrir · <kbd>Échap</kbd> fermer</p>
    </div>`;
  document.body.appendChild(fen);
  const champ = fen.querySelector("input");
  const liste = fen.querySelector("ul");
  let resultats = [], choisi = 0;

  function afficher() {
    const mots = sansAccents(champ.value.trim()).split(/\s+/).filter(Boolean);
    resultats = (mots.length ? items.filter((it) => mots.every((m) => it.cle.includes(m))) : items.slice(0, 9)).slice(0, 9);
    choisi = 0;
    liste.innerHTML = resultats.length
      ? resultats.map((r, i) => `
          <li role="option" id="rr-${i}" aria-selected="${i === choisi}">
            <a href="${base + r.url}"><span>${echapper(r.titre)}</span><small>${echapper(r.type)}</small></a>
          </li>`).join("")
      : `<li class="recherche__vide">Aucun résultat… même Shaka n'a rien trouvé.</li>`;
    majChoix();
  }
  function majChoix() {
    liste.querySelectorAll("li[role=option]").forEach((li, i) => li.setAttribute("aria-selected", i === choisi));
    champ.setAttribute("aria-activedescendant", resultats.length ? `rr-${choisi}` : "");
    const actif = liste.querySelector('[aria-selected="true"]');
    if (actif) actif.scrollIntoView({ block: "nearest" });
  }
  function ouvrir() {
    if (fen.open) return;
    champ.value = "";
    afficher();
    fen.showModal();
    champ.focus();
    trophees.debloquer("recherche");
  }

  champ.addEventListener("input", afficher);
  champ.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); choisi = Math.min(choisi + 1, resultats.length - 1); majChoix(); }
    if (e.key === "ArrowUp") { e.preventDefault(); choisi = Math.max(choisi - 1, 0); majChoix(); }
    if (e.key === "Enter" && resultats[choisi]) { e.preventDefault(); liste.querySelectorAll("a")[choisi].click(); }
  });
  // Même page avec une autre ancre : on recharge pour ouvrir la bonne fiche
  liste.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    const url = new URL(a.href);
    fen.close();
    if (url.pathname === location.pathname && url.hash) {
      e.preventDefault();
      location.hash = url.hash;
      location.reload();
    }
  });
  fen.addEventListener("click", (e) => { if (e.target === fen) fen.close(); });

  document.addEventListener("keydown", (e) => {
    const saisie = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
    if ((e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !saisie)) {
      e.preventDefault();
      ouvrir();
    }
  });

  const b = document.createElement("button");
  b.className = "nav__son nav__chercher";
  b.type = "button";
  b.setAttribute("aria-label", "Recherche rapide (Ctrl + K)");
  b.title = "Recherche rapide (Ctrl + K)";
  b.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>`;
  b.addEventListener("click", ouvrir);
  nav.insertBefore(b, nav.querySelector(".nav__son") || nav.querySelector(".nav__liens"));
}

// ---------- Carte à collectionner (PNG) ----------
function telechargerCarte(c) {
  const L = 600, H = 840;
  const cv = document.createElement("canvas");
  cv.width = L; cv.height = H;
  const g = cv.getContext("2d");
  const serif = document.fonts && document.fonts.check("20px Cinzel") ? "Cinzel" : "Georgia";

  // Fond
  const fond = g.createRadialGradient(L / 2, 220, 20, L / 2, 300, 620);
  fond.addColorStop(0, "#1c2a5e");
  fond.addColorStop(1, "#05081a");
  g.fillStyle = fond;
  g.fillRect(0, 0, L, H);
  // Étoiles (tirage fixe par chevalier : même carte à chaque fois)
  let graine = [...c.id].reduce((s, ch) => s * 31 + ch.charCodeAt(0), 7);
  const alea = () => ((graine = (graine * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 90; i++) {
    g.fillStyle = `rgba(255,255,255,${0.2 + alea() * 0.6})`;
    g.beginPath(); g.arc(alea() * L, alea() * H, alea() * 1.6, 0, Math.PI * 2); g.fill();
  }
  // Cadre doré
  const or = g.createLinearGradient(0, 0, L, H);
  or.addColorStop(0, "#f5d97a"); or.addColorStop(0.5, "#d4af37"); or.addColorStop(1, "#8a6d1d");
  g.strokeStyle = or; g.lineWidth = 10;
  g.strokeRect(18, 18, L - 36, H - 36);
  g.lineWidth = 1.5;
  g.strokeRect(34, 34, L - 68, H - 68);

  g.textAlign = "center";
  g.fillStyle = "#d4af37";
  g.font = `600 18px ${serif}`;
  g.fillText(c.perso ? `CHEVALIER DE BRONZE · ${c.element.toUpperCase()}` : `MAISON ${c.maison} / 12 · ${c.element.toUpperCase()}`, L / 2, 84);
  // Symbole
  g.shadowColor = "rgba(245,217,122,0.8)"; g.shadowBlur = 30;
  g.fillStyle = or;
  g.font = `150px ${serif}`;
  g.fillText(symboleTexte(c.symbole), L / 2, 260);
  g.shadowBlur = 0;
  // Nom
  g.fillStyle = "#f4f1e8";
  g.font = `700 54px ${serif}`;
  g.fillText(c.nom, L / 2, 350);
  g.fillStyle = "#9aa3b8";
  g.font = "italic 22px Georgia";
  g.fillText(c.perso ? `Constellation ${avecPrep(c.de, c.signe)}` : `${c.alias} — Maison ${c.de} ${c.signe}`, L / 2, 390);

  // Statistiques
  STATS.forEach(([k, label], i) => {
    const y = 450 + i * 44;
    g.textAlign = "left"; g.fillStyle = "#9aa3b8"; g.font = "18px system-ui, sans-serif";
    g.fillText(label, 80, y + 6);
    g.fillStyle = "rgba(255,255,255,0.1)";
    g.fillRect(210, y - 6, 260, 14);
    g.fillStyle = or;
    g.fillRect(210, y - 6, 26 * c.stats[k], 14);
    g.textAlign = "right"; g.fillStyle = "#f4f1e8"; g.font = "700 18px system-ui, sans-serif";
    g.fillText(String(c.stats[k]), 520, y + 6);
  });

  // Technique phare
  g.textAlign = "center";
  g.fillStyle = "#f5d97a";
  g.font = `600 22px ${serif}`;
  g.fillText(`« ${c.techniques[0]} »`, L / 2, 710);
  g.fillStyle = "#6b7488";
  g.font = "14px system-ui, sans-serif";
  g.fillText(c.perso ? "Chevalier créé sur Les Chevaliers d'Or · site de fan non officiel" : "Les Chevaliers d'Or · site de fan non officiel · stats de fan", L / 2, 780);

  cv.toBlob((blob) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `carte-${c.slug}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    if (!c.perso) trophees.debloquer("carte");
  }, "image/png");
}

// ---------- Sous-menu « Jeux » (toutes les pages) ----------
function menuJeux() {
  const bouton = document.querySelector(".nav__jeux");
  if (!bouton) return;
  const groupe = bouton.parentElement;
  const sous = groupe.querySelector(".nav__sous");
  const basculer = (ouvert) => {
    bouton.setAttribute("aria-expanded", ouvert);
    groupe.classList.toggle("nav__groupe--ouvert", ouvert);
  };
  bouton.addEventListener("click", () => basculer(bouton.getAttribute("aria-expanded") !== "true"));
  // Fermer en cliquant ailleurs ou avec Échap
  document.addEventListener("click", (e) => { if (!groupe.contains(e.target)) basculer(false); });
  groupe.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && bouton.getAttribute("aria-expanded") === "true") { basculer(false); bouton.focus(); }
  });
  // Fermer quand le focus clavier quitte le sous-menu
  groupe.addEventListener("focusout", (e) => { if (!groupe.contains(e.relatedTarget)) basculer(false); });
  sous.hidden = false;
}

// ---------- Menu mobile (toutes les pages) ----------
function menuMobile() {
  const nav = document.querySelector(".nav");
  const liens = nav && nav.querySelector(".nav__liens");
  if (!liens) return;
  liens.id = "nav-liens";
  const b = document.createElement("button");
  b.className = "nav__burger";
  b.type = "button";
  b.setAttribute("aria-controls", "nav-liens");
  b.setAttribute("aria-expanded", "false");
  b.setAttribute("aria-label", "Ouvrir le menu");
  b.innerHTML = "<span></span><span></span><span></span>";
  b.addEventListener("click", () => {
    const ouvert = nav.classList.toggle("nav--ouvert");
    b.setAttribute("aria-expanded", ouvert);
    b.setAttribute("aria-label", ouvert ? "Fermer le menu" : "Ouvrir le menu");
  });
  nav.insertBefore(b, liens);
}

// ---------- Site installable / hors ligne ----------
function serviceWorker() {
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    const racine = document.querySelector('link[rel="manifest"]');
    const url = racine ? new URL("sw.js", racine.href) : "sw.js";
    navigator.serviceWorker.register(url).catch(() => { /* pas grave */ });
  }
}

// ---------- Radar des statistiques (fiche + duel) ----------
// series : [{ chevalier, couleur }]
function radarSVG(series, taille = 240) {
  const c = taille / 2, r = taille / 2 - 34, n = STATS.length;
  const point = (i, v) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    return [c + Math.cos(a) * r * v, c + Math.sin(a) * r * v];
  };
  let svg = `<svg class="radar" viewBox="0 0 ${taille} ${taille}" role="img" aria-label="Statistiques : ${
    series.map((s) => s.chevalier.nom + " " + STATS.map(([k, l]) => `${l} ${s.chevalier.stats[k]}`).join(", ")).join(" ; ")
  }">`;
  for (const niveau of [0.25, 0.5, 0.75, 1]) {
    svg += `<polygon class="radar__grille" points="${STATS.map((_, i) => point(i, niveau).join(",")).join(" ")}"/>`;
  }
  STATS.forEach(([, label], i) => {
    const [x, y] = point(i, 1);
    const [lx, ly] = point(i, 1.22);
    svg += `<line class="radar__axe" x1="${c}" y1="${c}" x2="${x}" y2="${y}"/>`;
    svg += `<text class="radar__label" x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="middle">${label}</text>`;
  });
  for (const { chevalier, couleur } of series) {
    const pts = STATS.map(([k], i) => point(i, chevalier.stats[k] / 10).join(",")).join(" ");
    svg += `<polygon class="radar__forme" points="${pts}" style="--couleur:${couleur}"/>`;
  }
  return svg + "</svg>";
}

// ---------- Bouton « retour en haut » (toutes les pages) ----------
function boutonHaut() {
  const b = document.createElement("button");
  b.className = "haut";
  b.type = "button";
  b.setAttribute("aria-label", "Revenir en haut de la page");
  b.textContent = "↑";
  b.addEventListener("click", () => window.scrollTo({ top: 0 }));
  document.body.appendChild(b);
  const maj = () => b.classList.toggle("haut--visible", window.scrollY > 600);
  window.addEventListener("scroll", maj, { passive: true });
  maj();
}

// ---------- Grille des chevaliers + filtres + détail (accueil) ----------
function grilleChevaliers() {
  const grille = document.getElementById("grille");
  if (!grille) return;
  const recherche = document.getElementById("recherche");
  const boutons = document.querySelectorAll(".filtre");
  const dialog = document.getElementById("detail");
  let element = "Tous";

  function afficher() {
    const texte = recherche.value.trim().toLowerCase();
    const liste = CHEVALIERS.filter((c) => {
      const okElement = element === "Tous" || c.element === element;
      const okTexte = [c.nom, c.signe, ...c.techniques].join(" ").toLowerCase().includes(texte);
      return okElement && okTexte;
    });

    grille.innerHTML = "";
    if (liste.length === 0) {
      grille.innerHTML = '<p class="vide">Aucun chevalier ne correspond.</p>';
      return;
    }
    for (const c of liste) {
      const carte = document.createElement("button");
      carte.className = "carte";
      carte.type = "button";
      carte.innerHTML = `
        <span class="carte__symbole" aria-hidden="true">${symboleTexte(c.symbole)}</span>
        <span class="carte__maison">Maison ${c.maison} · ${c.element}</span>
        <h3>${c.nom}</h3>
        <p class="carte__signe">Chevalier d'Or ${c.de} ${c.signe}</p>
        <span class="carte__tech">${c.techniques[0]}</span>`;
      carte.dataset.element = c.element;
      carte.addEventListener("click", () => ouvrir(c));
      grille.appendChild(carte);
    }
  }

  let actuel = null;

  function ouvrir(c) {
    if (actuel && actuel !== c && voixDisponible() && speechSynthesis.speaking) {
      speechSynthesis.cancel();
      const bl = dialog.querySelector(".detail__lire");
      bl.classList.remove("lecture--active");
      bl.textContent = "🔈 Écouter";
    }
    actuel = c;
    dialog.querySelector(".detail__symbole").textContent = symboleTexte(c.symbole);
    dialog.querySelector("h3").textContent = c.nom;
    dialog.querySelector(".detail__alias").textContent = `${c.alias} — Maison ${c.de} ${c.signe}`;
    dialog.querySelector(".detail__infos").innerHTML = `
      <span><b>Maison</b> ${c.maison} / 12</span>
      <span><b>Élément</b> ${c.element}</span>
      <span><b>Origine</b> ${echapper(c.origine)}</span>
      ${c.lien ? `<span><b>Lien</b> ${echapper(c.lien)}</span>` : ""}`;
    dialog.querySelector(".detail__description").textContent = c.description;
    dialog.querySelector(".detail__combat").textContent = c.combat;
    dialog.querySelector(".detail__radar").innerHTML = radarSVG([{ chevalier: c, couleur: "var(--gold)" }], 220);
    dialog.querySelector(".detail__duel").href = `duel.html#${c.slug}`;
    const ul = dialog.querySelector("ul");
    ul.innerHTML = "";
    for (const t of c.techniques) {
      const li = document.createElement("li");
      li.className = "carte__tech";
      li.textContent = t;
      ul.appendChild(li);
    }
    // Lien partageable : index.html#shaka ouvre directement la fiche
    history.replaceState(null, "", `#${c.slug}`);
    if (!dialog.open) dialog.showModal();
    trophees.voirFiche(c.id);
    son.jouer("clic");
    dialog.querySelector(".detail").scrollTop = 0;
  }

  // Maison précédente / suivante (boucle sur les 12)
  function voisin(pas) {
    const i = CHEVALIERS.indexOf(actuel);
    ouvrir(CHEVALIERS[(i + pas + CHEVALIERS.length) % CHEVALIERS.length]);
  }
  dialog.querySelector(".detail__prec").addEventListener("click", () => voisin(-1));
  dialog.querySelector(".detail__carte").addEventListener("click", () => telechargerCarte(actuel));
  const btnLire = dialog.querySelector(".detail__lire");
  if (voixDisponible()) {
    btnLire.addEventListener("click", () => lireAVoix(
      `${actuel.nom}, ${actuel.alias}, Chevalier d'Or ${actuel.de} ${actuel.signe}. ${actuel.description} Dans la bataille du Sanctuaire : ${actuel.combat}`,
      btnLire));
  } else btnLire.hidden = true;
  dialog.addEventListener("close", () => { if (voixDisponible()) speechSynthesis.cancel(); btnLire.classList.remove("lecture--active"); btnLire.textContent = "🔈 Écouter"; });
  dialog.querySelector(".detail__suiv").addEventListener("click", () => voisin(1));
  dialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") voisin(-1);
    if (e.key === "ArrowRight") voisin(1);
  });
  // Sur mobile : balayer vers la gauche / la droite pour changer de maison
  let toucheX = null, toucheY = null;
  dialog.addEventListener("touchstart", (e) => {
    toucheX = e.touches[0].clientX;
    toucheY = e.touches[0].clientY;
  }, { passive: true });
  dialog.addEventListener("touchend", (e) => {
    if (toucheX === null) return;
    const dx = e.changedTouches[0].clientX - toucheX;
    const dy = e.changedTouches[0].clientY - toucheY;
    toucheX = null;
    if (Math.abs(dx) > 60 && Math.abs(dy) < 50) voisin(dx < 0 ? 1 : -1);
  }, { passive: true });
  dialog.addEventListener("close", () => history.replaceState(null, "", location.pathname + location.search));

  dialog.querySelector(".fermer").addEventListener("click", () => dialog.close());
  // Clic en dehors de la fenêtre = fermer
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });

  recherche.addEventListener("input", afficher);
  boutons.forEach((b) =>
    b.addEventListener("click", () => {
      element = b.dataset.element;
      boutons.forEach((x) => x.setAttribute("aria-pressed", x === b));
      afficher();
    })
  );

  afficher();

  // Ouverture directe depuis un lien partagé (#mu, #shaka…)
  const depuisLien = trouverChevalier(location.hash.slice(1));
  if (depuisLien) ouvrir(depuisLien);
}

// ---------- Chronologie (page chronologie) ----------
function chronologie() {
  const frise = document.getElementById("frise");
  if (!frise) return;

  const etapes = [
    ...CHEVALIERS.map((c) => ({
      pastille: symboleTexte(c.symbole),
      titre: `Maison ${c.maison} — ${c.signe} · ${c.nom}`,
      texte: c.combat,
    })),
    {
      pastille: "★",
      titre: "Le Palais du Grand Pope",
      texte: "Seiya affronte Saga, démasqué. Grâce à l'armure du Sagittaire et au bouclier d'Athéna, la flèche est retirée juste à temps : Athéna est sauvée.",
      final: true,
    },
  ];

  etapes.forEach((e, i) => {
    const li = document.createElement("li");
    li.className = "etape" + (e.final ? " etape--final" : "");
    li.dataset.index = i;
    li.innerHTML = `
      <div class="etape__pastille" aria-hidden="true">${e.pastille}</div>
      <div class="etape__carte"><h3>${e.titre}</h3><p>${e.texte}</p></div>`;
    frise.appendChild(li);
  });

  // L'horloge des 12 heures s'allume au fil du défilement
  const cadran = document.querySelector(".horloge__cadran");
  const legende = document.querySelector(".horloge p");
  // 12 flammes disposées en cercle, une par signe
  CHEVALIERS.forEach((c, i) => {
    const f = document.createElement("span");
    f.style.setProperty("--a", `${i * 30}deg`);
    f.textContent = symboleTexte(c.symbole);
    cadran.appendChild(f);
  });
  const centre = document.createElement("b");
  cadran.appendChild(centre);
  const flammes = cadran.querySelectorAll("span");
  let maxVue = -1;

  function majHorloge() {
    // Une flamme s'éteint à chaque maison franchie
    const restantes = 12 - Math.max(0, Math.min(maxVue, 12));
    flammes.forEach((f, i) => f.classList.toggle("allume", i >= 12 - restantes));
    centre.textContent = restantes > 0 ? `${restantes} h` : "★";
    if (restantes === 0) trophees.debloquer("chronologie");
    legende.textContent = restantes > 0
      ? `${restantes} flamme${restantes > 1 ? "s" : ""} encore allumée${restantes > 1 ? "s" : ""} sur l'horloge du Zodiaque`
      : "La dernière flamme s'éteint… mais Athéna est sauvée.";
  }

  const observateur = new IntersectionObserver(
    (entrees) => {
      for (const en of entrees) {
        if (!en.isIntersecting) continue;
        en.target.classList.add("visible");
        maxVue = Math.max(maxVue, Number(en.target.dataset.index));
        majHorloge();
      }
    },
    { threshold: 0.4 }
  );
  frise.querySelectorAll(".etape").forEach((li) => observateur.observe(li));
  majHorloge();
}

document.addEventListener("DOMContentLoaded", () => {
  cielEtoile();
  menuMobile();
  menuJeux();
  boutonSon();
  // Le thème clair a été retiré : on efface un éventuel ancien choix
  try { localStorage.removeItem("theme"); } catch { /* ignoré */ }
  rechercheRapide();
  boutonHaut();
  pageTrophees();
  serviceWorker();
  roueZodiaque();
  grilleChevaliers();
  chronologie();
});
