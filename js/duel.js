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

  for (const sel of [selA, selB]) {
    for (const c of CHEVALIERS) {
      const o = document.createElement("option");
      o.value = c.id;
      o.textContent = `${symboleTexte(c.symbole)} ${c.nom} — ${c.signe}`;
      sel.appendChild(o);
    }
  }

  // Présélection depuis l'adresse : duel.html#camus ou duel.html#camus-milo
  const [cleA, cleB] = location.hash.slice(1).split("-");
  const ca = trouverChevalier(cleA), cb = trouverChevalier(cleB);
  selA.value = ca ? ca.id : "belier";
  selB.value = cb ? cb.id : (selA.value === "vierge" ? "lion" : "vierge");

  const choisi = (sel) => CHEVALIERS.find((c) => c.id === sel.value);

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
        phrase = `${Math.max(va, vb)} manche${Math.max(va, vb) > 1 ? "s" : ""} à ${Math.min(va, vb)}. Le cosmos du gardien de la Maison ${g.de} ${g.signe} a brûlé plus fort.`;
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

document.addEventListener("DOMContentLoaded", duel);
