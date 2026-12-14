// ============================================================
//  Mode aventure : traverser les douze maisons en moins de 12 heures
//  (utilise CHEVALIERS, BRONZES, echapper, symboleTexte, trophees, son)
// ============================================================

const DUREE_MAX = 12; // heures avant que la dernière flamme ne s'éteigne

// Puissance d'un gardien = somme de ses statistiques (36 à 48)
const puissance = (c) => Object.values(c.stats).reduce((a, b) => a + b, 0);
const borne = (x, min, max) => Math.max(min, Math.min(max, x));
const heureTexte = (h) => `${Math.floor(h)} h${h % 1 ? " 30" : ""}`;

function aventure() {
  const zone = document.getElementById("aventure");
  if (!zone) return;
  let etat;

  // ---------- Écran 1 : choix du héros ----------
  function accueil() {
    zone.innerHTML = `
      <h2>Choisis ton Chevalier de Bronze</h2>
      <p class="section__intro">Tes quatre compagnons t'accompagnent : à chaque temple, l'un d'eux peut rester en arrière pour affronter le gardien à ta place… mais ils ne sont que quatre.</p>
      <div class="aventure__heros">
        ${BRONZES.map((b) => `
          <button class="mode" type="button" data-id="${b.id}">
            <span class="bronze__embleme" aria-hidden="true">${echapper(b.lettre)}</span>
            <b>${echapper(b.nom)}</b>
            <small>${echapper(b.constellation)}</small>
          </button>`).join("")}
      </div>`;
    zone.querySelectorAll("[data-id]").forEach((bt) =>
      bt.addEventListener("click", () => demarrer(BRONZES.find((b) => b.id === bt.dataset.id)))
    );
  }

  function demarrer(heros) {
    etat = {
      heros,
      compagnons: BRONZES.filter((b) => b !== heros).map((b) => b.nom),
      cosmos: 60,
      heures: 0,
      maison: 0,
      echecs: 0,
      aides: 0,
      journal: [],
    };
    son.jouer("clic");
    afficherMaison();
  }

  // ---------- Les options proposées dans chaque maison ----------
  function options(i) {
    const c = CHEVALIERS[i];
    if (c.id === "belier") {
      return [
        { texte: "Laisser Mû réparer vos armures", aide: "+25 cosmos · 1 h", action: () => fin(1, 25, `Mû répare vos armures avec son sang. Vous repartez plus forts.`) },
        { texte: "Repartir aussitôt", aide: "30 min", action: () => fin(0.5, 0, `Mû vous laisse passer sans combattre. « Les onze maisons suivantes ne seront pas aussi clémentes. »`) },
      ];
    }
    if (c.id === "balance") {
      const perdu = BRONZES.filter((b) => b !== etat.heros).length > etat.compagnons.length;
      return [
        {
          texte: "Briser le cercueil de glace", aide: `−15 cosmos · 1 h${perdu ? " · un compagnon revient" : ""}`,
          action: () => {
            if (perdu) {
              const revenu = BRONZES.find((b) => b !== etat.heros && !etat.compagnons.includes(b.nom));
              etat.compagnons.push(revenu.nom);
            }
            fin(1, -15, `Le temple est vide, mais un cercueil de glace y attend. Vous le brisez en unissant vos cosmos${perdu ? " : un compagnon resté en arrière vous rejoint" : ""}.`);
          },
        },
        { texte: "Traverser le temple vide", aide: "30 min", action: () => fin(0.5, 0, `Dohko est loin, aux Cinq Pics de Rozan. Vous traversez la Maison de la Balance sans combattre.`) },
      ];
    }
    if (c.id === "sagittaire") {
      return [
        { texte: "Lire le testament gravé dans la pierre", aide: "+25 cosmos · 30 min", action: () => fin(0.5, 25, `« Aux jeunes gens qui viennent ici, je vous confie Athéna. » Les mots d'Aiolos raniment ton cosmos.`) },
      ];
    }

    // Maison avec un combat
    const p = chance(c);
    const liste = [
      { texte: `Affronter ${c.nom}`, aide: `${Math.round(p * 100)} % de réussite · 1 h`, action: () => combat(c, p, false) },
    ];
    if (etat.cosmos >= 20) {
      const p2 = borne(p + 0.3, 0, 0.95);
      liste.push({ texte: "Brûler ton cosmos jusqu'au septième sens", aide: `${Math.round(p2 * 100)} % de réussite · −20 cosmos · 1 h`, action: () => combat(c, p2, true) });
    }
    if (etat.compagnons.length) {
      const ami = etat.compagnons[0];
      liste.push({
        texte: `Laisser ${ami} affronter ${c.nom}`, aide: "Réussite assurée · 1 h · un compagnon de moins",
        action: () => {
          etat.compagnons.shift();
          etat.aides++;
          fin(1, 0, `${ami} reste en arrière : « Va, je m'occupe de ${c.nom} ! » Tu poursuis ta route seul.`);
        },
      });
    }
    return liste;
  }

  // Chance de vaincre un gardien : dépend de ton cosmos et de sa puissance
  function chance(c) {
    let p = 0.32 + etat.cosmos / 140 - (puissance(c) - 38) / 32;
    if (etat.heros.adversaires.includes(c.id)) p += 0.1; // un combat que ton héros connaît
    return borne(p, 0.1, 0.9);
  }

  function combat(c, p, septiemeSens) {
    if (septiemeSens) etat.cosmos -= 20;
    const tech = etat.heros.techniques[Math.floor(Math.random() * etat.heros.techniques.length)];
    if (Math.random() < p) {
      son.jouer("bon");
      fin(1, 10, `${septiemeSens ? "Ton cosmos atteint le septième sens ! " : ""}${tech} frappe ${c.nom}. Le gardien ${c.de} ${c.signe} reconnaît ta valeur et te laisse passer.`, true);
    } else {
      son.jouer("faux");
      etat.echecs++;
      fin(1.5, -15, `${c.nom} riposte avec ${c.techniques[0]}. Tu finis par passer, mais épuisé… et tu as perdu un temps précieux.`, false);
    }
  }

  // Termine la maison en cours : temps, cosmos, journal
  function fin(heures, cosmos, texte, reussi = null) {
    const c = CHEVALIERS[etat.maison];
    etat.heures += heures;
    etat.cosmos = borne(etat.cosmos + cosmos, 0, 100);
    etat.journal.push({ maison: c, texte, reussi });
    etat.maison++;
    if (etat.heures >= DUREE_MAX) return finale(false);
    if (etat.maison >= 12) return finale(true);
    afficherMaison();
  }

  // ---------- Affichage d'une maison ----------
  function entete() {
    const restant = DUREE_MAX - etat.heures;
    const flammes = Array.from({ length: 12 }, (_, i) => `<span class="${i < Math.ceil(restant) ? "allume" : ""}"></span>`).join("");
    return `
      <div class="aventure__etat">
        <div><small>Héros</small><b>${echapper(etat.heros.nom)}</b></div>
        <div><small>Temps restant</small><b>${heureTexte(restant)}</b><div class="aventure__flammes" aria-hidden="true">${flammes}</div></div>
        <div><small>Cosmos</small><b>${etat.cosmos}</b><div class="aventure__cosmos"><span style="width:${etat.cosmos}%"></span></div></div>
        <div><small>Compagnons</small><b>${etat.compagnons.length ? etat.compagnons.map(echapper).join(", ") : "Aucun"}</b></div>
      </div>`;
  }

  function afficherMaison() {
    const c = CHEVALIERS[etat.maison];
    const dernier = etat.journal[etat.journal.length - 1];
    zone.innerHTML = `
      ${entete()}
      ${dernier ? `<p class="aventure__recit aventure__recit--${dernier.reussi === false ? "echec" : "ok"}">${echapper(dernier.texte)}</p>` : ""}
      <div class="aventure__maison">
        <span class="aventure__symbole" aria-hidden="true">${symboleTexte(c.symbole)}</span>
        <p class="hero__sur-titre">Maison ${c.maison} / 12</p>
        <h2>Le temple ${c.de} ${c.signe}</h2>
        <p>${["belier", "balance", "sagittaire"].includes(c.id)
          ? (c.id === "belier" ? `Mû, le gardien du premier temple, vous attend sans hostilité.` : c.id === "balance" ? `Personne ne garde ce temple… mais quelque chose y brille d'un éclat glacé.` : `Le temple d'Aiolos est désert. Sur le mur, des mots gravés.`)
          : `${echapper(c.nom)}, ${echapper(c.alias.toLowerCase())}, te barre la route.`}</p>
      </div>
      <div class="aventure__choix"></div>`;
    const boite = zone.querySelector(".aventure__choix");
    options(etat.maison).forEach((o, n) => {
      const b = document.createElement("button");
      b.className = "choix";
      b.type = "button";
      b.dataset.touche = n + 1;
      b.innerHTML = `<b>${echapper(o.texte)}</b><small>${echapper(o.aide)}</small>`;
      b.addEventListener("click", o.action);
      boite.appendChild(b);
    });
    boite.querySelector("button").focus({ preventScroll: true });
  }

  // ---------- Fin de partie ----------
  function finale(aTemps) {
    const victoire = aTemps && etat.heures < DUREE_MAX;
    let titre, texte;
    if (victoire) {
      titre = "Athéna est sauvée !";
      texte = `Au palais, ${etat.heros.nom} affronte le Grand Pope démasqué : c'est Saga. La lumière du bouclier d'Athéna retire la flèche d'or alors qu'il restait ${heureTexte(DUREE_MAX - etat.heures)}.`;
      son.jouer("victoire");
      trophees.debloquer("athena-sauvee");
      if (etat.aides === 0) trophees.debloquer("seul-contre-tous");
    } else {
      titre = "La dernière flamme s'éteint…";
      texte = `L'horloge du Zodiaque a brûlé ses douze heures. ${etat.heros.nom} n'a pas atteint le palais à temps. Retente ta chance : chaque choix compte.`;
      son.jouer("faux");
    }
    const record = stock.lire("aventure-record");
    const restant = DUREE_MAX - etat.heures;
    if (victoire && (record === null || restant > record)) stock.ecrire("aventure-record", restant);
    zone.innerHTML = `
      ${entete()}
      <div class="resultat">
        <p class="hero__sur-titre">${victoire ? "Victoire" : "Défaite"}</p>
        <h3>${titre}</h3>
        <p>${echapper(texte)}</p>
        <p class="quiz__compteur">Combats perdus : ${etat.echecs} · Compagnons sacrifiés : ${etat.aides} · Cosmos final : ${etat.cosmos}${victoire && (record === null || restant > record) ? " · ★ Nouveau record de temps !" : ""}</p>
        <details class="recap">
          <summary>Revoir ton parcours</summary>
          <ol>${etat.journal.map((j) => `<li><p><b>${symboleTexte(j.maison.symbole)} ${echapper(j.maison.signe)}</b> — ${echapper(j.texte)}</p></li>`).join("")}</ol>
        </details>
        <div class="resultat__boutons">
          <button class="btn" type="button" data-action="rejouer">Rejouer avec ${echapper(etat.heros.nom)}</button>
          <button class="btn btn--discret" type="button" data-action="heros">Changer de héros</button>
        </div>
      </div>`;
    zone.querySelector('[data-action="rejouer"]').addEventListener("click", () => demarrer(etat.heros));
    zone.querySelector('[data-action="heros"]').addEventListener("click", accueil);
    zone.querySelector(".resultat__boutons").appendChild(boutonPartage(victoire
      ? `J'ai sauvé Athéna avec ${etat.heros.nom} : les douze maisons traversées avec ${heureTexte(DUREE_MAX - etat.heures)} d'avance !`
      : `La dernière flamme s'est éteinte avant que ${etat.heros.nom} n'atteigne le Grand Pope… Tu feras mieux ?`));
  }

  // Raccourcis clavier 1, 2, 3 pour choisir
  document.addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const b = zone.querySelector(`.aventure__choix .choix[data-touche="${e.key}"]`);
    if (b) b.click();
  });

  accueil();
}

document.addEventListener("DOMContentLoaded", aventure);
