// Données des 12 Chevaliers d'Or — partagées par toutes les pages
const CHEVALIERS = [
  {
    id: "belier", origine: "Jamir (Tibet)", lien: "Maître de Kiki",
    stats: { puissance: 7, vitesse: 8, defense: 9, technique: 8, cosmos: 9 },
    maison: 1, signe: "Bélier", de: "du", symbole: "♈", element: "Feu",
    nom: "Mû", alias: "Le forgeron des armures",
    techniques: ["Crystal Wall", "Starlight Extinction", "Stardust Revolution"],
    description: "Dernier héritier du peuple de Mu, il est le seul capable de réparer les armures sacrées. Il vit en retrait à Jamir, loin du Sanctuaire corrompu.",
    combat: "Mû laisse passer les Chevaliers de Bronze sans combattre et répare leurs armures. Il les prévient : les onze maisons suivantes ne seront pas aussi clémentes."
  },
  {
    id: "taureau", origine: "Brésil", lien: "Ami fidèle de Mû",
    stats: { puissance: 10, vitesse: 7, defense: 10, technique: 5, cosmos: 8 },
    maison: 2, signe: "Taureau", de: "du", symbole: "♉", element: "Terre",
    nom: "Aldébaran", alias: "Le colosse",
    techniques: ["Great Horn"],
    description: "Géant à la force colossale, il combat bras croisés et frappe à une vitesse que l'œil ne peut suivre.",
    combat: "Seiya affronte Aldébaran et parvient à briser une corne de son casque. Impressionné par sa volonté, le gardien laisse passer les Bronzes."
  },
  {
    id: "gemeaux", origine: "Grèce", lien: "Frère jumeau de Kanon",
    stats: { puissance: 10, vitesse: 9, defense: 8, technique: 10, cosmos: 10 },
    maison: 3, signe: "Gémeaux", de: "des", symbole: "♊", element: "Air",
    nom: "Saga", alias: "Le dieu et le démon",
    techniques: ["Galaxian Explosion", "Another Dimension", "Genrō Maō Ken"],
    description: "Considéré comme un être d'une bonté divine, Saga porte en lui une seconde personnalité maléfique qui a usurpé le trône du Grand Pope.",
    combat: "Le temple semble vide, mais un labyrinthe d'illusions piège les Bronzes. Hyoga est projeté dans une autre dimension tandis qu'Andromède cherche la sortie."
  },
  {
    id: "cancer", origine: "Italie", lien: null,
    stats: { puissance: 7, vitesse: 8, defense: 6, technique: 7, cosmos: 7 },
    maison: 4, signe: "Cancer", de: "du", symbole: "♋", element: "Eau",
    nom: "Masque de Mort", alias: "Le seigneur des enfers",
    techniques: ["Sekishiki Meikai Ha"],
    description: "Cruel et sans scrupules, il orne les murs de son temple des visages de ses victimes et peut envoyer les âmes au bord du monde des morts.",
    combat: "Shiryu affronte Masque de Mort jusqu'au puits des enfers. L'armure du Cancer, refusant de servir un homme aussi injuste, abandonne son porteur."
  },
  {
    id: "lion", origine: "Grèce", lien: "Frère cadet d’Aiolos",
    stats: { puissance: 9, vitesse: 10, defense: 7, technique: 7, cosmos: 9 },
    maison: 5, signe: "Lion", de: "du", symbole: "♌", element: "Feu",
    nom: "Aiolia", alias: "Le lion loyal",
    techniques: ["Lightning Plasma", "Lightning Bolt"],
    description: "Frère cadet d'Aiolos, longtemps méprisé à cause de la prétendue trahison de son aîné. Droit et fougueux.",
    combat: "Manipulé par le Genrō Maō Ken du Grand Pope, Aiolia attaque Seiya. Le sacrifice de Cassios lui rend sa lucidité."
  },
  {
    id: "vierge", origine: "Inde", lien: null,
    stats: { puissance: 9, vitesse: 8, defense: 9, technique: 10, cosmos: 10 },
    maison: 6, signe: "Vierge", de: "de la", symbole: "♍", element: "Terre",
    nom: "Shaka", alias: "L'homme le plus proche des dieux",
    techniques: ["Tenbu Hōrin", "Tenma Kōfuku", "Rikudō Rinne"],
    description: "Réincarnation de Bouddha, il garde les yeux fermés pour contenir son cosmos. Les ouvrir libère une puissance redoutable.",
    combat: "Shaka écrase les Bronzes jusqu'à l'arrivée d'Ikki du Phénix. Leur duel mène les deux chevaliers au bord de la disparition."
  },
  {
    id: "balance", origine: "Cinq Pics de Rozan (Chine)", lien: "Maître de Shiryu",
    stats: { puissance: 9, vitesse: 8, defense: 9, technique: 9, cosmos: 10 },
    maison: 7, signe: "Balance", de: "de la", symbole: "♎", element: "Air",
    nom: "Dohko", alias: "Le Vieux Maître",
    techniques: ["Rozan Hyaku Ryū Ha", "Les douze armes de la Balance"],
    description: "Maître de Shiryu, il veille depuis plus de deux siècles sur les Cinq Pics de Rozan. Seule son armure peut autoriser l'usage des armes.",
    combat: "Le temple est vide : Hyoga y est retrouvé prisonnier d'un cercueil de glace. Shun l'en libère grâce à son cosmos, au péril de sa vie."
  },
  {
    id: "scorpion", origine: "Grèce", lien: null,
    stats: { puissance: 8, vitesse: 9, defense: 7, technique: 9, cosmos: 8 },
    maison: 8, signe: "Scorpion", de: "du", symbole: "♏", element: "Eau",
    nom: "Milo", alias: "L'aiguille écarlate",
    techniques: ["Scarlet Needle", "Antarès"],
    description: "Fier et honorable, il frappe un à un les quinze points de la constellation du Scorpion : le quinzième, Antarès, est le coup fatal.",
    combat: "Hyoga résiste aux quatorze piqûres de Milo. Touché par sa détermination, Milo lui épargne le coup final et soigne ses blessures."
  },
  {
    id: "sagittaire", origine: "Grèce", lien: "Frère aîné d’Aiolia",
    stats: { puissance: 9, vitesse: 9, defense: 8, technique: 8, cosmos: 9 },
    maison: 9, signe: "Sagittaire", de: "du", symbole: "♐", element: "Feu",
    nom: "Aiolos", alias: "Le héros oublié",
    techniques: ["Atomic Thunderbolt", "La flèche d'or"],
    description: "Accusé de trahison, il est mort treize ans plus tôt en sauvant le bébé Athéna. Son armure a guidé les Bronzes depuis le début.",
    combat: "Pas de combat : les Bronzes découvrent le testament d'Aiolos gravé dans la pierre. « Je vous confie Athéna. »"
  },
  {
    id: "capricorne", origine: "Espagne", lien: null,
    stats: { puissance: 9, vitesse: 9, defense: 7, technique: 8, cosmos: 8 },
    maison: 10, signe: "Capricorne", de: "du", symbole: "♑", element: "Terre",
    nom: "Shura", alias: "Le plus fidèle",
    techniques: ["Excalibur", "Jumping Stone"],
    description: "Son bras droit est une lame capable de tout trancher, Excalibur, héritée selon la légende d'Athéna elle-même.",
    combat: "Shiryu sacrifie tout dans l'Ultime Dragon. Comprenant son erreur, Shura lui confie Excalibur avant de disparaître."
  },
  {
    id: "verseau", origine: "France (formé en Sibérie)", lien: "Maître de Hyoga",
    stats: { puissance: 8, vitesse: 8, defense: 8, technique: 10, cosmos: 9 },
    maison: 11, signe: "Verseau", de: "du", symbole: "♒", element: "Air",
    nom: "Camus", alias: "Le magicien de l'eau et de la glace",
    techniques: ["Diamond Dust", "Aurora Execution", "Freezing Coffin"],
    description: "Maître de Hyoga, d'une froideur absolue en apparence. Il peut atteindre le zéro absolu.",
    combat: "Hyoga dépasse son maître en atteignant à son tour le zéro absolu. Les deux chevaliers tombent ; seul l'élève survivra."
  },
  {
    id: "poissons", origine: "Suède", lien: null,
    stats: { puissance: 7, vitesse: 8, defense: 6, technique: 9, cosmos: 8 },
    maison: 12, signe: "Poissons", de: "des", symbole: "♓", element: "Eau",
    nom: "Aphrodite", alias: "La beauté mortelle",
    techniques: ["Royal Demon Rose", "Piranhan Rose", "Bloody Rose"],
    description: "Le plus beau des Chevaliers d'Or. Un tapis de roses empoisonnées protège l'escalier qui mène au Grand Pope.",
    combat: "Shun affronte Aphrodite et déploie la Tempête Nébulaire. Les deux tombent, mais la route vers le Pope est ouverte."
  }
];

// Les signes du zodiaque sont forcés en texte (pas en emoji)
const symboleTexte = (s) => s + "︎";

// Identifiant lisible pour les liens partageables : « Mû » → mu, « Masque de Mort » → masquedemort
for (const c of CHEVALIERS) {
  c.slug = c.nom.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z]/gi, "").toLowerCase();
}
// Retrouve un chevalier par son nom (slug) ou par son signe (id)
const trouverChevalier = (cle) => {
  const k = decodeURIComponent(cle || "").toLowerCase();
  return CHEVALIERS.find((c) => c.slug === k || c.id === k);
};

// Statistiques de fan (purement indicatives, sur 10)
const STATS = [
  ["puissance", "Puissance"], ["vitesse", "Vitesse"], ["defense", "Défense"],
  ["technique", "Technique"], ["cosmos", "Cosmos"],
];

// Petit utilitaire : échapper du texte avant de l'insérer en HTML
const echapper = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// ---------- Les cinq Chevaliers de Bronze héros de la Bataille du Sanctuaire ----------
const BRONZES = [
  {
    id: "seiya", nom: "Seiya", constellation: "Pégase", de: "de", lettre: "P",
    maitre: "Marin de l'Aigle", lieu: "Le Sanctuaire (Grèce)",
    description: "Têtu, impulsif et increvable, il se relève toujours. Son armure de Pégase et sa loyauté envers Athéna en font le fer de lance des Bronzes.",
    techniques: ["Météores de Pégase (Pegasus Ryū Sei Ken)", "Comète de Pégase (Pegasus Sui Sei Ken)", "Pegasus Rolling Crash"],
    adversaires: ["taureau", "lion", "gemeaux"],
  },
  {
    id: "shiryu", nom: "Shiryu", constellation: "Dragon", de: "du", lettre: "D",
    maitre: "Dohko, le Vieux Maître", lieu: "Les Cinq Pics de Rozan (Chine)",
    description: "Calme et sage, il porte le bouclier le plus solide de tous les Bronzes. Il n'hésite jamais à se sacrifier pour ses amis.",
    techniques: ["Colère du Dragon (Rozan Shō Ryū Ha)", "Ultime Dragon (Rozan Kō Ryū Ha)"],
    adversaires: ["cancer", "capricorne"],
  },
  {
    id: "hyoga", nom: "Hyoga", constellation: "Cygne", de: "du", lettre: "C",
    maitre: "Camus du Verseau (et le Chevalier du Cristal)", lieu: "La Sibérie orientale",
    description: "Froid en apparence, hanté par le souvenir de sa mère, il maîtrise la glace et cherche à atteindre le zéro absolu.",
    techniques: ["Poussière de Diamant (Diamond Dust)", "Tonnerre de l'Aube (Kholodnyi Smerch)", "Exécution de l'Aurore (Aurora Execution)"],
    adversaires: ["scorpion", "verseau"],
  },
  {
    id: "shun", nom: "Shun", constellation: "Andromède", de: "d'", lettre: "A",
    maitre: "Albior de Céphée", lieu: "L'île d'Andromède",
    description: "Le plus doux des Bronzes, qui déteste se battre. Ses chaînes le protègent, mais quand il libère son cosmos, sa puissance est redoutable.",
    techniques: ["Chaîne Nébulaire (Nebula Chain)", "Onde Tonnerre (Thunder Wave)", "Tempête Nébulaire (Nebula Storm)"],
    adversaires: ["poissons"],
  },
  {
    id: "ikki", nom: "Ikki", constellation: "Phénix", de: "du", lettre: "Φ",
    maitre: "Guilty", lieu: "L'île de la Reine Morte",
    description: "Frère aîné de Shun, solitaire et farouche. Comme l'oiseau de légende, il renaît toujours de ses cendres et arrive au moment décisif.",
    techniques: ["Ailes du Phénix (Hō Yoku Ten Shō)", "Illusion du Phénix (Hō Ō Genma Ken)"],
    adversaires: ["vierge"],
  },
];

// ---------- Quelques Chevaliers d'Argent marquants ----------
const ARGENTS = [
  {
    id: "marin", nom: "Marin", constellation: "Aigle", lettre: "A",
    description: "Chevalier d'Argent au visage toujours masqué, comme toutes les femmes chevaliers. Elle a formé Seiya au Sanctuaire et le protège dans l'ombre.",
    techniques: ["Eagle Toe Flash"], liens: ["seiya"], lienTexte: "Maîtresse de Seiya",
  },
  {
    id: "shaina", nom: "Shaina", constellation: "Ophiuchus (le Serpentaire)", lettre: "O",
    description: "Maîtresse de Cassios, elle jure d'abord la perte de Seiya, qui a vu son visage… avant que la haine ne se change en amour.",
    techniques: ["Griffes du Tonnerre (Thunder Claw)"], liens: ["seiya"], lienTexte: "Rivale de Seiya",
  },
  {
    id: "misty", nom: "Misty", constellation: "Lézard", lettre: "L",
    description: "Chevalier d'Argent orgueilleux et obsédé par sa propre beauté, envoyé par le Sanctuaire pour éliminer Seiya.",
    techniques: ["Marble Tripper"], liens: ["seiya"], lienTexte: "Vaincu par Seiya",
  },
  {
    id: "asterion", nom: "Asterion", constellation: "Chiens de Chasse", lettre: "C",
    description: "Il lit dans les pensées de ses adversaires et anticipe chacun de leurs coups. Marin le bat en vidant son esprit de toute intention.",
    techniques: ["Million Ghost Attack"], liens: ["seiya"], lienTexte: "Vaincu par Marin",
  },
  {
    id: "algol", nom: "Algol", constellation: "Persée", lettre: "P",
    description: "Son bouclier de Méduse change en pierre quiconque le regarde. Pour le vaincre, Shiryu se crève les yeux.",
    techniques: ["Bouclier de Méduse", "Ras Al Ghul Gorgonio"], liens: ["shiryu"], lienTexte: "Vaincu par Shiryu",
  },
  {
    id: "orphee", nom: "Orphée", constellation: "Lyre", lettre: "L",
    description: "Considéré comme le plus fort des Chevaliers d'Argent, capable de rivaliser avec un Chevalier d'Or. Il est descendu aux Enfers par amour pour Eurydice.",
    techniques: ["Stringer Nocturne", "Death Trip Serenade"], liens: ["seiya", "shun"], lienTexte: "Allié de Seiya et Shun aux Enfers",
  },
];

// ---------- « Crée ton Chevalier » : constellations disponibles ----------
// [nom, préposition] : la préposition sert à écrire « Chevalier de Bronze du Loup »
const CONSTELLATIONS_PERSO = [
  ["Orion", "d'"], ["Licorne", "de la"], ["Loup", "du"], ["Grande Ourse", "de la"],
  ["Hydre", "de l'"], ["Dauphin", "du"], ["Renard", "du"], ["Lynx", "du"],
  ["Grue", "de la"], ["Colombe", "de la"], ["Paon", "du"], ["Flèche", "de la"],
  ["Cassiopée", "de"], ["Lièvre", "du"], ["Corbeau", "du"], ["Caméléon", "du"],
];
const POINTS_PERSO = 32; // total des statistiques (les Ors en ont de 35 à 47)
const avecPrep = (prep, nom) => (prep.endsWith("'") ? `${prep}${nom}` : `${prep} ${nom}`);
