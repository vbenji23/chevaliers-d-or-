// ============================================================
//  Calendrier de l'Avent du Sanctuaire (24 cases)
//  Jours 1, 4, 7… : anecdote · 2, 5, 8… : question · 3, 6, 9… : défi · 24 : surprise
//  (utilise CHEVALIERS, genererQuestions, aleaFixe, melanger, trophees, son, echapper)
// ============================================================

const DEFIS_AVENT = [
  { texte: "Obtiens au moins 7 / 10 au quiz contre la montre.", lien: "quiz.html", trophee: "quiz-chrono" },
  { texte: "Gagne le jeu de mémoire en mode Techniques.", lien: "memoire.html", trophee: "memoire-tech" },
  { texte: "Sauve Athéna dans le mode aventure.", lien: "aventure.html", trophee: "athena-sauvee" },
  { texte: "Devine le champion du Tournoi des Ors.", lien: "duel.html#tournoi", trophee: "prophete" },
  { texte: "Crée ton chevalier… puis bats un Chevalier d'Or en duel.", lien: "creer.html", trophee: "disciple" },
  { texte: "Enchaîne 10 bonnes réponses en mode Survie.", lien: "quiz.html", trophee: "survie" },
  { texte: "Gravis la montagne du Sanctuaire sur la carte.", lien: "sanctuaire.html", trophee: "ascension" },
  { texte: "Lis les fiches des cinq Chevaliers de Bronze.", lien: "bronzes.html", trophee: "cinq-bronzes" },
];

function calendrierAvent() {
  const grille = document.getElementById("avent");
  if (!grille) return;
  const fen = document.getElementById("avent-fenetre");
  const info = document.getElementById("avent-info");
  const maintenant = new Date();
  const annee = maintenant.getFullYear();
  const enDecembre = maintenant.getMonth() === 11;
  const aujourdhui = enDecembre ? maintenant.getDate() : 0;
  const cle = `avent-${annee}`;

  const ouvertes = () => { try { return new Set(JSON.parse(localStorage.getItem(cle)) || []); } catch { return new Set(); } };
  const disponible = (j) => !enDecembre || j <= aujourdhui;

  info.textContent = enDecembre
    ? (aujourdhui <= 24 ? `Nous sommes le ${aujourdhui} décembre : ${Math.min(aujourdhui, 24)} case${aujourdhui > 1 ? "s" : ""} à ouvrir.` : "Toutes les cases sont ouvertes. Joyeuses fêtes, chevalier !")
    : "Hors du mois de décembre, le calendrier est en mode archive : toutes les cases sont ouvertes.";

  function dessiner() {
    const vues = ouvertes();
    grille.innerHTML = "";
    for (let j = 1; j <= 24; j++) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "avent__case";
      if (j === 24) b.classList.add("avent__case--24");
      if (vues.has(j)) b.classList.add("avent__case--ouverte");
      if (!disponible(j)) b.classList.add("avent__case--fermee");
      if (enDecembre && j === aujourdhui && !vues.has(j)) b.classList.add("avent__case--aujourdhui");
      b.textContent = j === 24 ? "24 ★" : j;
      b.setAttribute("aria-label", `${j} décembre${vues.has(j) ? ", déjà ouverte" : disponible(j) ? "" : ", pas encore disponible"}`);
      b.addEventListener("click", () => ouvrir(j, b));
      grille.appendChild(b);
    }
  }

  function ouvrir(j, bouton) {
    if (!disponible(j)) {
      bouton.classList.remove("avent__case--secoue");
      void bouton.offsetWidth; // relance l'animation
      bouton.classList.add("avent__case--secoue");
      notifier(`Patience, chevalier : cette porte s'ouvre le ${j} décembre.`);
      son.jouer("faux");
      return;
    }
    const vues = ouvertes();
    vues.add(j);
    try { localStorage.setItem(cle, JSON.stringify([...vues])); } catch { /* ignoré */ }
    if (vues.size >= 5) trophees.debloquer("avent");
    son.jouer("paire");

    const jour = document.getElementById("avent-jour");
    const titre = document.getElementById("avent-titre");
    const corps = document.getElementById("avent-corps");
    jour.textContent = `${j} décembre`;

    if (j === 24) {
      titre.textContent = "Le cosmos de Noël";
      corps.innerHTML = `
        <p>Ce soir, les douze flammes de l'horloge brûlent pour toi. Merci d'avoir traversé le Sanctuaire jusqu'ici, chevalier !</p>
        <p>Ton cadeau : la carte de ton Chevalier d'Or de cœur. Choisis-le et télécharge-la.</p>
        <div class="quiz__choix">${CHEVALIERS.map((c) => `<button class="choix" type="button" data-id="${c.id}">${symboleTexte(c.symbole)} ${echapper(c.nom)}</button>`).join("")}</div>`;
      corps.querySelectorAll("[data-id]").forEach((b) => b.addEventListener("click", () =>
        telechargerCarte(CHEVALIERS.find((c) => c.id === b.dataset.id))));
    } else if (j % 3 === 1) {
      // Anecdote sur un Chevalier d'Or (8 anecdotes, une par chevalier sauf les 4 derniers)
      const c = CHEVALIERS[(j - 1) / 3 % CHEVALIERS.length];
      titre.textContent = `Le savais-tu ? ${c.nom}`;
      corps.innerHTML = `
        <p><b>${symboleTexte(c.symbole)} ${echapper(c.nom)}</b>, ${echapper(c.alias.toLowerCase())}, garde la Maison ${echapper(c.de)} ${echapper(c.signe)}.</p>
        <p>${echapper(c.description)}</p>
        <p>Originaire de : ${echapper(c.origine)}. Technique phare : <span class="carte__tech">${echapper(c.techniques[0])}</span></p>
        <p class="centre"><a class="btn btn--discret" href="index.html#${c.slug}">Voir sa fiche</a></p>`;
    } else if (j % 3 === 2) {
      // Question : même tirage pour tout le monde ce jour-là
      const vrai = Math.random;
      Math.random = aleaFixe(annee * 100 + j);
      let q, ordre;
      try {
        const toutes = genererQuestions();
        q = toutes[Math.floor(Math.random() * toutes.length)];
        ordre = melanger(q.choix);
      } finally { Math.random = vrai; }
      titre.textContent = "La question du jour";
      corps.innerHTML = `<p><b>${echapper(q.question)}</b></p><div class="quiz__choix"></div><p class="quiz__info" aria-live="polite"></p>`;
      const boite = corps.querySelector(".quiz__choix");
      for (const choix of ordre) {
        const b = document.createElement("button");
        b.className = "choix";
        b.type = "button";
        b.textContent = choix;
        b.addEventListener("click", () => {
          boite.querySelectorAll(".choix").forEach((x) => {
            x.disabled = true;
            if (x.textContent === q.bonne) x.classList.add("choix--bon");
          });
          if (choix !== q.bonne) b.classList.add("choix--faux");
          son.jouer(choix === q.bonne ? "bon" : "faux");
          corps.querySelector(".quiz__info").textContent = (choix === q.bonne ? "✔ Bravo ! " : "✘ Raté. ") + q.info;
        });
        boite.appendChild(b);
      }
    } else {
      const d = DEFIS_AVENT[(j / 3 - 1) % DEFIS_AVENT.length];
      const fait = trophees.debloque(d.trophee);
      titre.textContent = "Le défi du jour";
      corps.innerHTML = `
        <p>${echapper(d.texte)}</p>
        <p class="${fait ? "avent__fait" : ""}">${fait ? "✔ Tu as déjà relevé ce défi : bravo !" : "Pas encore réussi… à toi de jouer !"}</p>
        <p class="centre"><a class="btn" href="${d.lien}">Relever le défi</a></p>`;
    }
    fen.showModal();
    dessiner();
  }

  fen.querySelector(".fermer").addEventListener("click", () => fen.close());
  fen.addEventListener("click", (e) => { if (e.target === fen) fen.close(); });
  dessiner();
}

document.addEventListener("DOMContentLoaded", calendrierAvent);
