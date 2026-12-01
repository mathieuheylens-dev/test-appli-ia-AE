/*
 * Calcul des scores et du profil.
 * Règles (CLAUDE.md, section « Calcul ») :
 *  - score d'une dimension = moyenne de ses questions (1 à 5)
 *  - score d'un axe = moyenne non pondérée de ses 5 dimensions
 *  - indice sur 100 = (score - 1) / 4 x 100
 *  - frontière à 50 sur chaque axe (50 compte comme « haut »)
 *  - goulot = dimension la plus faible, affichée si elle est au moins
 *    0,5 point sous la moyenne de son axe
 */

var PROFILS = {
  maitres: {
    id: "maitres",
    nom: "Maîtres",
    phrase: "Prêts et résilients",
    couleur: "#5AB891",
    description: "Votre organisation avance sur l'IA avec un cadre solide et garde la main sur ses dépendances technologiques. " +
      "L'enjeu est maintenant de passer à l'échelle sans relâcher cette discipline. " +
      "Le principal risque : se reposer sur ses acquis, alors que les technologies et la réglementation évoluent vite."
  },
  accelerateurs: {
    id: "accelerateurs",
    nom: "Accélérateurs exposés",
    phrase: "Prêts, mais dépendants",
    couleur: "#FCC354",
    description: "Votre organisation sait faire avancer l'IA : la stratégie, les cas d'usage et les outils sont en place. " +
      "Mais cette vitesse repose sur des fournisseurs et des technologies que vous ne maîtrisez pas toujours. " +
      "Une hausse de prix, un changement de licence ou une crise géopolitique pourrait remettre en cause vos acquis."
  },
  prudents: {
    id: "prudents",
    nom: "Prudents",
    phrase: "Résilients, pas prêts",
    couleur: "#4A8CCA",
    description: "Votre organisation garde la main sur ses choix technologiques et a anticipé ses dépendances. " +
      "En revanche, l'IA reste peu structurée : stratégie, gouvernance ou passage en production sont encore à construire. " +
      "Le risque est de prendre du retard pendant que d'autres accélèrent."
  },
  exposes: {
    id: "exposes",
    nom: "Exposés",
    phrase: "Ni prêts, ni résilients",
    couleur: "#63238C",
    description: "L'IA n'est pas encore structurée dans votre organisation, et vos dépendances technologiques sont peu maîtrisées. " +
      "C'est une situation fréquente, et un bon point de départ pour fixer des priorités. " +
      "Premiers pas utiles : clarifier qui décide, puis cartographier vos usages d'IA et vos fournisseurs critiques."
  }
};

/* Ordre d'affichage des profils dans les légendes */
var ORDRE_PROFILS = ["maitres", "prudents", "accelerateurs", "exposes"];

var Scoring = (function () {
  // Petite tolérance pour éviter qu'un calcul à virgule (ex. 49,9999999) ne fasse basculer un profil
  var EPSILON = 1e-9;
  var FRONTIERE = 50;
  var ECART_GOULOT = 0.5;

  function moyenne(valeurs) {
    var somme = 0;
    for (var i = 0; i < valeurs.length; i++) somme += valeurs[i];
    return somme / valeurs.length;
  }

  function versIndice(score) {
    return (score - 1) / 4 * 100;
  }

  function profilDepuisIndices(indiceReadiness, indiceResilience) {
    var pret = indiceReadiness >= FRONTIERE - EPSILON;
    var resilient = indiceResilience >= FRONTIERE - EPSILON;
    if (pret && resilient) return "maitres";
    if (pret) return "accelerateurs";
    if (resilient) return "prudents";
    return "exposes";
  }

  /*
   * reponses : objet { R1: 3, R2: 4, ..., X8: 2 } (valeurs de 1 à 5)
   * Renvoie un objet avec les scores de dimensions, d'axes, le profil et le goulot.
   */
  function calculer(reponses) {
    var dimensions = DIMENSIONS.map(function (d) {
      var valeurs = QUESTIONS
        .filter(function (q) { return q.dimension === d.id; })
        .map(function (q) {
          var v = reponses[q.id];
          if (typeof v !== "number" || v < 1 || v > 5) {
            throw new Error("Réponse manquante ou invalide pour " + q.id);
          }
          return v;
        });
      return { id: d.id, nom: d.nom, axe: d.axe, score: moyenne(valeurs) };
    });

    var axes = {};
    Object.keys(AXES).forEach(function (axeId) {
      var scores = dimensions
        .filter(function (d) { return d.axe === axeId; })
        .map(function (d) { return d.score; });
      var score = moyenne(scores);
      axes[axeId] = { score: score, indice: versIndice(score) };
    });

    var profil = profilDepuisIndices(axes.readiness.indice, axes.resilience.indice);

    // Goulot d'étranglement : la dimension la plus faible, tous axes confondus
    var plusFaible = dimensions[0];
    dimensions.forEach(function (d) { if (d.score < plusFaible.score) plusFaible = d; });
    var ecart = axes[plusFaible.axe].score - plusFaible.score;
    var goulot = ecart >= ECART_GOULOT - EPSILON
      ? { id: plusFaible.id, nom: plusFaible.nom, axe: plusFaible.axe, score: plusFaible.score, ecart: ecart }
      : null;

    return { dimensions: dimensions, axes: axes, profil: profil, goulot: goulot };
  }

  /* Indice affiché (entier). Un indice juste sous 50 n'est jamais arrondi à 50, pour rester cohérent avec le profil. */
  function indiceAffiche(indice) {
    var arrondi = Math.round(indice);
    if (indice < FRONTIERE - EPSILON && arrondi >= FRONTIERE) return FRONTIERE - 1;
    return arrondi;
  }

  return {
    calculer: calculer,
    versIndice: versIndice,
    profilDepuisIndices: profilDepuisIndices,
    indiceAffiche: indiceAffiche,
    moyenne: moyenne,
    FRONTIERE: FRONTIERE
  };
})();
