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
    // Au-dessus d'une fenêtre <dialog> ouverte si besoin
    (document.querySelector("dialog[open]") || document.body).appendChild(zone);
  }
  const t = document.createElement("a");
  t.className = "toast";
  t.href = "trophees.html";
  t.textContent = texte;
  zone.appendChild(t);
  setTimeout(() => t.classList.add("toast--sortie"), 3800);
  setTimeout(() => { t.remove(); if (!zone.children.length) zone.remove(); }, 4300);
}

// ---------- Page Trophées ----------
function pageTrophees() {
  const grille = document.getElementById("trophees");
  if (!grille) return;
  function afficher() {
    const etat = trophees.lire();
    const nb = TROPHEES.filter((t) => etat[t.id]).length;
    document.getElementById("trophees-total").textContent = `${nb} / ${TROPHEES.length}`;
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
        if (/^(trophees|fiches-vues|quiz-record|memoire-record-)/.test(cle)) localStorage.removeItem(cle);
      }
    } catch { /* ignoré */ }
    afficher();
  });
  afficher();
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
      carte.setAttribute("aria-label", `${c.nom}, Chevalier d'Or ${c.de} ${c.signe}, maison ${c.maison} : ouvrir la fiche`);
      carte.addEventListener("click", () => ouvrir(c));
      grille.appendChild(carte);
    }
  }

  let actuel = null;

  function ouvrir(c) {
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
  dialog.querySelector(".detail__suiv").addEventListener("click", () => voisin(1));
  dialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") voisin(-1);
    if (e.key === "ArrowRight") voisin(1);
  });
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
  boutonSon();
  boutonHaut();
  pageTrophees();
  serviceWorker();
  roueZodiaque();
  grilleChevaliers();
  chronologie();
});
