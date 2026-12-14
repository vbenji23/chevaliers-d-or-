// ============================================================
//  Activités : quiz, jeu de mémoire, « Quel Chevalier es-tu ? »
//  (utilise CHEVALIERS et symboleTexte définis dans data.js)
// ============================================================

const melanger = (tab) => {
  const t = [...tab];
  for (let i = t.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [t[i], t[j]] = [t[j], t[i]];
  }
  return t;
};

// Petit stockage local protégé (le navigateur peut le refuser)
const stock = {
  lire(cle) { try { return JSON.parse(localStorage.getItem(cle)); } catch { return null; } },
  ecrire(cle, val) { try { localStorage.setItem(cle, JSON.stringify(val)); } catch { /* ignoré */ } },
};

// ---------------------------------------------------------------
//  1. QUIZ
// ---------------------------------------------------------------
function genererQuestions() {
  const autres = (c, champ) => melanger(CHEVALIERS.filter((x) => x !== c)).slice(0, 3).map(champ);
  const q = [];

  // Questions sur les Chevaliers de Bronze
  for (const b of BRONZES) {
    const autresB = (champ) => melanger(BRONZES.filter((x) => x !== b)).slice(0, 3).map(champ);
    q.push({
      question: `Quelle est la constellation de ${b.nom} ?`,
      bonne: b.constellation,
      choix: [b.constellation, ...autresB((x) => x.constellation)],
      info: `${b.nom} est le Chevalier de Bronze ${b.de}${b.de.endsWith("'") ? "" : " "}${b.constellation}.`,
    });
    q.push({
      question: `Où ${b.nom} s'est-il entraîné ?`,
      bonne: b.lieu,
      choix: [b.lieu, ...autresB((x) => x.lieu)],
      info: `Lieu d'entraînement de ${b.nom} : ${b.lieu}.`,
    });
  }

  // Questions sur les Chevaliers d'Argent
  for (const s of ARGENTS) {
    q.push({
      question: `Quelle est la constellation de ${s.nom}, Chevalier d'Argent ?`,
      bonne: s.constellation,
      choix: [s.constellation, ...melanger(ARGENTS.filter((x) => x !== s)).slice(0, 3).map((x) => x.constellation)],
      info: `${s.nom} : ${s.lienTexte.toLowerCase()}.`,
    });
  }
  q.push(
    { question: "Pourquoi Marin porte-t-elle un masque ?", bonne: "Les femmes chevaliers doivent cacher leur visage", choix: ["Les femmes chevaliers doivent cacher leur visage", "Pour cacher une blessure", "C'est son armure qui l'exige", "Pour ne pas être reconnue par Saga"], info: "Une femme chevalier dont le visage est vu doit tuer ou aimer celui qui l'a vu." },
    { question: "Comment Shiryu triomphe-t-il du bouclier de Méduse d'Algol ?", bonne: "Il se crève les yeux", choix: ["Il se crève les yeux", "Il brise le bouclier avec Excalibur", "Il ferme les yeux", "Il utilise un miroir"], info: "Sans la vue, la pétrification n'a plus d'effet sur lui." },
  );

  for (const c of CHEVALIERS) {
    q.push({
      question: `Qui garde la Maison ${c.de} ${c.signe} ?`,
      bonne: c.nom,
      choix: [c.nom, ...autres(c, (x) => x.nom)],
      info: `${c.nom} est le gardien de la ${c.maison}ᵉ maison.`,
    });
    q.push({
      question: `À quel chevalier appartient la technique « ${c.techniques[0]} » ?`,
      bonne: c.nom,
      choix: [c.nom, ...autres(c, (x) => x.nom)],
      info: `« ${c.techniques[0]} » est la technique de ${c.nom}.`,
    });
    q.push({
      question: `Quel est le numéro de la Maison ${c.de} ${c.signe} ?`,
      bonne: String(c.maison),
      choix: [String(c.maison), ...autres(c, (x) => String(x.maison))],
      info: `C'est la ${c.maison}ᵉ des douze maisons.`,
    });
    q.push({
      question: `Quel est le surnom de ${c.nom} ?`,
      bonne: c.alias,
      choix: [c.alias, ...autres(c, (x) => x.alias)],
      info: `${c.nom} est surnommé « ${c.alias} ».`,
    });
    q.push({
      question: `D'où vient ${c.nom} ?`,
      bonne: c.origine,
      // On évite les doublons (plusieurs chevaliers viennent de Grèce)
      choix: [c.origine, ...melanger([...new Set(CHEVALIERS.map((x) => x.origine))].filter((o) => o !== c.origine)).slice(0, 3)],
      info: `${c.nom} est originaire de : ${c.origine}.`,
    });
  }

  // Questions écrites à la main
  q.push(
    { question: "Combien de temps Athéna a-t-elle à vivre après avoir reçu la flèche d'or ?", bonne: "12 heures", choix: ["12 heures", "24 heures", "7 jours", "1 heure"], info: "Une flamme de l'horloge s'éteint à chaque heure." },
    { question: "Quel chevalier usurpe le trône du Grand Pope ?", bonne: "Saga", choix: ["Saga", "Shaka", "Aiolos", "Camus"], info: "Saga, chevalier des Gémeaux, a une seconde personnalité maléfique." },
    { question: "Quel Chevalier de Bronze est l'élève de Camus ?", bonne: "Hyoga", choix: ["Hyoga", "Shiryu", "Shun", "Seiya"], info: "Hyoga du Cygne a été formé par Camus du Verseau." },
    { question: "Quel chevalier peut réparer les armures ?", bonne: "Mû", choix: ["Mû", "Dohko", "Aldébaran", "Milo"], info: "Mû est le dernier héritier du peuple de Mu." },
    { question: "Combien de piqûres compte la Scarlet Needle avant Antarès ?", bonne: "14", choix: ["14", "12", "7", "15"], info: "Quatorze piqûres, puis le quinzième coup : Antarès." },
    { question: "Quel chevalier garde toujours les yeux fermés ?", bonne: "Shaka", choix: ["Shaka", "Camus", "Shura", "Aphrodite"], info: "Shaka contient ainsi son immense cosmos." },
    { question: "Quel est le lien entre Aiolia et Aiolos ?", bonne: "Ils sont frères", choix: ["Ils sont frères", "Maître et élève", "Ennemis jurés", "Jumeaux"], info: "Aiolos du Sagittaire est le frère aîné d'Aiolia du Lion." },
    { question: "Quel Chevalier de Bronze est l'élève du Vieux Maître Dohko ?", bonne: "Shiryu", choix: ["Shiryu", "Hyoga", "Ikki", "Shun"], info: "Shiryu du Dragon s'est entraîné aux Cinq Pics de Rozan." },
    { question: "Quelle arme le bras de Shura incarne-t-il ?", bonne: "Excalibur", choix: ["Excalibur", "La flèche d'or", "Le bouclier d'Athéna", "Le trident"], info: "Selon la légende, Excalibur lui viendrait d'Athéna elle-même." },
    { question: "Qui protège l'escalier menant au Grand Pope avec des roses ?", bonne: "Aphrodite", choix: ["Aphrodite", "Shaka", "Masque de Mort", "Milo"], info: "Les roses empoisonnées d'Aphrodite gardent la dernière maison." },
    { question: "Quelle maison les Bronzes traversent-ils sans combat, devant un testament gravé ?", bonne: "Sagittaire", choix: ["Sagittaire", "Balance", "Bélier", "Gémeaux"], info: "Aiolos y a laissé ses dernières paroles : « Je vous confie Athéna. »" },
    { question: "Quel Chevalier de Bronze affronte Shaka de la Vierge ?", bonne: "Ikki", choix: ["Ikki", "Seiya", "Hyoga", "Shiryu"], info: "Ikki du Phénix arrive pour sauver ses compagnons." },
    { question: "Quel est le niveau de cosmos atteint par les Chevaliers d'Or ?", bonne: "Le septième sens", choix: ["Le septième sens", "Le sixième sens", "Le huitième sens", "Le cinquième sens"], info: "Le septième sens permet de frapper à la vitesse de la lumière." },
  );
  return q;
}

function quiz() {
  const zone = document.getElementById("quiz");
  if (!zone) return;
  const NB = 10;
  const DUREE = 15; // secondes par question en mode contre la montre
  let questions, index, score, chrono, erreurs, minuteur, restant;
  let joueurs = null; // mode à deux : [{ nom, score }, { nom, score }]
  let survie = false;  // mode survie : jusqu'à la première erreur

  // Écran d'accueil : choix du mode
  function accueil() {
    clearInterval(minuteur);
    const record = stock.lire("quiz-record") || 0;
    const recordChrono = stock.lire("quiz-record-chrono") || 0;
    const recordSurvie = stock.lire("quiz-record-survie") || 0;
    zone.innerHTML = `
      <h3 class="quiz__question">Choisis ton épreuve</h3>
      <div class="quiz__modes">
        <button class="mode" type="button" data-mode="classique">
          <span class="mode__icone" aria-hidden="true">✦</span>
          <b>Classique</b>
          <small>Prends ton temps. Record : ${record} / ${NB}</small>
        </button>
        <button class="mode" type="button" data-mode="chrono">
          <span class="mode__icone" aria-hidden="true">⏱</span>
          <b>Contre la montre</b>
          <small>${DUREE} secondes par question. Record : ${recordChrono} / ${NB}</small>
        </button>
        <button class="mode" type="button" data-mode="survie">
          <span class="mode__icone" aria-hidden="true">♥</span>
          <b>Survie</b>
          <small>Une seule vie : jusqu'à la première erreur. Record : ${recordSurvie}</small>
        </button>
        <button class="mode" type="button" data-mode="duo">
          <span class="mode__icone" aria-hidden="true">⚔</span>
          <b>À deux</b>
          <small>Chacun son tour sur le même écran, 5 questions chacun.</small>
        </button>
      </div>`;
    zone.querySelectorAll(".mode").forEach((b) =>
      b.addEventListener("click", () => {
        if (b.dataset.mode === "duo") choisirNoms();
        else if (b.dataset.mode === "survie") demarrer(false, null, true);
        else demarrer(b.dataset.mode === "chrono");
      })
    );
  }

  // Mode à deux : saisie des prénoms
  function choisirNoms() {
    const anciens = stock.lire("quiz-joueurs") || ["Joueur 1", "Joueur 2"];
    zone.innerHTML = `
      <h3 class="quiz__question">Qui s'affronte ?</h3>
      <form class="quiz__noms">
        <input name="j1" maxlength="20" required value="${echapper(anciens[0])}" aria-label="Prénom du joueur 1">
        <input name="j2" maxlength="20" required value="${echapper(anciens[1])}" aria-label="Prénom du joueur 2">
        <button class="btn" type="submit" style="grid-column: 1 / -1">⚔ Commencer</button>
      </form>`;
    const form = zone.querySelector("form");
    form.j1.select();
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const noms = [form.j1.value.trim() || "Joueur 1", form.j2.value.trim() || "Joueur 2"];
      stock.ecrire("quiz-joueurs", noms);
      demarrer(false, noms);
    });
  }

  function demarrer(modeChrono, noms = null, modeSurvie = false) {
    chrono = modeChrono;
    survie = modeSurvie;
    joueurs = noms ? noms.map((nom) => ({ nom, score: 0 })) : null;
    // En survie, toutes les questions sont disponibles (une seule vie)
    questions = survie ? melanger(genererQuestions()) : melanger(genererQuestions()).slice(0, NB);
    index = 0;
    score = 0;
    erreurs = [];
    afficherQuestion();
  }

  function afficherQuestion() {
    const q = questions[index];
    zone.innerHTML = `
      ${survie ? `<p class="quiz__vie" aria-hidden="true">♥</p>` : `<div class="quiz__progression"><span style="width:${(index / NB) * 100}%"></span></div>`}
      ${joueurs ? `<div class="quiz__joueurs">${joueurs.map((j, n) => `<span class="quiz__joueur${n === index % 2 ? " quiz__joueur--actif" : ""}">${echapper(j.nom)} : ${j.score}</span>`).join("")}</div>` : ""}
      <p class="quiz__compteur">Question ${index + 1}${survie ? ` · Série : ${score}` : ` / ${NB}`}${survie ? "" : joueurs ? ` · À toi, ${echapper(joueurs[index % 2].nom)} !` : ` · Score : ${score}`}${chrono ? ` · <span class="quiz__temps">${DUREE}s</span>` : ""}</p>
      ${chrono ? `<div class="quiz__minuteur"><span></span></div>` : ""}
      <h3 class="quiz__question">${q.question}</h3>
      <div class="quiz__choix"></div>
      <p class="quiz__info" aria-live="polite"></p>`;
    const boite = zone.querySelector(".quiz__choix");
    for (const choix of melanger(q.choix)) {
      const b = document.createElement("button");
      b.className = "choix";
      b.type = "button";
      b.textContent = choix;
      b.dataset.touche = boite.children.length + 1;
      b.addEventListener("click", () => repondre(b, choix));
      boite.appendChild(b);
    }
    if (chrono) lancerMinuteur();
  }

  function lancerMinuteur() {
    clearInterval(minuteur);
    restant = DUREE;
    const barre = zone.querySelector(".quiz__minuteur span");
    const texte = zone.querySelector(".quiz__temps");
    // La barre se vide en continu grâce à une transition CSS
    barre.style.transition = "none";
    barre.style.width = "100%";
    requestAnimationFrame(() => requestAnimationFrame(() => {
      barre.style.transition = `width ${DUREE}s linear`;
      barre.style.width = "0%";
    }));
    minuteur = setInterval(() => {
      restant--;
      texte.textContent = `${restant}s`;
      texte.classList.toggle("quiz__temps--urgent", restant <= 5);
      if (restant <= 0) repondre(null, null);
    }, 1000);
  }

  function repondre(bouton, choix) {
    clearInterval(minuteur);
    const q = questions[index];
    const barre = zone.querySelector(".quiz__minuteur span");
    if (barre) { barre.style.width = getComputedStyle(barre).width; barre.style.transition = "none"; }
    const boutons = zone.querySelectorAll(".choix");
    boutons.forEach((b) => {
      b.disabled = true;
      if (b.textContent === q.bonne) b.classList.add("choix--bon");
    });
    const juste = choix === q.bonne;
    son.jouer(juste ? "bon" : "faux");
    if (juste) score++;
    if (juste && joueurs) joueurs[index % 2].score++;
    else {
      if (bouton) bouton.classList.add("choix--faux");
      erreurs.push({ question: q.question, bonne: q.bonne, donnee: choix });
    }
    const debut = juste ? "✔ Bonne réponse ! " : choix === null ? "⌛ Temps écoulé ! " : "✘ Raté. ";
    zone.querySelector(".quiz__info").textContent = debut + q.info;

    const suivant = document.createElement("button");
    suivant.className = "btn";
    const fini = survie ? !juste || index + 1 >= questions.length : index + 1 >= NB;
    suivant.textContent = fini ? "Voir mon résultat" : "Question suivante";
    suivant.addEventListener("click", () => {
      index++;
      fini ? resultat() : afficherQuestion();
    });
    zone.appendChild(suivant);
    suivant.focus();
  }

  function resultatDuo() {
    const [j1, j2] = joueurs;
    const egalite = j1.score === j2.score;
    const g = j1.score > j2.score ? j1 : j2;
    trophees.debloquer("duo");
    son.jouer("victoire");
    zone.innerHTML = `
      <div class="resultat">
        <p class="hero__sur-titre">Duel de savoir</p>
        <h3>${egalite ? "Égalité parfaite !" : `${echapper(g.nom)} l'emporte !`}</h3>
        <p class="resultat__score">${j1.score} – ${j2.score}</p>
        <p>${egalite ? "Comme deux Chevaliers d'Or de même force : la Guerre des Mille Jours continue…" : `${echapper(g.nom)} mérite sa place au Sanctuaire.`}</p>
        <div class="resultat__boutons">
          <button class="btn" type="button" data-action="revanche">Revanche</button>
          <button class="btn btn--discret" type="button" data-action="modes">Changer de mode</button>
        </div>
      </div>`;
    zone.querySelector('[data-action="revanche"]').addEventListener("click", () => demarrer(false, joueurs.map((j) => j.nom)));
    zone.querySelector('[data-action="modes"]').addEventListener("click", accueil);
  }

  function resultatSurvie() {
    const ancien = stock.lire("quiz-record-survie") || 0;
    stock.ecrire("quiz-record-survie", Math.max(ancien, score));
    if (score >= 10) trophees.debloquer("survie");
    son.jouer(score >= 10 ? "victoire" : "clic");
    const tout = score === questions.length;
    zone.innerHTML = `
      <div class="resultat">
        <p class="hero__sur-titre">Mode survie</p>
        <h3>${tout ? "Invincible !" : score >= 20 ? "Cosmos infini" : score >= 10 ? "Septième sens atteint" : "Ta vie s'est éteinte"}</h3>
        <p class="resultat__score">${score}</p>
        <p>${tout ? "Tu as répondu juste à toutes les questions du site !" : `bonne${score > 1 ? "s" : ""} réponse${score > 1 ? "s" : ""} d'affilée.`}</p>
        <p class="quiz__compteur">Record : ${Math.max(ancien, score)}${score > ancien ? " · ★ Nouveau record !" : ""}</p>
        ${erreurs.length ? `<p>La question fatale : <b>${echapper(erreurs[0].question)}</b><br>Réponse : <span class="recap__bon">${echapper(erreurs[0].bonne)}</span></p>` : ""}
        <div class="resultat__boutons">
          <button class="btn" type="button" data-action="rejouer">Rejouer</button>
          <button class="btn btn--discret" type="button" data-action="modes">Changer de mode</button>
        </div>
      </div>`;
    zone.querySelector('[data-action="rejouer"]').addEventListener("click", () => demarrer(false, null, true));
    zone.querySelector('[data-action="modes"]').addEventListener("click", accueil);
    zone.querySelector(".resultat__boutons").appendChild(boutonPartage(`J'ai enchaîné ${score} bonnes réponses en mode Survie sur le quiz des Chevaliers d'Or. Tu tiens plus longtemps ?`));
  }

  function resultat() {
    if (survie) return resultatSurvie();
    if (joueurs) return resultatDuo();
    const cle = chrono ? "quiz-record-chrono" : "quiz-record";
    const ancien = stock.lire(cle) || 0;
    const record = Math.max(score, ancien);
    stock.ecrire(cle, record);
    if (typeof trophees !== "undefined") {
      trophees.debloquer("quiz-fini");
      if (score === NB) trophees.debloquer("quiz-parfait");
      if (chrono && score >= 7) trophees.debloquer("quiz-chrono");
    }
    const rangs = [
      [10, "Grand Pope", "Parfait ! Le Sanctuaire t'appartient."],
      [8, "Chevalier d'Or", "Ton cosmos a atteint le septième sens."],
      [6, "Chevalier d'Argent", "Solide, mais les douze maisons te résistent encore."],
      [3, "Chevalier de Bronze", "Tu as du cœur… il te manque l'entraînement."],
      [0, "Apprenti", "Retourne t'entraîner sur l'île d'Andromède !"],
    ];
    const [, titre, phrase] = rangs.find(([min]) => score >= min);
    son.jouer(score >= 6 ? "victoire" : "clic");
    const recap = erreurs.length
      ? `<details class="recap">
          <summary>Revoir mes ${erreurs.length} erreur${erreurs.length > 1 ? "s" : ""}</summary>
          <ol>${erreurs.map((e) => `
            <li><p>${echapper(e.question)}</p>
              <span class="recap__faux">${e.donnee === null ? "Pas de réponse" : echapper(e.donnee)}</span>
              <span class="recap__bon">${echapper(e.bonne)}</span></li>`).join("")}
          </ol>
        </details>`
      : "";
    zone.innerHTML = `
      <div class="resultat">
        <p class="hero__sur-titre">Ton rang${chrono ? " · contre la montre" : ""}</p>
        <h3>${titre}</h3>
        <p class="resultat__score">${score} / ${NB}</p>
        <p>${phrase}</p>
        <p class="quiz__compteur">Meilleur score : ${record} / ${NB}${score > ancien ? " · ★ Nouveau record !" : ""}</p>
        ${recap}
        <div class="resultat__boutons">
          <button class="btn" type="button" data-action="rejouer">Rejouer</button>
          <button class="btn btn--discret" type="button" data-action="modes">Changer de mode</button>
        </div>
      </div>`;
    zone.querySelector('[data-action="rejouer"]').addEventListener("click", () => demarrer(chrono));
    zone.querySelector(".resultat__boutons").appendChild(boutonPartage(
      `J'ai obtenu ${score}/${NB} au quiz des Chevaliers d'Or${chrono ? " (contre la montre)" : ""} : rang ${titre} ! Tu fais mieux ?`));
    zone.querySelector('[data-action="modes"]').addEventListener("click", accueil);
  }

  // Raccourcis clavier : 1-4 pour répondre, Entrée pour continuer
  document.addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const b = zone.querySelector(`.choix[data-touche="${e.key}"]:not(:disabled)`);
    if (b) b.click();
  });

  accueil();
}

// ---------------------------------------------------------------
//  2. JEU DE MÉMOIRE
// ---------------------------------------------------------------
function memoire() {
  const plateau = document.getElementById("memoire");
  if (!plateau) return;
  const elCoups = document.getElementById("coups");
  const elTemps = document.getElementById("temps");
  const elPaires = document.getElementById("paires");
  const elRecord = document.getElementById("record");
  const elMessage = document.getElementById("message-memoire");
  const selectNiveau = document.getElementById("niveau");
  const selectMode = document.getElementById("mode-memoire");

  let retournees, trouvees, coups, secondes, chrono, bloque, nbPaires, mode;
  // Clé du record : un par niveau et par mode
  const cleRecord = () => (mode === "techniques" ? `memoire-record-tech-${nbPaires}` : `memoire-record-${nbPaires}`);

  function demarrer() {
    nbPaires = Number(selectNiveau.value);
    mode = selectMode ? selectMode.value : "symboles";
    clearInterval(chrono);
    chrono = null;
    retournees = [];
    trouvees = 0;
    coups = 0;
    secondes = 0;
    bloque = false;
    elMessage.textContent = "";
    majStats();

    const choisis = melanger(CHEVALIERS).slice(0, nbPaires);
    // Mode « techniques » : une carte chevalier + une carte technique par paire
    const cartes = melanger([
      ...choisis.map((c) => ({ c, tech: false })),
      ...choisis.map((c) => ({ c, tech: mode === "techniques" })),
    ]);
    plateau.innerHTML = "";
    plateau.style.setProperty("--colonnes", nbPaires <= 6 ? 4 : 6);
    for (const { c, tech } of cartes) {
      const carte = document.createElement("button");
      carte.type = "button";
      carte.className = "memo" + (tech ? " memo--tech" : "");
      carte.dataset.id = c.id;
      // Nom lu par les lecteurs d'écran (texte masqué, mis à jour au retournement)
      const avant = tech
        ? `<span class="memo__face memo__avant"><b>${echapper(c.techniques[0])}</b><small>Technique</small></span>`
        : `<span class="memo__face memo__avant"><b>${symboleTexte(c.symbole)}</b><small>${c.nom}</small></span>`;
      carte.innerHTML = `<span class="sr-only memo__nom">Carte cachée</span><span class="memo__face memo__dos" aria-hidden="true">✦</span>${avant.replace('class="memo__face memo__avant"', 'class="memo__face memo__avant" aria-hidden="true"')}`;
      carte.dataset.label = tech ? `Technique ${c.techniques[0]}` : `${c.nom}, ${c.signe}`;
      carte.addEventListener("click", () => retourner(carte, c));
      plateau.appendChild(carte);
    }
  }

  function majStats() {
    elCoups.textContent = coups;
    elTemps.textContent = `${secondes}s`;
    elPaires.textContent = `${trouvees} / ${nbPaires}`;
    const r = stock.lire(cleRecord());
    elRecord.textContent = r ? `${r.coups} coups · ${r.secondes}s` : "—";
  }

  function retourner(carte, c) {
    if (bloque || carte.classList.contains("retournee")) return;
    if (!chrono) chrono = setInterval(() => { secondes++; majStats(); }, 1000);

    carte.classList.add("retournee");
    son.jouer("retourne");
    carte.querySelector(".memo__nom").textContent = carte.dataset.label;
    retournees.push(carte);
    if (retournees.length < 2) return;

    coups++;
    const [a, b] = retournees;
    if (a.dataset.id === b.dataset.id) {
      a.classList.add("trouvee");
      b.classList.add("trouvee");
      retournees = [];
      trouvees++;
      son.jouer("paire");
      elMessage.textContent = mode === "techniques"
        ? `Paire trouvée : ${c.techniques[0]} est la technique de ${c.nom} !`
        : `Paire trouvée : ${c.nom} ${c.de} ${c.signe} !`;
      if (trouvees === nbPaires) victoire();
    } else {
      bloque = true;
      setTimeout(() => {
        for (const x of [a, b]) {
          x.classList.remove("retournee");
          x.querySelector(".memo__nom").textContent = "Carte cachée";
        }
        retournees = [];
        bloque = false;
      }, 900);
    }
    majStats();
  }

  function victoire() {
    clearInterval(chrono);
    const cle = cleRecord();
    const ancien = stock.lire(cle);
    const nouveau = !ancien || coups < ancien.coups || (coups === ancien.coups && secondes < ancien.secondes);
    if (nouveau) stock.ecrire(cle, { coups, secondes });
    majStats();
    elMessage.textContent = `Victoire en ${coups} coups et ${secondes}s !` + (nouveau ? " ★ Nouveau record !" : "");
    son.jouer("victoire");
    if (nbPaires === 12 && typeof trophees !== "undefined") trophees.debloquer("memoire-or");
    if (mode === "techniques" && nbPaires >= 6) trophees.debloquer("memoire-tech");
  }

  document.getElementById("rejouer").addEventListener("click", demarrer);
  selectNiveau.addEventListener("change", demarrer);
  if (selectMode) selectMode.addEventListener("change", demarrer);
  demarrer();
}

// ---------------------------------------------------------------
//  3. QUEL CHEVALIER D'OR ES-TU ?
// ---------------------------------------------------------------
// Dates du zodiaque : [mois, jour] de début de chaque signe
const DATES_SIGNES = [
  ["capricorne", 1, 1], ["verseau", 1, 20], ["poissons", 2, 19], ["belier", 3, 21],
  ["taureau", 4, 20], ["gemeaux", 5, 21], ["cancer", 6, 21], ["lion", 7, 23],
  ["vierge", 8, 23], ["balance", 9, 23], ["scorpion", 10, 23], ["sagittaire", 11, 22],
  ["capricorne", 12, 22],
];

function signeDepuisDate(mois, jour) {
  let id = "capricorne";
  for (const [s, m, j] of DATES_SIGNES) {
    if (mois > m || (mois === m && jour >= j)) id = s;
  }
  return CHEVALIERS.find((c) => c.id === id);
}

const QUESTIONS_PERSO = [
  {
    q: "Un ami est en danger. Que fais-tu ?",
    r: [
      ["Je fonce sans réfléchir", ["lion", "taureau"]],
      ["Je prépare un plan infaillible", ["gemeaux", "verseau"]],
      ["Je le protège avec mon propre corps", ["belier", "balance"]],
      ["Je fais payer ceux qui l'ont attaqué", ["scorpion", "cancer"]],
    ],
  },
  {
    q: "Ton arme préférée ?",
    r: [
      ["Mes poings, rien d'autre", ["taureau", "lion"]],
      ["Une lame tranchante", ["capricorne", "balance"]],
      ["La glace et le froid", ["verseau", "scorpion"]],
      ["Les roses et la beauté", ["poissons", "vierge"]],
    ],
  },
  {
    q: "Ton plus grand défaut ?",
    r: [
      ["L'orgueil", ["poissons", "cancer"]],
      ["Je suis trop sérieux", ["capricorne", "verseau"]],
      ["Je m'emporte vite", ["lion", "scorpion"]],
      ["Je garde trop de secrets", ["gemeaux", "vierge"]],
    ],
  },
  {
    q: "Où te sens-tu le mieux ?",
    r: [
      ["Au sommet d'une montagne", ["balance", "belier"]],
      ["Dans la neige de Sibérie", ["verseau"]],
      ["En méditation, en silence", ["vierge", "belier"]],
      ["Au cœur de la bataille", ["sagittaire", "taureau", "lion"]],
    ],
  },
  {
    q: "Ce qui compte le plus pour toi ?",
    r: [
      ["La justice", ["sagittaire", "lion", "capricorne"]],
      ["La puissance", ["gemeaux", "cancer"]],
      ["La sagesse", ["vierge", "balance"]],
      ["L'honneur", ["scorpion", "taureau", "sagittaire"]],
    ],
  },
  {
    q: "Comment tes amis te décrivent-ils ?",
    r: [
      ["Calme et bienveillant", ["belier", "balance"]],
      ["Mystérieux", ["gemeaux", "poissons", "vierge"]],
      ["Loyal jusqu'au bout", ["sagittaire", "capricorne", "lion"]],
      ["Froid mais juste", ["verseau", "scorpion"]],
    ],
  },
];

function afficherFiche(cible, c, intro) {
  if (typeof trophees !== "undefined") trophees.debloquer("ton-chevalier");
  cible.innerHTML = `
    <div class="fiche">
      <span class="fiche__symbole" aria-hidden="true">${symboleTexte(c.symbole)}</span>
      <p class="hero__sur-titre">${intro}</p>
      <h3>${c.nom}</h3>
      <p class="detail__alias">${c.alias} — Maison ${c.de} ${c.signe}</p>
      <p>${c.description}</p>
      <ul class="fiche__tech">${c.techniques.map((t) => `<li class="carte__tech">${t}</li>`).join("")}</ul>
      <button class="btn btn--discret" type="button">▣ Télécharger ma carte</button>
    </div>`;
  cible.querySelector(".fiche button").addEventListener("click", () => telechargerCarte(c));
  cible.querySelector(".fiche").appendChild(boutonPartage(`Mon Chevalier d'Or est ${c.nom} ${c.de} ${c.signe}, ${c.alias} ! Et toi ?`));
}

function quelChevalier() {
  const formDate = document.getElementById("form-date");
  if (!formDate) return;

  // --- Par date de naissance ---
  const resDate = document.getElementById("resultat-date");
  formDate.addEventListener("submit", (e) => {
    e.preventDefault();
    const valeur = document.getElementById("naissance").value;
    if (!valeur) return;
    const [, mois, jour] = valeur.split("-").map(Number);
    afficherFiche(resDate, signeDepuisDate(mois, jour), "Ton signe te place sous la protection de");
  });

  // --- Test de personnalité ---
  const zone = document.getElementById("test");
  let etape, points;

  function demarrer() {
    etape = 0;
    points = Object.fromEntries(CHEVALIERS.map((c) => [c.id, 0]));
    poser();
  }

  function poser() {
    const { q, r } = QUESTIONS_PERSO[etape];
    zone.innerHTML = `
      <div class="quiz__progression"><span style="width:${(etape / QUESTIONS_PERSO.length) * 100}%"></span></div>
      <p class="quiz__compteur">Question ${etape + 1} / ${QUESTIONS_PERSO.length}</p>
      <h3 class="quiz__question">${q}</h3>
      <div class="quiz__choix"></div>`;
    const boite = zone.querySelector(".quiz__choix");
    for (const [texte, ids] of melanger(r)) {
      const b = document.createElement("button");
      b.className = "choix";
      b.type = "button";
      b.textContent = texte;
      b.addEventListener("click", () => {
        ids.forEach((id) => (points[id] += 1));
        etape++;
        etape < QUESTIONS_PERSO.length ? poser() : finir();
      });
      boite.appendChild(b);
    }
  }

  function finir() {
    const max = Math.max(...Object.values(points));
    const gagnants = CHEVALIERS.filter((c) => points[c.id] === max);
    const elu = gagnants[Math.floor(Math.random() * gagnants.length)];
    afficherFiche(zone, elu, "Ton âme résonne avec le cosmos de");
    const b = document.createElement("button");
    b.className = "btn";
    b.textContent = "Refaire le test";
    b.addEventListener("click", demarrer);
    zone.querySelector(".fiche").appendChild(b);
  }

  demarrer();
}


// ---------------------------------------------------------------
//  4. QUESTION DU JOUR (accueil) : la même pour tout le monde chaque jour
// ---------------------------------------------------------------
// Générateur pseudo-aléatoire reproductible (mulberry32)
function aleaFixe(graine) {
  return () => {
    graine |= 0; graine = (graine + 0x6d2b79f5) | 0;
    let t = Math.imul(graine ^ (graine >>> 15), 1 | graine);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function questionDuJour() {
  const zone = document.getElementById("question-jour");
  if (!zone) return;
  const d = new Date();
  const jour = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const hier = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1);
  const jourHier = `${hier.getFullYear()}-${String(hier.getMonth() + 1).padStart(2, "0")}-${String(hier.getDate()).padStart(2, "0")}`;

  // On remplace Math.random le temps de tirer la question : même tirage pour tous
  const vraiHasard = Math.random;
  Math.random = aleaFixe(Number(jour.replaceAll("-", "")));
  let q, ordre;
  try {
    const toutes = genererQuestions();
    q = toutes[Math.floor(Math.random() * toutes.length)];
    ordre = melanger(q.choix);
  } finally {
    Math.random = vraiHasard;
  }

  const etat = stock.lire("question-jour") || { serie: 0 };
  zone.innerHTML = `
    <p class="hero__sur-titre">Question du jour · ${d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })}</p>
    <h3 class="quiz__question">${echapper(q.question)}</h3>
    <div class="quiz__choix"></div>
    <p class="quiz__info" aria-live="polite"></p>
    <p class="quiz__compteur qdj__serie"></p>`;
  const boite = zone.querySelector(".quiz__choix");
  const info = zone.querySelector(".quiz__info");
  const serie = zone.querySelector(".qdj__serie");
  const afficherSerie = (n) => {
    serie.textContent = n > 0 ? `🔥 Série : ${n} jour${n > 1 ? "s" : ""} de bonnes réponses d'affilée` : "Reviens demain pour une nouvelle question !";
  };

  function corriger(choix, rejouer) {
    boite.querySelectorAll(".choix").forEach((b) => {
      b.disabled = true;
      if (b.textContent === q.bonne) b.classList.add("choix--bon");
      else if (b.textContent === choix) b.classList.add("choix--faux");
    });
    const juste = choix === q.bonne;
    info.textContent = (juste ? "✔ Bravo ! " : "✘ Raté. ") + q.info;
    if (!rejouer) {
      son.jouer(juste ? "bon" : "faux");
      const continue_ = etat.dernier === jourHier && etat.juste;
      etat.serie = juste ? (continue_ ? etat.serie + 1 : 1) : 0;
      Object.assign(etat, { dernier: jour, choix, juste });
      stock.ecrire("question-jour", etat);
      if (juste && typeof trophees !== "undefined") trophees.debloquer("question-jour");
    }
    afficherSerie(etat.serie);
  }

  for (const choix of ordre) {
    const b = document.createElement("button");
    b.className = "choix";
    b.type = "button";
    b.textContent = choix;
    b.addEventListener("click", () => corriger(choix, false));
    boite.appendChild(b);
  }
  // Déjà répondu aujourd'hui : on affiche directement la correction
  if (etat.dernier === jour) corriger(etat.choix, true);
}

document.addEventListener("DOMContentLoaded", () => {
  questionDuJour();
  quiz();
  memoire();
  quelChevalier();
});
