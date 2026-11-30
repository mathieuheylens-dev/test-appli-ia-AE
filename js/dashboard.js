/*
 * Tableau de bord du baromètre (données fictives).
 */

var Dashboard = (function () {
  var dejaAffiche = false;
  var repondants = SondageFictif.repondants;

  function echapper(texte) {
    return String(texte)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function pourcent(part, total) { return total ? Math.round(part / total * 100) : 0; }

  function compterProfils(groupe) {
    var compte = { maitres: 0, prudents: 0, accelerateurs: 0, exposes: 0 };
    groupe.forEach(function (r) { compte[r.profil]++; });
    return compte;
  }

  function legendeProfils() {
    return '<ul class="legende">' + ORDRE_PROFILS.map(function (id) {
      return '<li><span class="pastille" style="background:' + PROFILS[id].couleur + '"></span>' + echapper(PROFILS[id].nom) + '</li>';
    }).join("") + '</ul>';
  }

  function chiffresCles() {
    var total = repondants.length;
    var maitres = compterProfils(repondants).maitres;
    var moyR = Scoring.moyenne(repondants.map(function (r) { return r.scores.axes.readiness.indice; }));
    var moyS = Scoring.moyenne(repondants.map(function (r) { return r.scores.axes.resilience.indice; }));
    function tuile(valeur, libelle) {
      return '<div class="carte tuile"><span class="chiffre-cle">' + valeur + '</span><span class="tuile-libelle">' + libelle + '</span></div>';
    }
    return '<div class="tuiles">' +
      tuile(total, "répondants") +
      tuile(pourcent(maitres, total) + " %", "de Maîtres") +
      tuile(Scoring.indiceAffiche(moyR) + "<small>/100</small>", "indice moyen Readiness IA") +
      tuile(Scoring.indiceAffiche(moyS) + "<small>/100</small>", "indice moyen Résilience numérique") +
      '</div>';
  }

  function dessinerNuage(secteur) {
    var groupe = secteur ? repondants.filter(function (r) { return r.secteur === secteur; }) : repondants;
    Quadrant.dessiner(document.getElementById("quadrant-barometre"), {
      description: "Quadrant de " + groupe.length + " répondants fictifs",
      points: groupe.map(function (r) {
        var p = PROFILS[r.profil];
        return {
          x: r.scores.axes.readiness.indice,
          y: r.scores.axes.resilience.indice,
          couleur: p.couleur,
          rayon: 4.5,
          opacite: 0.75,
          titre: r.secteur + " · " + p.nom + " (Readiness " + Scoring.indiceAffiche(r.scores.axes.readiness.indice) +
            ", Résilience " + Scoring.indiceAffiche(r.scores.axes.resilience.indice) + ")"
        };
      })
    });
    document.getElementById("quadrant-effectif").textContent =
      groupe.length + " répondants" + (secteur ? " · " + secteur : " · tous secteurs");
  }

  function blocQuadrant() {
    var options = '<option value="">Tous les secteurs</option>' + SECTEURS.map(function (s) {
      return '<option value="' + echapper(s) + '">' + echapper(s) + '</option>';
    }).join("");
    return '<section class="carte">' +
      '<div class="entete-bloc"><h2>Où se situent les répondants ?</h2>' +
      '<label class="filtre">Secteur <select id="filtre-secteur">' + options + '</select></label></div>' +
      '<p class="note" id="quadrant-effectif"></p>' +
      '<div id="quadrant-barometre" class="quadrant quadrant-large"></div>' +
      legendeProfils() +
      '</section>';
  }

  function blocRepartition() {
    var lignes = SECTEURS.map(function (s) {
      return { nom: s, groupe: repondants.filter(function (r) { return r.secteur === s; }) };
    });
    lignes.push({ nom: "Ensemble", groupe: repondants, ensemble: true });

    var html = '<section class="carte"><h2>Répartition des profils par secteur</h2>' + legendeProfils() + '<div class="empilees">';
    lignes.forEach(function (l) {
      var compte = compterProfils(l.groupe);
      var total = l.groupe.length;
      html += '<div class="empilee-ligne' + (l.ensemble ? ' empilee-ensemble' : '') + '">' +
        '<span class="empilee-nom">' + echapper(l.nom) + ' <small>(' + total + ')</small></span>' +
        '<span class="empilee-barre">';
      ORDRE_PROFILS.forEach(function (id) {
        var part = compte[id] / total * 100;
        if (part > 0) {
          html += '<span class="empilee-segment" style="width:' + part + '%;background:' + PROFILS[id].couleur + '" title="' +
            echapper(PROFILS[id].nom) + ' : ' + compte[id] + ' (' + Math.round(part) + ' %)"></span>';
        }
      });
      html += '</span><span class="empilee-chiffre"><strong>' + pourcent(compte.maitres, total) + ' %</strong> Maîtres</span></div>';
    });
    html += '</div><p class="note">Survolez une barre pour voir le détail de chaque profil.</p></section>';
    return html;
  }

  function blocImpact() {
    var html = '<section class="carte"><h2>Impact de l\'IA par métier</h2>' +
      '<p class="note">Part des répondants jugeant l\'impact élevé, et niveau qui en découle</p>' +
      '<div class="table-defilante"><table class="chaleur"><thead><tr><th scope="col">Métier</th>';
    SondageFictif.criteresImpact.forEach(function (c) { html += '<th scope="col">' + echapper(c) + '</th>'; });
    html += '</tr></thead><tbody>';
    SondageFictif.impact.forEach(function (ligne) {
      html += '<tr><th scope="row">' + echapper(ligne.metier) + '</th>';
      ligne.cellules.forEach(function (c) {
        var classe = c.niveau === "élevé" ? "eleve" : c.niveau === "moyen" ? "moyen" : "faible";
        html += '<td class="chaleur-' + classe + '"><span class="chaleur-niveau">' + c.niveau + '</span>' +
          '<span class="chaleur-part">' + c.part + ' %</span></td>';
      });
      html += '</tr>';
    });
    html += '</tbody></table></div>' +
      '<ul class="legende"><li><span class="pastille pastille-carree chaleur-faible"></span>Faible (moins de 40 %)</li>' +
      '<li><span class="pastille pastille-carree chaleur-moyen"></span>Moyen (40 à 54 %)</li>' +
      '<li><span class="pastille pastille-carree chaleur-eleve"></span>Élevé (55 % et plus)</li></ul>' +
      '</section>';
    return html;
  }

  function afficher() {
    if (dejaAffiche) return;
    dejaAffiche = true;
    var c = document.getElementById("dashboard");
    c.innerHTML =
      '<h1>Le baromètre IA maîtrisée 2027</h1>' +
      '<p class="chapo">Comment 300 dirigeants (fictifs) se positionnent sur la Readiness IA et la Résilience numérique.</p>' +
      chiffresCles() +
      blocQuadrant() +
      '<div class="grille-barometre">' + blocRepartition() + blocImpact() + '</div>' +
      '<div class="actions"><a class="bouton bouton-principal" href="#diagnostic" data-nouveau-diagnostic>Faire le diagnostic</a></div>';

    dessinerNuage("");
    document.getElementById("filtre-secteur").addEventListener("change", function (e) {
      dessinerNuage(e.target.value);
    });
  }

  return { afficher: afficher };
})();
