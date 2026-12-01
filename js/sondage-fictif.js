/*
 * Génération des données FICTIVES du baromètre.
 * Aucune donnée réelle : tout est tiré au hasard, avec une graine fixe
 * pour que les résultats soient identiques à chaque ouverture de la page.
 */

var SondageFictif = (function () {
  var GRAINE = 2027;

  /* Générateur pseudo-aléatoire « mulberry32 » : même graine = même suite de nombres */
  function creerAleatoire(graine) {
    var a = graine >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  var aleatoire = creerAleatoire(GRAINE);

  /* Tirage selon une loi normale (méthode de Box-Muller) */
  function normale(moyenne, ecartType) {
    var u = 1 - aleatoire();
    var v = aleatoire();
    return moyenne + ecartType * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }

  function borner(x, min, max) { return Math.max(min, Math.min(max, x)); }

  /*
   * Tendance fictive de chaque secteur (sur l'échelle 1 à 5) :
   *  - effectif : nombre de répondants (total = 300)
   *  - r / s : niveau moyen de Readiness / Résilience
   *  - ajustements : écarts propres au secteur sur certaines dimensions
   */
  var PROFILS_SECTEURS = {
    "Banques / Assurances":   { effectif: 52, r: 3.35, s: 2.95, ajustements: { plateforme: 0.3, donnees: 0.2, couts: -0.2 } },
    "Défense / Aéro":         { effectif: 34, r: 2.65, s: 3.55, ajustements: { competences: 0.4, choc: 0.3, produits: -0.3 } },
    "Énergies & Utilities":   { effectif: 40, r: 2.95, s: 3.15, ajustements: { choc: 0.2, humain: -0.2 } },
    "Retail / Luxe":          { effectif: 42, r: 3.25, s: 2.35, ajustements: { produits: 0.3, dependances: -0.3 } },
    "Industrie / Transports": { effectif: 48, r: 2.75, s: 2.70, ajustements: { donnees: -0.2, reversibilite: 0.2 } },
    "Secteur public":         { effectif: 44, r: 2.30, s: 3.00, ajustements: { produits: -0.4, humain: 0.2, dependances: 0.3 } },
    "Telco / Médias":         { effectif: 40, r: 3.45, s: 2.60, ajustements: { plateforme: 0.2, choc: -0.3 } }
  };

  /* Écarts communs à tous les secteurs (ex. les données et les coûts sont souvent plus faibles) */
  var AJUSTEMENTS_COMMUNS = {
    strategie: 0.1, humain: 0.15, produits: -0.1, donnees: -0.3, plateforme: -0.05,
    dependances: 0, reversibilite: -0.15, couts: -0.25, choc: 0.05, competences: -0.2
  };

  function genererRepondants() {
    var liste = [];
    SECTEURS.forEach(function (secteur) {
      var p = PROFILS_SECTEURS[secteur];
      for (var i = 0; i < p.effectif; i++) {
        // Niveau propre au répondant autour de la moyenne du secteur
        var niveau = {
          readiness: normale(p.r, 0.6),
          resilience: normale(p.s, 0.6)
        };
        var reponses = {};
        QUESTIONS.forEach(function (q) {
          var dim = DIMENSIONS.filter(function (d) { return d.id === q.dimension; })[0];
          var base = niveau[dim.axe] + (AJUSTEMENTS_COMMUNS[dim.id] || 0) + (p.ajustements[dim.id] || 0);
          reponses[q.id] = borner(Math.round(normale(base, 0.7)), 1, 5);
        });
        var scores = Scoring.calculer(reponses);
        liste.push({
          id: liste.length + 1,
          secteur: secteur,
          reponses: reponses,
          scores: scores,
          profil: scores.profil
        });
      }
    });
    return liste;
  }

  var METIERS = ["Relation client", "Marketing", "Finance", "Supply chain", "Production", "RH", "Juridique", "R&D"];
  var CRITERES_IMPACT = ["Refonte du métier", "ROI chiffré", "Place des agents IA"];

  /*
   * Carte de chaleur « Impact par métier » : part fictive des répondants
   * jugeant l'impact élevé (en %), puis niveau faible / moyen / élevé.
   */
  var BASE_IMPACT = {
    "Relation client": [72, 64, 78],
    "Marketing":       [66, 52, 60],
    "Finance":         [44, 61, 47],
    "Supply chain":    [50, 58, 55],
    "Production":      [41, 49, 38],
    "RH":              [36, 27, 33],
    "Juridique":       [46, 24, 40],
    "R&D":             [69, 35, 52]
  };

  function niveauImpact(part) {
    if (part >= 55) return "élevé";
    if (part >= 40) return "moyen";
    return "faible";
  }

  function genererImpact() {
    return METIERS.map(function (metier) {
      return {
        metier: metier,
        cellules: CRITERES_IMPACT.map(function (critere, j) {
          var part = Math.round(borner(BASE_IMPACT[metier][j] + normale(0, 4), 5, 95));
          return { critere: critere, part: part, niveau: niveauImpact(part) };
        })
      };
    });
  }

  var repondants = genererRepondants();
  var impact = genererImpact();

  /* Point moyen d'un secteur (moyenne des indices de ses répondants) */
  function moyenneSecteur(secteur) {
    var groupe = repondants.filter(function (r) { return r.secteur === secteur; });
    return {
      readiness: Scoring.moyenne(groupe.map(function (r) { return r.scores.axes.readiness.indice; })),
      resilience: Scoring.moyenne(groupe.map(function (r) { return r.scores.axes.resilience.indice; })),
      effectif: groupe.length
    };
  }

  return {
    repondants: repondants,
    impact: impact,
    metiers: METIERS,
    criteresImpact: CRITERES_IMPACT,
    moyenneSecteur: moyenneSecteur
  };
})();
