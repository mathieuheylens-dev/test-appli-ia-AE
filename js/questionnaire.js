/*
 * Déroulé du questionnaire (nom de l'entreprise, secteur, puis 16 questions, une par écran) et restitution.
 * Le nom et les réponses restent en mémoire dans la page : ils ne sont ni envoyés ni conservés.
 */

var Questionnaire = (function () {
  var etat = { etape: 0, entreprise: "", secteur: null, reponses: {} };
  // etape 0 = nom de l'entreprise ; 1 = choix du secteur ; 2 à 17 = questions ; 18 = restitution
  var TOTAL = QUESTIONS.length;
  var PREALABLES = 2;                 // nombre d'étapes avant la première question
  var LONGUEUR_MAX_NOM = 80;

  function conteneur() { return document.getElementById("diagnostic"); }

  function echapper(texte) {
    return String(texte)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function nombre(x, decimales) {
    return x.toLocaleString("fr-FR", { minimumFractionDigits: decimales, maximumFractionDigits: decimales });
  }

  function nomDimension(id) {
    return DIMENSIONS.filter(function (d) { return d.id === id; })[0].nom;
  }

  function recommencer() {
    etat = { etape: 0, entreprise: "", secteur: null, reponses: {} };
    afficher();
  }

  function allerA(etape) {
    etat.etape = etape;
    afficher();
    window.scrollTo(0, 0);
    var titre = conteneur().querySelector("h1, h2");
    if (titre) titre.focus({ preventScroll: true });
  }

  function barreProgression() {
    // Les étapes préalables (nom, secteur) comptent dans la barre, comme les questions
    var total = PREALABLES + TOTAL;
    var fait = Math.min(etat.etape, total);
    var pourcent = Math.round(fait / total * 100);
    var libelle = etat.etape < PREALABLES ? "Avant de commencer"
      : "Question " + (etat.etape - PREALABLES + 1) + " sur " + TOTAL;
    return '<div class="progression">' +
      '<div class="progression-texte">' + libelle + '</div>' +
      '<div class="progression-barre" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pourcent + '">' +
      '<div class="progression-remplie" style="width:' + pourcent + '%"></div></div></div>';
  }

  function ecranEntreprise() {
    var html = barreProgression() +
      '<h1 class="question-titre" tabindex="-1">Quel est le nom de votre entreprise ?</h1>' +
      '<p class="question-aide">Il sert uniquement à personnaliser votre restitution. Il n\'est ni enregistré ni envoyé.</p>' +
      '<form class="formulaire-entreprise" novalidate>' +
        '<label class="champ-libelle" for="champ-entreprise">Nom de l\'entreprise</label>' +
        '<input type="text" id="champ-entreprise" class="champ-texte" maxlength="' + LONGUEUR_MAX_NOM + '"' +
          ' autocomplete="organization" required aria-describedby="entreprise-aide entreprise-erreur"' +
          ' value="' + echapper(etat.entreprise) + '">' +
        '<p id="entreprise-aide" class="champ-aide">' + LONGUEUR_MAX_NOM + ' caractères maximum.</p>' +
        '<p id="entreprise-erreur" class="champ-erreur" role="alert" hidden>' +
          'Merci d\'indiquer le nom de votre entreprise pour continuer.</p>' +
        '<div class="navigation-question navigation-double">' +
          '<a class="bouton bouton-secondaire" href="#accueil">Retour à l\'accueil</a>' +
          '<button type="submit" class="bouton bouton-principal">Suivant</button>' +
        '</div>' +
      '</form>';
    conteneur().innerHTML = html;

    var champ = document.getElementById("champ-entreprise");
    var erreur = document.getElementById("entreprise-erreur");
    var suivant = conteneur().querySelector('button[type="submit"]');
    var dejaTouche = false;   // on n'affiche le message qu'après une première interaction

    function nomSaisi() { return champ.value.trim(); }
    function mettreAJour() {
      var vide = nomSaisi() === "";
      suivant.disabled = vide;
      erreur.hidden = !(vide && dejaTouche);
      champ.setAttribute("aria-invalid", vide && dejaTouche ? "true" : "false");
    }

    champ.addEventListener("input", function () {
      if (champ.value !== "") dejaTouche = true;
      mettreAJour();
    });
    champ.addEventListener("blur", function () { dejaTouche = true; mettreAJour(); });
    conteneur().querySelector("form").addEventListener("submit", function (e) {
      e.preventDefault();
      dejaTouche = true;
      if (nomSaisi() === "") { mettreAJour(); champ.focus(); return; }
      etat.entreprise = nomSaisi().slice(0, LONGUEUR_MAX_NOM);
      allerA(1);
    });
    mettreAJour();
  }

  function ecranSecteur() {
    var html = barreProgression() +
      '<h1 class="question-titre" tabindex="-1">Dans quel secteur travaillez-vous ?</h1>' +
      '<p class="question-aide">Votre secteur sert uniquement à vous comparer à la moyenne fictive de votre secteur.</p>' +
      '<div class="options">';
    SECTEURS.forEach(function (s, i) {
      var choisi = etat.secteur === s ? " option-choisie" : "";
      html += '<button type="button" class="option' + choisi + '" data-secteur="' + i + '">' + echapper(s) + '</button>';
    });
    html += '</div><div class="navigation-question">' +
      '<button type="button" class="bouton bouton-secondaire" data-action="retour">Retour</button></div>';
    conteneur().innerHTML = html;
    conteneur().querySelectorAll("[data-secteur]").forEach(function (b) {
      b.addEventListener("click", function () {
        etat.secteur = SECTEURS[Number(b.getAttribute("data-secteur"))];
        allerA(PREALABLES);
      });
    });
    conteneur().querySelector('[data-action="retour"]').addEventListener("click", function () {
      allerA(0);
    });
  }

  function ecranQuestion() {
    var q = QUESTIONS[etat.etape - PREALABLES];
    var axe = AXES[DIMENSIONS.filter(function (d) { return d.id === q.dimension; })[0].axe];
    var html = barreProgression() +
      '<p class="question-rubrique">' + echapper(axe.nom) + ' · ' + echapper(nomDimension(q.dimension)) + '</p>' +
      '<h1 class="question-titre" tabindex="-1">' + echapper(q.texte) + '</h1>' +
      '<div class="options">';
    q.options.forEach(function (texte, i) {
      var valeur = i + 1;
      var choisi = etat.reponses[q.id] === valeur ? " option-choisie" : "";
      html += '<button type="button" class="option' + choisi + '" data-valeur="' + valeur + '">' + echapper(texte) + '</button>';
    });
    html += '</div><div class="navigation-question">' +
      '<button type="button" class="bouton bouton-secondaire" data-action="retour">Retour</button></div>';
    conteneur().innerHTML = html;

    conteneur().querySelectorAll("[data-valeur]").forEach(function (b) {
      b.addEventListener("click", function () {
        etat.reponses[q.id] = Number(b.getAttribute("data-valeur"));
        allerA(etat.etape + 1);
      });
    });
    conteneur().querySelector('[data-action="retour"]').addEventListener("click", function () {
      allerA(etat.etape - 1);
    });
  }

  function ecranRestitution() {
    var r = Scoring.calculer(etat.reponses);
    var profil = PROFILS[r.profil];
    var secteur = SondageFictif.moyenneSecteur(etat.secteur);
    var iR = Scoring.indiceAffiche(r.axes.readiness.indice);
    var iS = Scoring.indiceAffiche(r.axes.resilience.indice);

    var barres = "";
    ["readiness", "resilience"].forEach(function (axeId) {
      barres += '<h3 class="barres-titre">' + echapper(AXES[axeId].nom) + '</h3>';
      r.dimensions.filter(function (d) { return d.axe === axeId; }).forEach(function (d) {
        var estGoulot = r.goulot && r.goulot.id === d.id;
        var largeur = (d.score - 1) / 4 * 100;
        barres += '<div class="barre-ligne">' +
          '<span class="barre-nom">' + echapper(d.nom) + '</span>' +
          '<span class="barre-piste"><span class="barre-valeur barre-' + axeId + (estGoulot ? ' barre-goulot' : '') +
          '" style="width:' + Math.max(largeur, 1.5) + '%"></span></span>' +
          '<span class="barre-chiffre">' + nombre(d.score, 1) + '</span></div>';
      });
    });

    var goulot = "";
    if (r.goulot) {
      goulot = '<section class="carte carte-goulot">' +
        '<h2>Goulot d\'étranglement : <span class="accent">' + echapper(r.goulot.nom) + '</span></h2>' +
        '<p>C\'est votre dimension la plus faible (' + nombre(r.goulot.score, 1) + ' sur 5), ' +
        nombre(r.goulot.ecart, 1) + ' point sous la moyenne de l\'axe ' + echapper(AXES[r.goulot.axe].nom) +
        '. C\'est probablement le premier sujet à regarder.</p></section>';
    }

    var html =
      '<h1 class="titre-diagnostic" tabindex="-1">Diagnostic de ' + echapper(etat.entreprise) + '</h1>' +
      '<section class="carte carte-profil">' +
        '<p class="surtitre">Votre profil</p>' +
        '<h2><span class="pastille pastille-grande" style="background:' + profil.couleur + '"></span>' + echapper(profil.nom) + '</h2>' +
        '<p class="profil-phrase">« ' + echapper(profil.phrase) + ' »</p>' +
        '<p>' + echapper(profil.description) + '</p>' +
      '</section>' +

      '<div class="grille-restitution">' +
        '<section class="carte">' +
          '<h2>Votre position</h2>' +
          '<div id="quadrant-diagnostic" class="quadrant"></div>' +
          '<ul class="legende">' +
            '<li><span class="pastille" style="background:' + profil.couleur + '"></span>' + echapper(etat.entreprise) + '</li>' +
            '<li><span class="pastille pastille-losange"></span>Moyenne ' + echapper(etat.secteur) + ' (données fictives)</li>' +
          '</ul>' +
        '</section>' +
        '<section class="carte">' +
          '<h2>Vos indices</h2>' +
          '<div class="indices">' +
            '<div class="indice"><span class="chiffre-cle">' + iR + '</span><span class="indice-sur">/100</span>' +
              '<span class="indice-nom">Readiness IA</span></div>' +
            '<div class="indice"><span class="chiffre-cle">' + iS + '</span><span class="indice-sur">/100</span>' +
              '<span class="indice-nom">Résilience numérique</span></div>' +
          '</div>' +
          '<p class="note">Score par dimension, de 1 à 5</p>' +
          barres +
        '</section>' +
      '</div>' +

      goulot +

      '<section class="carte carte-limites">' +
        '<h2>Ce que ce diagnostic ne dit pas</h2>' +
        '<p>Ce diagnostic repose sur 16 questions déclaratives : il reflète votre perception, et rien n\'a été vérifié. ' +
        'C\'est une indication sur les endroits où regarder, pas une mesure. ' +
        'Une évaluation complète s\'appuie sur des entretiens, des documents et des preuves.</p>' +
      '</section>' +

      '<p class="note">Vos réponses ne sont envoyées nulle part et ne sont pas conservées : elles disparaissent dès que vous quittez la page.</p>' +

      '<div class="actions">' +
        '<button type="button" class="bouton bouton-principal" data-action="recommencer">Recommencer</button>' +
        '<a class="bouton bouton-secondaire" href="#barometre">Voir le baromètre</a>' +
      '</div>';

    conteneur().innerHTML = html;

    Quadrant.dessiner(document.getElementById("quadrant-diagnostic"), {
      description: "Position de " + etat.entreprise + " : Readiness " + iR + ", Résilience " + iS,
      marqueurs: [
        { x: secteur.readiness, y: secteur.resilience, couleur: "#3C3C3A", forme: "losange", etiquette: "Secteur" },
        { x: r.axes.readiness.indice, y: r.axes.resilience.indice, couleur: profil.couleur, forme: "rond", etiquette: etat.entreprise }
      ]
    });

    conteneur().querySelector('[data-action="recommencer"]').addEventListener("click", function () {
      recommencer();
      window.scrollTo(0, 0);
    });
  }

  function afficher() {
    if (etat.etape === 0) ecranEntreprise();
    else if (etat.etape === 1) ecranSecteur();
    else if (etat.etape < PREALABLES + TOTAL) ecranQuestion();
    else ecranRestitution();
  }

  return { afficher: afficher, recommencer: recommencer };
})();
