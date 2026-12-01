# Baromètre IA maîtrisée 2027 · MVP

## Contexte

Application web de démonstration pour le baromètre « Take Control / IA maîtrisée 2027 » de Devoteam (Future of AI, avril 2027).
Elle sert à montrer à des clients et prospects comment un dirigeant est positionné sur un quadrant
**Readiness IA × Résilience numérique**, et à visualiser les résultats d'un sondage.

Le porteur du projet débute en développement : explique tes choix simplement, en français, en quelques phrases à la fin de chaque tâche.

## Règles de confidentialité

- **Données fictives dans le code et le dépôt.** Aucune donnée réelle de client, de répondant ou de l'entreprise dans le dépôt. Seule exception : les réponses réelles du diagnostic, envoyées avec le consentement du répondant au Google Sheet du baromètre (voir « Consentement et enregistrement »). Ces données ne doivent jamais être copiées dans le dépôt.
- Ne jamais ajouter dans le code ou le dépôt : budget, planning interne, noms de partenaires ou d'instituts, études concurrentes, noms de clients.
- Pas de clé API ni de secret dans le dépôt.

## Forme technique (MVP)

- Site statique : **HTML + CSS + JavaScript sans framework et sans étape de build**. L'appli doit s'ouvrir par un double-clic sur `index.html`.
- Une bibliothèque de graphiques via CDN est autorisée (par exemple Chart.js) ; le quadrant et la carte de chaleur peuvent être faits en SVG ou HTML/CSS.
- Pas de serveur ni de base de données à nous, pas de compte utilisateur, pas d'appel à une IA. Seul appel réseau autorisé : l'envoi du diagnostic à l'application Web Google Apps Script définie dans `js/config.js`.
- Arborescence cible :
  - `index.html` : accueil avec deux entrées (« Faire le diagnostic », « Voir le baromètre »)
  - `css/style.css`
  - `js/config.js` : adresse de l'application Web Google Apps Script (constante `URL_ENREGISTREMENT`)
  - `js/questions.js` : questions et options (contenu ci-dessous, à reprendre mot pour mot)
  - `js/scoring.js` : calcul des scores et du profil
  - `js/questionnaire.js` : déroulé du questionnaire et restitution
  - `js/dashboard.js` : tableau de bord
  - `js/sondage-fictif.js` : génération des données fictives (graine fixe pour des résultats reproductibles)
- Responsive (lisible sur ordinateur et mobile). Langue : français uniquement.

## Charte graphique (Devoteam 2026)

- Police : **Montserrat** (Google Fonts) : Light pour le texte, Medium pour les titres, SemiBold pour les chiffres.
- Texte : Dark Grey `#3C3C3A` (jamais du noir pur). Fond : blanc.
- Accent : Red Poppy `#F8485E` pour les chiffres clés, boutons principaux, bandeaux et au plus un mot mis en valeur par bloc. Jamais pour le texte courant.
- Fonds et formes uniquement (jamais pour du texte) : Poppy Light `#FCA2AE`, Poppy Lighter `#FDDADE`, Aqua `#D7EBE7`, Beige `#EFEADC`, Light Grey `#EFEEEE`.
- Graphiques et légendes uniquement : Blue Lagoon `#4A8CCA`, Candy `#EC86A3`, Violet `#63238C`, Intense Fire `#FCC354`, Fresh Mint `#5AB891`.
- Couleurs des profils : Maîtres = Fresh Mint, Prudents = Blue Lagoon, Accélérateurs exposés = Intense Fire, Exposés = Violet.
- Style : beaucoup de blanc, texte aligné à gauche, cartes Light Grey aux coins légèrement arrondis, sans ombre, sans dégradé, sans bordure.
- Pied de page : « Devoteam | Building Agents of Change ». Ne pas dessiner de logo.
- Pas de tiret long (—) dans les textes : utiliser virgule, deux-points ou parenthèses.

## Écran 1 · Le diagnostic

1. Première étape : **nom de l'entreprise** du répondant. Champ texte obligatoire, 80 caractères maximum. Le bouton « Suivant » reste désactivé tant que le champ est vide (les espaces seuls comptent comme vide), et un message clair s'affiche si le champ est laissé vide. Le nom reste en mémoire dans la page et s'efface avec « Recommencer » ; il n'est envoyé, avec les réponses, que si le répondant donne son accord à l'étape de consentement.
2. Question préalable : **secteur** du répondant (liste ci-dessous), avec un bouton Retour vers le nom.
3. 16 questions, **une par écran**, avec barre de progression et bouton Retour. Chaque question a 5 réponses (valeur 1 à 5). Afficher les réponses dans l'ordre 1 à 5, sans leur valeur ni leur niveau. La barre de progression compte les deux étapes préalables (nom et secteur) en plus des 16 questions.
4. Consentement (voir « Consentement et enregistrement »), avec un bouton Retour vers la dernière question.
5. Restitution (voir « Calcul » et « Restitution »).

### Axe X · Readiness IA (« Sommes-nous prêts ? »)

Source : AI Maturity Assessment, Quick Scan v1 (8 questions sentinelles), traduit en français.

**R1 · Stratégie** · Quelle place l'IA occupe-t-elle dans la stratégie de votre organisation ?
1. Elle n'y figure pas : l'intérêt repose sur quelques personnes.
2. La direction en parle, mais rien n'est écrit ni relié aux priorités.
3. Une ambition IA est écrite et soutenue par une partie de la direction.
4. Le comité de direction la porte et s'en sert pour orienter les investissements IA.
5. Elle est intégrée au cycle de planification et révisée au fil des évolutions technologiques et réglementaires.

**R2 · Stratégie** · Quand une décision IA exige l'accord des métiers, de l'IT, de la sécurité et du juridique, qui tranche ?
1. Personne clairement : les décisions bloquent ou se prennent localement.
2. Plusieurs instances pensent chacune que c'est leur rôle.
3. Une instance a un mandat défini, mais son autorité n'est pas toujours respectée.
4. Un modèle de décision unique, appliqué partout dans l'organisation.
5. Il fait partie du fonctionnement de l'organisation et évolue avec le portefeuille de projets.

**R3 · Humain** · Si un collaborateur collait demain un contrat client dans un outil d'IA grand public, saurait-il que c'est un problème ?
1. Non, il n'existe aucune consigne.
2. Une politique existe quelque part, mais peu de gens sauraient dire ce qu'elle contient.
3. Des consignes existent et sont obligatoires pour certaines populations.
4. Elles sont comprises et appliquées par tous les collaborateurs concernés.
5. Elles sont mises à jour au fil des outils et de la réglementation, et chacun remonte ses doutes.

**R4 · Produits** · Parmi vos pilotes IA, combien sont aujourd'hui en production ?
1. Aucun, et personne n'a cherché à savoir pourquoi.
2. Quelques-uns, de façon irrégulière : les mêmes blocages reviennent.
3. Il existe un chemin défini vers la production pour les cas d'usage prioritaires.
4. Le passage en production est standardisé entre les équipes.
5. Il est prévisible, et nous en mesurons les délais.

**R5 · Données** · Pour les données dont dépendent vos projets IA : si elles s'avèrent fausses, qui les corrige ?
1. Personne de défini : celui qui s'en aperçoit, ou personne.
2. Certains jeux de données ont un responsable, de manière informelle.
3. Les données clés ont des responsables nommés et une instance de gouvernance.
4. La responsabilité est homogène sur toutes les données utilisées par l'IA.
5. Elle est intégrée et largement automatisée, avec une traçabilité visible.

**R6 · Plateforme et gouvernance** · Si une équipe voulait lancer un nouveau projet IA le mois prochain, que devrait-elle faire ?
1. Improviser : il n'existe aucun environnement validé.
2. Des solutions existent par endroits, montées au cas par cas.
3. Des environnements et des modèles d'architecture validés existent pour les projets prioritaires.
4. Des plateformes prêtes pour l'IA sont disponibles pour toutes les équipes.
5. Nous choisissons où faire tourner chaque projet en arbitrant coût, performance et risque.

**R7 · Plateforme et gouvernance** · Savez-vous combien de systèmes d'IA vous utilisez, et lesquels l'AI Act européen classe à haut risque ?
1. Aucun inventaire, aucune classification.
2. Nous connaissons les obligations, mais rien n'est classifié.
3. La classification est en cours pour les systèmes que nous connaissons.
4. L'inventaire est complet et classifié, avec obligations et responsables attribués.
5. Il est tenu à jour en continu, et l'exposition est chiffrée pour le comité de direction.

**R8 · Plateforme et gouvernance** · Quels outils d'IA sont officiellement autorisés, et lesquels vos équipes utilisent-elles vraiment ?
1. Rien n'est autorisé et nous n'avons aucune visibilité.
2. Une politique existe ; nous soupçonnons des usages non autorisés sans les avoir mesurés.
3. Un catalogue d'outils autorisés existe, et les usages parallèles sont en partie visibles.
4. Les outils autorisés couvrent les besoins courants et sont plus rapides que les contournements.
5. Le catalogue évolue avec la demande : la voie officielle est la plus simple.

### Axe Y · Résilience numérique (« Gardons-nous la main ? »)

Source : Assessment souveraineté et résilience numérique v3 (30 questions), 8 questions retenues.

**X1 · Dépendances** · Dépendez-vous de fournisseurs uniques hors UE pour des services critiques ?
1. Nombreuses dépendances uniques, sans alternative connue.
2. Dépendances identifiées, alternatives non étudiées.
3. Alternatives étudiées pour les dépendances majeures.
4. Alternatives qualifiées et contractualisables pour l'essentiel.
5. Aucune dépendance critique sans alternative viable qualifiée.

**X2 · Dépendances** · Quel est le niveau de maîtrise de votre stack IA (modèles, hébergement, MLOps, gouvernance AI Act) ?
1. API propriétaires non-UE, sans contrôle ni gouvernance.
2. Dépendances majoritairement non-UE, gouvernance embryonnaire.
3. Modèles ouverts ou auditables sur une partie des cas d'usage.
4. Cas d'usage sensibles sur modèles ouverts et infrastructure maîtrisée.
5. Stack IA maîtrisée de bout en bout (modèles, infrastructure, MLOps) et conforme à l'AI Act.

**X3 · Réversibilité** · Disposez-vous de plans de sortie pour vos fournisseurs critiques ?
1. Aucun plan de sortie.
2. Clause de réversibilité contractuelle, sans plan opérationnel.
3. Plans de sortie documentés pour les fournisseurs majeurs.
4. Plans testés partiellement (données, configurations).
5. Plans testés régulièrement, délais et coûts de sortie connus.

**X4 · Réversibilité** · Vos applications et vos données sont-elles portables (standards ouverts, conteneurs, interopérabilité) ?
1. Enfermement total : formats et services propriétaires.
2. Portabilité théorique, jamais vérifiée.
3. Standards ouverts privilégiés sur les nouveaux projets.
4. Architecture majoritairement portable, exceptions documentées.
5. Portabilité démontrée par des tests de migration réels.

**X5 · Coûts** · Que se passe-t-il quand un fournisseur augmente ses prix ou change ses licences ?
1. Nous subissons les hausses, sans aucun levier.
2. Nous mesurons l'impact après coup.
3. Nous suivons les tarifs et ajustons les budgets à l'avance.
4. Nos contrats majeurs contiennent des clauses de plafonnement ou de protection.
5. Nous avons des leviers actifs : clauses, alternatives crédibles, pouvoir de négociation démontré.

**X6 · Coûts** · Avez-vous évalué le coût de sortie de vos fournisseurs critiques ?
1. Jamais évalué.
2. Estimation grossière et ponctuelle.
3. Coût de sortie chiffré pour les fournisseurs majeurs.
4. Chiffrage à jour, intégré aux décisions d'engagement.
5. Chiffré, provisionné et réévalué régulièrement.

**X7 · Choc fournisseur** · Si un fournisseur critique était coupé demain (sanctions, arrêt du support, crise géopolitique), que se passerait-il ?
1. Arrêt immédiat des services critiques.
2. Arrêt probable, avec un délai de réaction limité.
3. Continuité temporaire possible (contrats, stocks, licences perpétuelles).
4. Capacité à basculer vers des alternatives ou à internaliser.
5. Autonomie et continuité complètes sur les fonctions vitales.

**X8 · Compétences** · Disposez-vous des compétences sur les technologies alternatives souveraines (en interne, chez vos prestataires, sur le marché) ?
1. Compétences inexistantes.
2. Compétences rares, non organisées.
3. Noyau de compétences identifié, en interne ou chez un partenaire.
4. Filière de compétences établie, avec un plan de formation.
5. Filière pérenne, gestion des compétences intégrant la souveraineté, écosystème de partenaires.

## Calcul

- Score d'une dimension = moyenne de ses questions (1 à 5).
- Score d'un axe = moyenne **non pondérée** de ses dimensions (5 dimensions par axe : Readiness = Stratégie, Humain, Produits, Données, Plateforme et gouvernance ; Résilience = Dépendances, Réversibilité, Coûts, Choc fournisseur, Compétences).
- Indice d'un axe sur 100 = (score − 1) / 4 × 100.
- Frontière du quadrant : 50 sur chaque axe (un indice de 50 compte comme « haut »).
- Profils :
  - **Maîtres** : Readiness ≥ 50 et Résilience ≥ 50 · « Prêts et résilients »
  - **Accélérateurs exposés** : Readiness ≥ 50 et Résilience < 50 · « Prêts, mais dépendants »
  - **Prudents** : Readiness < 50 et Résilience ≥ 50 · « Résilients, pas prêts »
  - **Exposés** : Readiness < 50 et Résilience < 50 · « Ni prêts, ni résilients »
- Goulot d'étranglement : la dimension la plus faible, tous axes confondus. L'afficher si elle est inférieure d'au moins 0,5 point à la moyenne de son axe.

## Consentement et enregistrement

- Juste avant la restitution, une case à cocher obligatoire (non cochée au départ) : « J'accepte que mes réponses et le nom de mon entreprise soient conservés par Devoteam à des fins d'analyse dans le cadre du baromètre. » Le bouton « Voir mes résultats » reste désactivé tant qu'elle n'est pas cochée : pas de résultats sans consentement. La barre de progression affiche « Dernière étape ».
- À la validation, la restitution s'affiche immédiatement et l'envoi part en arrière-plan : `fetch` en POST vers `URL_ENREGISTREMENT`, en `Content-Type: text/plain;charset=utf-8` (requête « simple », sans blocage CORS), avec ce JSON :
  `{ "entreprise", "secteur", "reponses": { "R1": 1-5, …, "X8": 1-5 }, "indice_readiness", "indice_resilience", "profil", "goulot", "consentement": true }`.
  Les indices sont les entiers affichés (sur 100), `profil` et `goulot` sont les noms lisibles (ex. « Accélérateurs exposés », « Données ») ; `goulot` vaut `""` s'il n'y en a pas ; `secteur` est le libellé de la liste.
- Un seul envoi par diagnostic ; « Recommencer » remet le consentement et l'envoi à zéro.
- L'envoi ne bloque jamais le répondant. En cas d'échec (erreur réseau, réponse HTTP non OK ou pas de réponse en 10 secondes), la restitution reste affichée avec un message discret : « Vos résultats n'ont pas pu être enregistrés. »
- Le Google Sheet contient des données réelles et confidentielles : accès restreint, jamais d'export dans le dépôt.

## Restitution

- Titre « Diagnostic de [nom de l'entreprise] ».
- Nom et couleur du profil, avec sa phrase courte et 2 ou 3 phrases de description.
- Le quadrant avec le point du répondant (légendé avec le nom de l'entreprise) et le point moyen de son secteur (données fictives).
- Les deux indices sur 100, et une barre par dimension (10 barres).
- Le goulot d'étranglement, s'il existe.
- Un encadré « Ce que ce diagnostic ne dit pas » : 16 questions déclaratives, rien n'a été vérifié, c'est une indication de où regarder, pas une mesure.
- Boutons « Recommencer » et « Voir le baromètre ».
- Mention : « Avec votre accord, vos réponses et le nom de votre entreprise sont transmis à Devoteam à des fins d'analyse dans le cadre du baromètre. »

## Écran 2 · Le baromètre (données fictives)

Bandeau visible en permanence : « Données fictives à des fins de démonstration ».

- **300 répondants fictifs**, répartis sur les 7 secteurs, chacun avec ses 16 réponses, ses scores et son profil. Prévoir des différences plausibles entre secteurs pour que la lecture soit intéressante.
- Secteurs : Banques / Assurances · Défense / Aéro · Énergies & Utilities · Retail / Luxe · Industrie / Transports · Secteur public · Telco / Médias.
- Contenus :
  1. Chiffres clés : nombre de répondants, part de Maîtres, indice moyen de chaque axe.
  2. Quadrant de tous les répondants (un point par répondant, couleur du profil), avec un filtre par secteur.
  3. Répartition des 4 profils par secteur (barres empilées).
  4. Carte de chaleur **Impact par métier** (faible / moyen / élevé) : lignes = Relation client, Marketing, Finance, Supply chain, Production, RH, Juridique, R&D ; colonnes = Refonte du métier, ROI chiffré, Place des agents IA. Données fictives générées directement.

## Hors périmètre du MVP

Envoi de rapport par e-mail, restitution générée par IA, comptes utilisateurs, autres langues, bloc Impact dans le questionnaire.
