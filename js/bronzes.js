// ============================================================
//  Page des Chevaliers de Bronze
//  (utilise BRONZES, CHEVALIERS, echapper, symboleTexte, trophees, son)
// ============================================================

function pageBronzes() {
  const zone = document.getElementById("bronzes");
  if (!zone) return;

  const lus = () => {
    try { return new Set(JSON.parse(localStorage.getItem("bronzes-lus")) || []); } catch { return new Set(); }
  };

  for (const b of BRONZES) {
    const ors = b.adversaires.map((id) => CHEVALIERS.find((c) => c.id === id));
    const art = document.createElement("details");
    art.className = "bronze";
    art.id = b.id;
    art.innerHTML = `
      <summary>
        <span class="bronze__embleme" aria-hidden="true">${echapper(b.lettre)}</span>
        <span class="bronze__titre">
          <b>${echapper(b.nom)}</b>
          <small>Chevalier de Bronze ${echapper(b.de)}${b.de.endsWith("'") ? "" : " "}${echapper(b.constellation)}</small>
        </span>
        <span class="bronze__ouvrir" aria-hidden="true">+</span>
      </summary>
      <div class="bronze__corps">
        <p>${echapper(b.description)}</p>
        <button class="btn btn--discret bronze__lire" type="button">🔈 Écouter</button>
        <dl class="bronze__infos">
          <div><dt>Maître</dt><dd>${echapper(b.maitre)}</dd></div>
          <div><dt>Entraînement</dt><dd>${echapper(b.lieu)}</dd></div>
        </dl>
        <h4>Techniques</h4>
        <ul class="fiche__tech">${b.techniques.map((t) => `<li class="carte__tech">${echapper(t)}</li>`).join("")}</ul>
        <h4>Face aux Chevaliers d'Or</h4>
        <ul class="bronze__ors">
          ${ors.map((c) => `<li><a href="index.html#${c.slug}"><span aria-hidden="true">${symboleTexte(c.symbole)}</span> ${echapper(c.nom)} <small>${echapper(c.signe)}</small></a></li>`).join("")}
        </ul>
      </div>`;

    const lire = art.querySelector(".bronze__lire");
    if (voixDisponible()) {
      lire.addEventListener("click", () => lireAVoix(
        `${b.nom}, Chevalier de Bronze ${b.de} ${b.constellation}. ${b.description} Son maître : ${b.maitre}.`, lire));
    } else lire.hidden = true;

    art.addEventListener("toggle", () => {
      if (!art.open) return;
      son.jouer("clic");
      history.replaceState(null, "", `#${b.id}`);
      const vus = lus();
      vus.add(b.id);
      try { localStorage.setItem("bronzes-lus", JSON.stringify([...vus])); } catch { /* ignoré */ }
      if (vus.size >= BRONZES.length) trophees.debloquer("cinq-bronzes");
    });
    zone.appendChild(art);
  }

  // ---- Chevaliers d'Argent ----
  const zoneArgent = document.getElementById("argents");
  if (zoneArgent) {
    for (const s of ARGENTS) {
      const art = document.createElement("details");
      art.className = "bronze bronze--argent";
      art.id = s.id;
      const allies = s.liens.map((id) => BRONZES.find((x) => x.id === id));
      art.innerHTML = `
        <summary>
          <span class="bronze__embleme" aria-hidden="true">${echapper(s.lettre)}</span>
          <span class="bronze__titre">
            <b>${echapper(s.nom)}</b>
            <small>Chevalier d'Argent · ${echapper(s.constellation)}</small>
          </span>
          <span class="bronze__ouvrir" aria-hidden="true">+</span>
        </summary>
        <div class="bronze__corps">
          <p>${echapper(s.description)}</p>
          <h4>Techniques</h4>
          <ul class="fiche__tech">${s.techniques.map((t) => `<li class="carte__tech">${echapper(t)}</li>`).join("")}</ul>
          <h4>${echapper(s.lienTexte)}</h4>
          <ul class="bronze__ors">
            ${allies.map((x) => `<li><a href="#${x.id}" data-ouvrir="${x.id}">${echapper(x.nom)} <small>${echapper(x.constellation)}</small></a></li>`).join("")}
          </ul>
        </div>`;
      art.addEventListener("toggle", () => {
        if (!art.open) return;
        son.jouer("clic");
        history.replaceState(null, "", `#${s.id}`);
      });
      zoneArgent.appendChild(art);
    }
  }

  // Lien vers un Bronze depuis une fiche d'Argent : on l'ouvre
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-ouvrir]");
    if (!a) return;
    const cible = document.getElementById(a.dataset.ouvrir);
    if (cible) { e.preventDefault(); cible.open = true; cible.scrollIntoView({ behavior: "smooth", block: "center" }); }
  });

  // Lien direct : bronzes.html#shiryu ouvre la bonne fiche
  const cible = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (cible && cible.classList.contains("bronze")) {
    cible.open = true;
    cible.scrollIntoView({ block: "center" });
  }
}

document.addEventListener("DOMContentLoaded", pageBronzes);
