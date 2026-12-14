// ============================================================
//  « Crée ton Chevalier » : formulaire, aperçu en direct, sauvegarde
//  (utilise CONSTELLATIONS_PERSO, POINTS_PERSO, STATS, CHEVALIERS,
//   radarSVG, lirePerso, telechargerCarte, trophees, son, echapper)
// ============================================================

const MOTS_TECHNIQUE = {
  debut: ["Comète", "Poing", "Tempête", "Rugissement", "Éclair", "Vague", "Spirale", "Aile", "Griffe", "Lame", "Pluie", "Hurlement"],
  fin: ["de l'Aurore", "du Néant", "céleste", "de cristal", "écarlate", "galactique", "des étoiles", "du crépuscule", "foudroyante", "d'argent"],
};

function creerChevalier() {
  const form = document.getElementById("form-perso");
  if (!form) return;
  const selConst = form.constellation;
  const zoneStats = document.getElementById("perso-stats");
  const champTech = document.getElementById("perso-technique");
  // Les curseurs sont lus par leur id (la stat « technique » et le champ texte ne doivent pas se confondre)
  const curseur = (k) => document.getElementById(`stat-${k}`);
  const infoPoints = document.getElementById("perso-points");
  const erreur = document.getElementById("perso-erreur");

  // Constellations
  selConst.innerHTML = CONSTELLATIONS_PERSO.map(([n]) => `<option>${echapper(n)}</option>`).join("");

  // Éléments (boutons radio)
  const fs = form.querySelector(".creer__elements");
  for (const [el, icone] of [["Feu", "🔥"], ["Terre", "⛰"], ["Air", "🌪"], ["Eau", "🌊"]]) {
    fs.insertAdjacentHTML("beforeend", `
      <label class="creer__element"><input type="radio" name="element" value="${el}"><span aria-hidden="true">${icone}</span> ${el}</label>`);
  }

  // Statistiques : curseurs de 1 à 10, total plafonné à POINTS_PERSO
  zoneStats.innerHTML = STATS.map(([k, label]) => `
    <div class="creer__stat">
      <label for="stat-${k}">${label}</label>
      <input type="range" id="stat-${k}" name="stat-${k}" min="1" max="10" step="1">
      <output for="stat-${k}"></output>
    </div>`).join("");

  const constActuelle = () => CONSTELLATIONS_PERSO.find(([n]) => n === selConst.value);

  // Valeurs de départ : le chevalier déjà créé, sinon un profil équilibré
  const existant = lirePerso();
  form.nom.value = existant ? existant.nom : "";
  selConst.value = existant ? existant.signe : "Orion";
  (form.querySelector(`input[name=element][value="${existant ? existant.element : "Feu"}"]`)).checked = true;
  const depart = existant ? existant.stats : { puissance: 7, vitesse: 7, defense: 6, technique: 6, cosmos: 6 };
  for (const [k] of STATS) curseur(k).value = depart[k];
  champTech.value = existant ? existant.techniques[0] : genererTechnique();

  function genererTechnique() {
    const h = (l) => l[Math.floor(Math.random() * l.length)];
    // Parfois le nom de la constellation entre dans la technique
    if (Math.random() < 0.35) return `${h(MOTS_TECHNIQUE.debut)} ${avecPrep(constActuelle()[1], constActuelle()[0])}`;
    return `${h(MOTS_TECHNIQUE.debut)} ${h(MOTS_TECHNIQUE.fin)}`;
  }
  const total = () => STATS.reduce((s, [k]) => s + Number(curseur(k).value), 0);
  const stats = () => Object.fromEntries(STATS.map(([k]) => [k, Number(curseur(k).value)]));

  // Un curseur ne peut pas dépasser le total de points disponible
  zoneStats.addEventListener("input", (e) => {
    const c = e.target;
    if (total() > POINTS_PERSO) c.value = Number(c.value) - (total() - POINTS_PERSO);
    apercu();
  });
  form.addEventListener("input", (e) => { if (e.target.type !== "range") apercu(); });
  form.addEventListener("change", apercu);
  document.getElementById("perso-generer").addEventListener("click", () => {
    champTech.value = genererTechnique();
    son.jouer("clic");
    apercu();
  });

  // Chevalier d'Or le plus proche en puissance totale
  function plusProche(t) {
    return [...CHEVALIERS].sort((a, b) =>
      Math.abs(Object.values(a.stats).reduce((x, y) => x + y) - t) - Math.abs(Object.values(b.stats).reduce((x, y) => x + y) - t))[0];
  }

  function apercu() {
    for (const [k] of STATS) form.querySelector(`output[for="stat-${k}"]`).textContent = curseur(k).value;
    const reste = POINTS_PERSO - total();
    infoPoints.textContent = reste > 0 ? `· ${reste} point${reste > 1 ? "s" : ""} à répartir` : "· tous les points sont répartis";
    infoPoints.classList.toggle("creer__points--ok", reste === 0);
    const [constellation, prep] = constActuelle();
    const nom = form.nom.value.trim() || "Ton chevalier";
    document.getElementById("apercu-nom").textContent = nom;
    document.getElementById("apercu-alias").textContent = `Chevalier de Bronze ${avecPrep(prep, constellation)} · ${form.element.value}`;
    document.getElementById("apercu-technique").textContent = champTech.value.trim() || "Technique secrète";
    const fictif = { nom, stats: stats() };
    document.getElementById("apercu-radar").innerHTML = radarSVG([{ chevalier: fictif, couleur: "#cd7f32" }], 230);
    const proche = plusProche(total());
    document.getElementById("apercu-comparaison").textContent =
      `Avec ${total()} points de cosmos, tu es encore loin de ${proche.nom} (${Object.values(proche.stats).reduce((a, b) => a + b)}). Mais un Bronze peut toujours créer un miracle…`;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nom = form.nom.value.trim();
    const technique = champTech.value.trim();
    if (!nom) { erreur.textContent = "Ton chevalier a besoin d'un nom."; form.nom.focus(); return; }
    if (!technique) { erreur.textContent = "Invente une technique (ou lance le dé)."; champTech.focus(); return; }
    erreur.textContent = "";
    const donnees = { nom, constellation: selConst.value, element: form.element.value, technique, stats: stats() };
    try { localStorage.setItem("chevalier-perso", JSON.stringify(donnees)); } catch { /* stockage refusé */ }
    son.jouer("victoire");
    trophees.debloquer("createur");
    notifier(`✦  ${nom} a revêtu son armure !`);
    document.getElementById("apercu-actions").hidden = false;
    document.getElementById("apercu-rang").textContent = "Chevalier de Bronze · enregistré";
  });

  document.getElementById("apercu-carte").addEventListener("click", () => {
    const p = lirePerso();
    if (p) telechargerCarte(p);
  });
  if (existant) document.getElementById("apercu-actions").hidden = false;
  apercu();
}

document.addEventListener("DOMContentLoaded", creerChevalier);
