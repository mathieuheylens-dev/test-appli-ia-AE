/*
 * Contenu du questionnaire : secteurs, dimensions et 16 questions.
 * Les textes sont repris mot pour mot du cahier des charges (CLAUDE.md).
 * Chaque réponse vaut sa position dans la liste (1 à 5).
 */

var SECTEURS = [
  "Banques / Assurances",
  "Défense / Aéro",
  "Énergies & Utilities",
  "Retail / Luxe",
  "Industrie / Transports",
  "Secteur public",
  "Telco / Médias"
];

var AXES = {
  readiness: { id: "readiness", nom: "Readiness IA", question: "Sommes-nous prêts ?" },
  resilience: { id: "resilience", nom: "Résilience numérique", question: "Gardons-nous la main ?" }
};

/* 5 dimensions par axe, dans l'ordre d'affichage */
var DIMENSIONS = [
  { id: "strategie", nom: "Stratégie", axe: "readiness" },
  { id: "humain", nom: "Humain", axe: "readiness" },
  { id: "produits", nom: "Produits", axe: "readiness" },
  { id: "donnees", nom: "Données", axe: "readiness" },
  { id: "plateforme", nom: "Plateforme et gouvernance", axe: "readiness" },
  { id: "dependances", nom: "Dépendances", axe: "resilience" },
  { id: "reversibilite", nom: "Réversibilité", axe: "resilience" },
  { id: "couts", nom: "Coûts", axe: "resilience" },
  { id: "choc", nom: "Choc fournisseur", axe: "resilience" },
  { id: "competences", nom: "Compétences", axe: "resilience" }
];

var QUESTIONS = [
  /* ---------- Axe X · Readiness IA ---------- */
  {
    id: "R1", dimension: "strategie",
    texte: "Quelle place l'IA occupe-t-elle dans la stratégie de votre organisation ?",
    options: [
      "Elle n'y figure pas : l'intérêt repose sur quelques personnes.",
      "La direction en parle, mais rien n'est écrit ni relié aux priorités.",
      "Une ambition IA est écrite et soutenue par une partie de la direction.",
      "Le comité de direction la porte et s'en sert pour orienter les investissements IA.",
      "Elle est intégrée au cycle de planification et révisée au fil des évolutions technologiques et réglementaires."
    ]
  },
  {
    id: "R2", dimension: "strategie",
    texte: "Quand une décision IA exige l'accord des métiers, de l'IT, de la sécurité et du juridique, qui tranche ?",
    options: [
      "Personne clairement : les décisions bloquent ou se prennent localement.",
      "Plusieurs instances pensent chacune que c'est leur rôle.",
      "Une instance a un mandat défini, mais son autorité n'est pas toujours respectée.",
      "Un modèle de décision unique, appliqué partout dans l'organisation.",
      "Il fait partie du fonctionnement de l'organisation et évolue avec le portefeuille de projets."
    ]
  },
  {
    id: "R3", dimension: "humain",
    texte: "Si un collaborateur collait demain un contrat client dans un outil d'IA grand public, saurait-il que c'est un problème ?",
    options: [
      "Non, il n'existe aucune consigne.",
      "Une politique existe quelque part, mais peu de gens sauraient dire ce qu'elle contient.",
      "Des consignes existent et sont obligatoires pour certaines populations.",
      "Elles sont comprises et appliquées par tous les collaborateurs concernés.",
      "Elles sont mises à jour au fil des outils et de la réglementation, et chacun remonte ses doutes."
    ]
  },
  {
    id: "R4", dimension: "produits",
    texte: "Parmi vos pilotes IA, combien sont aujourd'hui en production ?",
    options: [
      "Aucun, et personne n'a cherché à savoir pourquoi.",
      "Quelques-uns, de façon irrégulière : les mêmes blocages reviennent.",
      "Il existe un chemin défini vers la production pour les cas d'usage prioritaires.",
      "Le passage en production est standardisé entre les équipes.",
      "Il est prévisible, et nous en mesurons les délais."
    ]
  },
  {
    id: "R5", dimension: "donnees",
    texte: "Pour les données dont dépendent vos projets IA : si elles s'avèrent fausses, qui les corrige ?",
    options: [
      "Personne de défini : celui qui s'en aperçoit, ou personne.",
      "Certains jeux de données ont un responsable, de manière informelle.",
      "Les données clés ont des responsables nommés et une instance de gouvernance.",
      "La responsabilité est homogène sur toutes les données utilisées par l'IA.",
      "Elle est intégrée et largement automatisée, avec une traçabilité visible."
    ]
  },
  {
    id: "R6", dimension: "plateforme",
    texte: "Si une équipe voulait lancer un nouveau projet IA le mois prochain, que devrait-elle faire ?",
    options: [
      "Improviser : il n'existe aucun environnement validé.",
      "Des solutions existent par endroits, montées au cas par cas.",
      "Des environnements et des modèles d'architecture validés existent pour les projets prioritaires.",
      "Des plateformes prêtes pour l'IA sont disponibles pour toutes les équipes.",
      "Nous choisissons où faire tourner chaque projet en arbitrant coût, performance et risque."
    ]
  },
  {
    id: "R7", dimension: "plateforme",
    texte: "Savez-vous combien de systèmes d'IA vous utilisez, et lesquels l'AI Act européen classe à haut risque ?",
    options: [
      "Aucun inventaire, aucune classification.",
      "Nous connaissons les obligations, mais rien n'est classifié.",
      "La classification est en cours pour les systèmes que nous connaissons.",
      "L'inventaire est complet et classifié, avec obligations et responsables attribués.",
      "Il est tenu à jour en continu, et l'exposition est chiffrée pour le comité de direction."
    ]
  },
  {
    id: "R8", dimension: "plateforme",
    texte: "Quels outils d'IA sont officiellement autorisés, et lesquels vos équipes utilisent-elles vraiment ?",
    options: [
      "Rien n'est autorisé et nous n'avons aucune visibilité.",
      "Une politique existe ; nous soupçonnons des usages non autorisés sans les avoir mesurés.",
      "Un catalogue d'outils autorisés existe, et les usages parallèles sont en partie visibles.",
      "Les outils autorisés couvrent les besoins courants et sont plus rapides que les contournements.",
      "Le catalogue évolue avec la demande : la voie officielle est la plus simple."
    ]
  },

  /* ---------- Axe Y · Résilience numérique ---------- */
  {
    id: "X1", dimension: "dependances",
    texte: "Dépendez-vous de fournisseurs uniques hors UE pour des services critiques ?",
    options: [
      "Nombreuses dépendances uniques, sans alternative connue.",
      "Dépendances identifiées, alternatives non étudiées.",
      "Alternatives étudiées pour les dépendances majeures.",
      "Alternatives qualifiées et contractualisables pour l'essentiel.",
      "Aucune dépendance critique sans alternative viable qualifiée."
    ]
  },
  {
    id: "X2", dimension: "dependances",
    texte: "Quel est le niveau de maîtrise de votre stack IA (modèles, hébergement, MLOps, gouvernance AI Act) ?",
    options: [
      "API propriétaires non-UE, sans contrôle ni gouvernance.",
      "Dépendances majoritairement non-UE, gouvernance embryonnaire.",
      "Modèles ouverts ou auditables sur une partie des cas d'usage.",
      "Cas d'usage sensibles sur modèles ouverts et infrastructure maîtrisée.",
      "Stack IA maîtrisée de bout en bout (modèles, infrastructure, MLOps) et conforme à l'AI Act."
    ]
  },
  {
    id: "X3", dimension: "reversibilite",
    texte: "Disposez-vous de plans de sortie pour vos fournisseurs critiques ?",
    options: [
      "Aucun plan de sortie.",
      "Clause de réversibilité contractuelle, sans plan opérationnel.",
      "Plans de sortie documentés pour les fournisseurs majeurs.",
      "Plans testés partiellement (données, configurations).",
      "Plans testés régulièrement, délais et coûts de sortie connus."
    ]
  },
  {
    id: "X4", dimension: "reversibilite",
    texte: "Vos applications et vos données sont-elles portables (standards ouverts, conteneurs, interopérabilité) ?",
    options: [
      "Enfermement total : formats et services propriétaires.",
      "Portabilité théorique, jamais vérifiée.",
      "Standards ouverts privilégiés sur les nouveaux projets.",
      "Architecture majoritairement portable, exceptions documentées.",
      "Portabilité démontrée par des tests de migration réels."
    ]
  },
  {
    id: "X5", dimension: "couts",
    texte: "Que se passe-t-il quand un fournisseur augmente ses prix ou change ses licences ?",
    options: [
      "Nous subissons les hausses, sans aucun levier.",
      "Nous mesurons l'impact après coup.",
      "Nous suivons les tarifs et ajustons les budgets à l'avance.",
      "Nos contrats majeurs contiennent des clauses de plafonnement ou de protection.",
      "Nous avons des leviers actifs : clauses, alternatives crédibles, pouvoir de négociation démontré."
    ]
  },
  {
    id: "X6", dimension: "couts",
    texte: "Avez-vous évalué le coût de sortie de vos fournisseurs critiques ?",
    options: [
      "Jamais évalué.",
      "Estimation grossière et ponctuelle.",
      "Coût de sortie chiffré pour les fournisseurs majeurs.",
      "Chiffrage à jour, intégré aux décisions d'engagement.",
      "Chiffré, provisionné et réévalué régulièrement."
    ]
  },
  {
    id: "X7", dimension: "choc",
    texte: "Si un fournisseur critique était coupé demain (sanctions, arrêt du support, crise géopolitique), que se passerait-il ?",
    options: [
      "Arrêt immédiat des services critiques.",
      "Arrêt probable, avec un délai de réaction limité.",
      "Continuité temporaire possible (contrats, stocks, licences perpétuelles).",
      "Capacité à basculer vers des alternatives ou à internaliser.",
      "Autonomie et continuité complètes sur les fonctions vitales."
    ]
  },
  {
    id: "X8", dimension: "competences",
    texte: "Disposez-vous des compétences sur les technologies alternatives souveraines (en interne, chez vos prestataires, sur le marché) ?",
    options: [
      "Compétences inexistantes.",
      "Compétences rares, non organisées.",
      "Noyau de compétences identifié, en interne ou chez un partenaire.",
      "Filière de compétences établie, avec un plan de formation.",
      "Filière pérenne, gestion des compétences intégrant la souveraineté, écosystème de partenaires."
    ]
  }
];
