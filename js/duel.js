// ============================================================
//  Le Duel : comparaison de deux Chevaliers d'Or + combat en 3 manches
//  (utilise CHEVALIERS, STATS, radarSVG, echapper, melanger)
// ============================================================

const COULEUR_A = "#f5d97a";
const COULEUR_B = "#7aa2ff";

function duel() {
  const selA = document.getElementById("duel-a");
  if (!selA) return;
  const selB = document.getElementById("duel-b");
  const radar = document.getElementById("duel-radar");
  const barres = document.getElementById("duel-barres");
  const journal = document.getElementById("duel-journal");
  const verdict = document.getElementById("duel-verdict");
  const lancer = document.getElementById("duel-lancer");
  const calme = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let minuteurs = [];

  // Ton chevalier créé sur « Crée ton Chevalier » rejoint la liste
  const perso = lirePerso();
  const COMBATTANTS = perso ? [perso, ...CHEVALIERS] : CHEVALIERS;
  for (const sel of [selA, selB]) {
    for (const c of COMBATTANTS) {
      const o = document.createElement("option");
      o.value = c.id;
      o.textContent = c.perso ? `★ ${c.nom} (ton chevalier) — ${c.signe}` : `${symboleTexte(c.symbole)} ${c.nom} — ${c.signe}`;
      sel.appendChild(o);
    }
  }

  // Présélection depuis l'adresse : duel.html#camus ou duel.html#camus-milo
  const [cleA, cleB] = location.hash.slice(1).split("-");
  const trouver = (cle) => (perso && cle === "perso" ? perso : trouverChevalier(cle));
  const ca = trouver(cleA), cb = trouver(cleB);
  selA.value = ca ? ca.id : "belier";
  selB.value = cb ? cb.id : (selA.value === "vierge" ? "lion" : "vierge");

  const choisi = (sel) => COMBATTANTS.find((c) => c.id === sel.value);

  function effacerCombat() {
    minuteurs.forEach(clearTimeout);
    minuteurs = [];
    journal.innerHTML = "";
    verdict.innerHTML = "";
    lancer.disabled = false;
  }

  function comparer() {
    effacerCombat();
    const a = choisi(selA), b = choisi(selB);
    history.replaceState(null, "", `#${a.slug}-${b.slug}`);
    radar.innerHTML = radarSVG([
      { chevalier: a, couleur: COULEUR_A },
      { chevalier: b, couleur: COULEUR_B },
    ], 280) + `
      <p class="duel__legende">
        <span style="--couleur:${COULEUR_A}">${echapper(a.nom)}</span>
        <span style="--couleur:${COULEUR_B}">${echapper(b.nom)}</span>
      </p>`;

    barres.innerHTML = STATS.map(([k, label]) => {
      const va = a.stats[k], vb = b.stats[k];
      return `
        <div class="duel__ligne">
          <b class="${va > vb ? "duel__plus" : ""}">${va}</b>
          <div class="duel__jauge duel__jauge--a"><span style="width:${va * 10}%"></span></div>
          <span class="duel__stat">${label}</span>
          <div class="duel__jauge duel__jauge--b"><span style="width:${vb * 10}%"></span></div>
          <b class="${vb > va ? "duel__plus" : ""}">${vb}</b>
        </div>`;
    }).join("");
  }

  // Une manche : une statistique tirée au sort + un peu de hasard (0 à 3)
  function manche(a, b, stat) {
    const [k, label] = stat;
    const sa = a.stats[k] + Math.floor(Math.random() * 4);
    const sb = b.stats[k] + Math.floor(Math.random() * 4);
    const tech = (c) => c.techniques[Math.floor(Math.random() * c.techniques.length)];
    const ta = tech(a), tb = tech(b);
    let texte, gagnant = null;
    if (sa === sb) {
      texte = `${a.nom} lance ${ta}, ${b.nom} répond par ${tb} : les deux cosmos s'annulent.`;
    } else {
      gagnant = sa > sb ? a : b;
      const perdant = gagnant === a ? b : a;
      const t = gagnant === a ? ta : tb;
      const phrases = [
        `${gagnant.nom} prend l'avantage en ${label.toLowerCase()} avec ${t} ; ${perdant.nom} vacille.`,
        `${t} ! ${perdant.nom} est projeté contre une colonne du temple.`,
        `Le cosmos de ${gagnant.nom} s'embrase : ${t} touche ${perdant.nom} de plein fouet.`,
        `${perdant.nom} ne voit pas venir ${t}. Manche pour ${gagnant.nom}.`,
      ];
      texte = phrases[Math.floor(Math.random() * phrases.length)];
    }
    return { label, texte, gagnant };
  }

  function combattre() {
    effacerCombat();
    const a = choisi(selA), b = choisi(selB);

    if (a === b) {
      verdict.innerHTML = `<div class="resultat"><h3>Un seul cosmos</h3><p>${echapper(a.nom)} ne peut pas se combattre lui-même… Choisis deux gardiens différents.</p></div>`;
      return;
    }

    lancer.disabled = true;
    const manches = melanger(STATS).slice(0, 3).map((s) => manche(a, b, s));
    const pause = calme ? 0 : 900;

    manches.forEach((m, i) => {
      minuteurs.push(setTimeout(() => {
        const li = document.createElement("li");
        li.innerHTML = `<b>Manche ${i + 1} · ${echapper(m.label)}</b> ${echapper(m.texte)}`;
        if (m.gagnant) li.style.setProperty("--couleur", m.gagnant === a ? COULEUR_A : COULEUR_B);
        journal.appendChild(li);
        son.jouer("coup");
      }, pause * (i + 1)));
    });

    minuteurs.push(setTimeout(() => {
      const va = manches.filter((m) => m.gagnant === a).length;
      const vb = manches.filter((m) => m.gagnant === b).length;
      let titre, phrase;
      if (va === vb) {
        titre = "La Guerre des Mille Jours";
        phrase = `Aucun des deux ne cède. Selon la légende du Sanctuaire, un combat entre Chevaliers d'Or de force égale pourrait durer mille jours, ou les anéantir tous les deux.`;
      } else {
        const g = va > vb ? a : b;
        titre = `${g.nom} l'emporte`;
        phrase = `${Math.max(va, vb)} manche${Math.max(va, vb) > 1 ? "s" : ""} à ${Math.min(va, vb)}. ${g.perso
          ? `Le cosmos de ${g.nom}, ${g.alias.toLowerCase()}, a brûlé plus fort qu'une armure d'or !`
          : `Le cosmos du gardien de la Maison ${g.de} ${g.signe} a brûlé plus fort.`}`;
        if (g.perso) trophees.debloquer("disciple");
      }
      verdict.innerHTML = `
        <div class="resultat">
          <p class="hero__sur-titre">Verdict</p>
          <h3>${echapper(titre)}</h3>
          <p>${echapper(phrase)}</p>
          <button class="btn" type="button">Revanche</button>
        </div>`;
      verdict.querySelector("button").addEventListener("click", combattre);
      son.jouer("victoire");
      trophees.debloquer("duel");
      if (va === vb) trophees.debloquer("mille-jours");
      lancer.disabled = false;
    }, pause * (manches.length + 1)));
  }

  selA.addEventListener("change", comparer);
  selB.addEventListener("change", comparer);
  document.getElementById("duel-echanger").addEventListener("click", () => {
    [selA.value, selB.value] = [selB.value, selA.value];
    comparer();
  });
  lancer.addEventListener("click", combattre);
  comparer();
}

// ============================================================
//  Tournoi des Ors : 8 chevaliers, élimination directe
// ============================================================

// Combat rapide en 3 manches (même principe que le duel)
function combatRapide(a, b) {
  let va = 0, vb = 0;
  for (const [k] of melanger(STATS).slice(0, 3)) {
    const sa = a.stats[k] + Math.floor(Math.random() * 4);
    const sb = b.stats[k] + Math.floor(Math.random() * 4);
    if (sa > sb) va++;
    else if (sb > sa) vb++;
  }
  if (va === vb) {
    // Guerre des Mille Jours : Athéna doit départager
    return { gagnant: Math.random() < 0.5 ? a : b, score: `${va}-${vb}`, milleJours: true };
  }
  return { gagnant: va > vb ? a : b, score: va > vb ? `${va}-${vb}` : `${vb}-${va}`, milleJours: false };
}

function tournoi() {
  const zone = document.getElementById("tournoi");
  if (!zone) return;
  const prono = zone.querySelector(".tournoi__pronostic");
  const lancer = document.getElementById("tournoi-lancer");
  const tirage = document.getElementById("tournoi-tirage");
  const tableau = document.getElementById("tournoi-tableau");
  const resultat = document.getElementById("tournoi-resultat");
  const calme = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let participants = [], favori = null, minuteurs = [];

  function nouveauTirage() {
    minuteurs.forEach(clearTimeout);
    minuteurs = [];
    participants = melanger(CHEVALIERS).slice(0, 8);
    favori = null;
    tableau.innerHTML = "";
    resultat.innerHTML = "";
    lancer.disabled = true;
    lancer.textContent = "Choisis ton favori";
    tirage.disabled = false;
    prono.innerHTML = participants.map((c) => `
      <button class="tournoi__candidat" type="button" role="radio" aria-checked="false" data-id="${c.id}">
        <span aria-hidden="true">${symboleTexte(c.symbole)}</span> ${echapper(c.nom)}
      </button>`).join("");
    prono.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
      favori = participants.find((c) => c.id === b.dataset.id);
      prono.querySelectorAll("button").forEach((x) => x.setAttribute("aria-checked", x === b));
      lancer.disabled = false;
      lancer.textContent = `⚔ Lancer le tournoi (favori : ${favori.nom})`;
      son.jouer("clic");
    }));
    // Tableau vide pour voir les affiches des quarts
    dessinerTableau([[...participants]], []);
  }

  // tours : liste des participants de chaque tour ; matchs : résultats déjà joués
  function dessinerTableau(tours, matchs) {
    const noms = ["Quarts de finale", "Demi-finales", "Finale", "Champion"];
    let html = "";
    for (let t = 0; t < 4; t++) {
      const liste = tours[t] || [];
      html += `<div class="tournoi__tour"><h3>${noms[t]}</h3><div class="tournoi__matchs">`;
      if (t === 3) {
        const champ = liste[0];
        html += `<div class="tournoi__champion${champ ? " tournoi__champion--ok" : ""}">${champ ? `<span aria-hidden="true">${symboleTexte(champ.symbole)}</span><b>${echapper(champ.nom)}</b>` : "?"}</div>`;
      } else {
        const nbMatchs = 4 >> t;
        for (let m = 0; m < nbMatchs; m++) {
          const a = liste[2 * m], b = liste[2 * m + 1];
          const r = matchs.find((x) => x.tour === t && x.index === m);
          const ligne = (c) => {
            if (!c) return `<li class="tournoi__vide">—</li>`;
            const etat = r ? (r.gagnant === c ? "gagne" : "perd") : "";
            return `<li class="${etat ? `tournoi__${etat}` : ""}${favori === c ? " tournoi__favori" : ""}">${symboleTexte(c.symbole)} ${echapper(c.nom)}</li>`;
          };
          html += `<ul class="tournoi__match">${ligne(a)}${ligne(b)}${r ? `<li class="tournoi__score">${r.score}${r.milleJours ? " · Athéna départage" : ""}</li>` : ""}</ul>`;
        }
      }
      html += "</div></div>";
    }
    tableau.innerHTML = html;
  }

  function jouer() {
    if (!favori) return;
    lancer.disabled = true;
    tirage.disabled = true;
    prono.querySelectorAll("button").forEach((b) => (b.disabled = true));
    resultat.innerHTML = "";

    // On calcule tout le tournoi, puis on le révèle match par match
    const tours = [participants];
    const matchs = [];
    for (let t = 0; t < 3; t++) {
      const suivants = [];
      for (let m = 0; m < tours[t].length / 2; m++) {
        const r = combatRapide(tours[t][2 * m], tours[t][2 * m + 1]);
        matchs.push({ tour: t, index: m, ...r });
        suivants.push(r.gagnant);
      }
      tours.push(suivants);
    }

    const pause = calme ? 0 : 700;
    matchs.forEach((_, i) => {
      minuteurs.push(setTimeout(() => {
        const joues = matchs.slice(0, i + 1);
        // Chaque vainqueur avance dans la case suivante dès que son match est joué
        const visibles = [tours[0]];
        for (let t = 1; t <= 3; t++) {
          visibles.push(Array.from({ length: tours[t].length }, (_, k) =>
            joues.find((m) => m.tour === t - 1 && m.index === k)?.gagnant));
        }
        dessinerTableau(visibles, joues);
        son.jouer("coup");
      }, pause * (i + 1)));
    });

    minuteurs.push(setTimeout(() => {
      const champion = tours[3][0];
      const bon = champion === favori;
      son.jouer(bon ? "victoire" : "faux");
      if (bon) trophees.debloquer("prophete");
      resultat.innerHTML = `
        <div class="resultat">
          <p class="hero__sur-titre">${bon ? "Pronostic gagnant" : "Pronostic perdu"}</p>
          <h3>${echapper(champion.nom)} remporte le tournoi !</h3>
          <p>${bon ? `Tu avais vu juste : ${echapper(favori.nom)} était le plus fort.` : `Ton favori, ${echapper(favori.nom)}, n'est pas allé au bout.`}</p>
          <button class="btn" type="button">↻ Nouveau tournoi</button>
        </div>`;
      resultat.querySelector("button").addEventListener("click", nouveauTirage);
      resultat.querySelector(".resultat").appendChild(boutonPartage(bon
        ? `J'avais prédit la victoire de ${champion.nom} au Tournoi des Ors ! 🔮`
        : `${champion.nom} remporte le Tournoi des Ors… et mon favori ${favori.nom} est tombé.`));
      tirage.disabled = false;
    }, pause * (matchs.length + 1)));
  }

  lancer.addEventListener("click", jouer);
  tirage.addEventListener("click", nouveauTirage);
  nouveauTirage();
}

document.addEventListener("DOMContentLoaded", () => {
  duel();
  tournoi();
});
