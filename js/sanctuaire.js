// ============================================================
//  Carte interactive du Sanctuaire : 12 temples + palais du Grand Pope
//  (utilise CHEVALIERS, symboleTexte, echapper, trophees, son)
// ============================================================

const SVG_NS = "http://www.w3.org/2000/svg";

function el(nom, attributs = {}, parent) {
  const e = document.createElementNS(SVG_NS, nom);
  for (const [k, v] of Object.entries(attributs)) e.setAttribute(k, v);
  if (parent) parent.appendChild(e);
  return e;
}

// Courbe lisse passant par tous les points (Catmull-Rom → Bézier)
function cheminLisse(pts) {
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${c1[0]} ${c1[1]}, ${c2[0]} ${c2[1]}, ${p2[0]} ${p2[1]}`;
  }
  return d;
}

// Un petit temple grec (fronton, 4 colonnes, socle), centré en (0, 0)
function dessinerTemple(g, grand = false) {
  const l = grand ? 120 : 74, h = grand ? 70 : 44;
  // Fond plein : la route ne se voit pas entre les colonnes
  el("rect", { class: "temple__fond", x: -l / 2, y: -h / 2 + 6, width: l, height: h - 6 }, g);
  el("rect", { class: "temple__socle", x: -l / 2 - 6, y: h / 2 - 4, width: l + 12, height: 8, rx: 2 }, g);
  const nb = grand ? 6 : 4;
  for (let i = 0; i < nb; i++) {
    const x = -l / 2 + 6 + (i * (l - 18)) / (nb - 1);
    el("rect", { class: "temple__colonne", x, y: -h / 2 + 8, width: 6, height: h - 12 }, g);
  }
  el("polygon", { class: "temple__fronton", points: `${-l / 2 - 8},${-h / 2 + 8} 0,${-h / 2 - 16} ${l / 2 + 8},${-h / 2 + 8}` }, g);
}

function sanctuaire() {
  const svg = document.getElementById("plan");
  if (!svg) return;
  const info = document.getElementById("info-temple");
  const bouton = document.getElementById("ascension");
  const calme = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Montagne en arrière-plan
  el("polygon", { class: "montagne", points: "0,1040 120,760 230,640 330,330 400,150 470,330 580,600 690,720 800,1040" }, svg);
  el("polygon", { class: "montagne montagne--loin", points: "0,1040 0,820 90,700 180,780 260,600 0,1040" }, svg);
  el("polygon", { class: "montagne montagne--loin", points: "800,1040 800,800 720,690 640,760 560,640 800,1040" }, svg);

  // Positions des temples : un lacet qui monte de bas en haut
  const points = CHEVALIERS.map((_, i) => [i % 2 === 0 ? 260 + (i % 4) * 10 : 540 - (i % 4) * 10, 960 - i * 68]);
  const palais = [400, 120];
  const tousLesPoints = [[400, 1030], ...points, palais];

  const route = el("path", { class: "route", d: cheminLisse(tousLesPoints) }, svg);
  const routeParcourue = el("path", { class: "route route--parcourue", d: route.getAttribute("d") }, svg);
  const longueur = route.getTotalLength();
  routeParcourue.style.strokeDasharray = longueur;
  routeParcourue.style.strokeDashoffset = longueur;

  // Longueur du chemin jusqu'à chaque temple (pour l'animation)
  const etapes = tousLesPoints.slice(1).map((_, i) => {
    const tmp = el("path", { d: cheminLisse(tousLesPoints.slice(0, i + 2)) });
    svg.appendChild(tmp);
    const lg = tmp.getTotalLength();
    tmp.remove();
    return lg;
  });

  const temples = [];

  CHEVALIERS.forEach((c, i) => {
    const [x, y] = points[i];
    const g = el("g", {
      class: "temple",
      transform: `translate(${x} ${y})`,
      tabindex: 0,
      role: "button",
      "aria-label": `Maison ${c.maison}, temple ${c.de} ${c.signe}, gardé par ${c.nom}`,
    }, svg);
    el("circle", { class: "temple__halo", r: 52 }, g);
    dessinerTemple(g);
    const cote = x < 400 ? -1 : 1; // étiquette du côté extérieur
    const txt = el("text", { class: "temple__nom", x: cote * 58, y: -4, "text-anchor": cote < 0 ? "end" : "start" }, g);
    txt.textContent = `${symboleTexte(c.symbole)} ${c.signe}`;
    const sous = el("text", { class: "temple__garde", x: cote * 58, y: 14, "text-anchor": cote < 0 ? "end" : "start" }, g);
    sous.textContent = c.nom;
    const choisir = () => montrer(i);
    g.addEventListener("click", choisir);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choisir(); } });
    temples.push(g);
  });

  // Palais du Grand Pope
  const gp = el("g", { class: "temple temple--palais", transform: `translate(${palais[0]} ${palais[1]})`, tabindex: 0, role: "button", "aria-label": "Palais du Grand Pope" }, svg);
  el("circle", { class: "temple__halo", r: 80 }, gp);
  dessinerTemple(gp, true);
  const tp = el("text", { class: "temple__nom", x: 0, y: -62, "text-anchor": "middle" }, gp);
  tp.textContent = "Palais du Grand Pope";
  gp.addEventListener("click", () => montrer(12));
  gp.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); montrer(12); } });
  temples.push(gp);

  // Point lumineux (le cosmos des Bronzes) qui grimpe
  const cosmos = el("circle", { class: "cosmos", r: 9, cx: 400, cy: 1030 }, svg);

  function montrer(i) {
    temples.forEach((t, j) => t.classList.toggle("temple--actif", j === i));
    if (typeof son !== "undefined") son.jouer("clic");
    if (i === 12) {
      info.innerHTML = `
        <p class="hero__sur-titre">Sommet du Sanctuaire</p>
        <h2>Le Palais du Grand Pope</h2>
        <p>Au bout des douze maisons, Seiya affronte Saga démasqué. La lumière du bouclier d'Athéna, reflétée par la statue de la déesse, retire la flèche d'or juste à temps.</p>
        <p class="centre"><a class="btn" href="chronologie.html">Revivre la bataille</a></p>`;
      return;
    }
    const c = CHEVALIERS[i];
    info.innerHTML = `
      <p class="hero__sur-titre">Maison ${c.maison} / 12 · ${echapper(c.element)}</p>
      <div class="info-temple__titre">
        <span aria-hidden="true">${symboleTexte(c.symbole)}</span>
        <div><h2>${echapper(c.nom)}</h2><p class="detail__alias">${echapper(c.alias)}</p></div>
      </div>
      <p>${echapper(c.combat)}</p>
      <ul class="fiche__tech">${c.techniques.map((t) => `<li class="carte__tech">${echapper(t)}</li>`).join("")}</ul>
      <div class="info-temple__liens">
        <a class="btn" href="index.html#${c.slug}">Voir la fiche</a>
        <a class="btn btn--discret" href="duel.html#${c.slug}">⚔ Duel</a>
      </div>`;
  }

  // Ascension : le cosmos monte, chaque temple s'illumine à son passage
  let animation = null;
  bouton.addEventListener("click", () => {
    cancelAnimationFrame(animation);
    temples.forEach((t) => t.classList.remove("temple--franchi"));
    bouton.disabled = true;
    const duree = calme ? 1 : 14000;
    const debut = performance.now();
    let prochain = 0;

    function image(maintenant) {
      const p = Math.min(1, (maintenant - debut) / duree);
      const d = p * longueur;
      const pt = route.getPointAtLength(d);
      cosmos.setAttribute("cx", pt.x);
      cosmos.setAttribute("cy", pt.y);
      routeParcourue.style.strokeDashoffset = longueur - d;
      while (prochain < etapes.length && d >= etapes[prochain] - 1) {
        temples[prochain].classList.add("temple--franchi");
        montrer(prochain);
        prochain++;
      }
      if (p < 1) {
        animation = requestAnimationFrame(image);
      } else {
        bouton.disabled = false;
        bouton.textContent = "▲ Refaire l'ascension";
        if (typeof trophees !== "undefined") trophees.debloquer("ascension");
      }
    }
    animation = requestAnimationFrame(image);
  });
}

document.addEventListener("DOMContentLoaded", sanctuaire);
