/*
 * Dessin du quadrant Readiness IA x Résilience numérique, en SVG.
 * Utilisé à la fois par la restitution du diagnostic et par le baromètre.
 */

var Quadrant = (function () {
  var NS = "http://www.w3.org/2000/svg";
  // Zone de tracé dans un repère 0..420 x 0..400
  var G = 52, D = 404, H = 16, B = 360;

  function el(nom, attributs, texte) {
    var n = document.createElementNS(NS, nom);
    Object.keys(attributs || {}).forEach(function (k) { n.setAttribute(k, attributs[k]); });
    if (texte !== undefined) n.textContent = texte;
    return n;
  }

  function raccourcir(texte, max) {
    texte = String(texte);
    return texte.length > max ? texte.slice(0, max - 1).trim() + "…" : texte;
  }

  function px(indice) { return G + (D - G) * indice / 100; }
  function py(indice) { return B - (B - H) * indice / 100; }

  /*
   * options.points : [{ x, y, couleur, rayon, titre, opacite, contour }]
   * options.marqueurs : points mis en avant [{ x, y, couleur, forme: "rond"|"losange", etiquette }]
   * Une étiquette trop longue est raccourcie dans le graphique ; le texte complet reste dans l'infobulle.
   */
  function dessiner(conteneur, options) {
    conteneur.innerHTML = "";
    var svg = el("svg", {
      viewBox: "0 0 420 400",
      role: "img",
      "aria-label": options.description || "Quadrant Readiness IA et Résilience numérique",
      class: "quadrant-svg"
    });

    var milieuX = px(50), milieuY = py(50);
    // Quatre zones grises, séparées par une croix blanche
    [[G, H, milieuX - G, milieuY - H], [milieuX, H, D - milieuX, milieuY - H],
     [G, milieuY, milieuX - G, B - milieuY], [milieuX, milieuY, D - milieuX, B - milieuY]]
      .forEach(function (z) {
        svg.appendChild(el("rect", { x: z[0], y: z[1], width: z[2], height: z[3], fill: "#EFEEEE" }));
      });
    svg.appendChild(el("line", { x1: milieuX, y1: H, x2: milieuX, y2: B, stroke: "#FFFFFF", "stroke-width": 3 }));
    svg.appendChild(el("line", { x1: G, y1: milieuY, x2: D, y2: milieuY, stroke: "#FFFFFF", "stroke-width": 3 }));

    // Noms des zones
    var styleZone = { class: "quadrant-zone" };
    svg.appendChild(el("text", Object.assign({ x: G + 8, y: H + 18 }, styleZone), "Prudents"));
    svg.appendChild(el("text", Object.assign({ x: D - 8, y: H + 18, "text-anchor": "end" }, styleZone), "Maîtres"));
    svg.appendChild(el("text", Object.assign({ x: G + 8, y: B - 10 }, styleZone), "Exposés"));
    svg.appendChild(el("text", Object.assign({ x: D - 8, y: B - 10, "text-anchor": "end" }, styleZone), "Accélérateurs exposés"));

    // Graduations
    [0, 50, 100].forEach(function (v) {
      svg.appendChild(el("text", { x: px(v), y: B + 16, "text-anchor": "middle", class: "quadrant-graduation" }, v));
      svg.appendChild(el("text", { x: G - 8, y: py(v) + 4, "text-anchor": "end", class: "quadrant-graduation" }, v));
    });

    // Titres des axes
    svg.appendChild(el("text", { x: (G + D) / 2, y: B + 36, "text-anchor": "middle", class: "quadrant-axe" }, "Readiness IA →"));
    svg.appendChild(el("text", {
      x: 0, y: 0, "text-anchor": "middle", class: "quadrant-axe",
      transform: "translate(16 " + (H + B) / 2 + ") rotate(-90)"
    }, "Résilience numérique →"));

    // Nuage de points
    (options.points || []).forEach(function (p) {
      var c = el("circle", {
        cx: px(p.x), cy: py(p.y), r: p.rayon || 4,
        fill: p.couleur, "fill-opacity": p.opacite === undefined ? 0.8 : p.opacite
      });
      if (p.titre) c.appendChild(el("title", {}, p.titre));
      svg.appendChild(c);
    });

    // Points mis en avant (répondant, moyenne du secteur)
    (options.marqueurs || []).forEach(function (m) {
      var x = px(m.x), y = py(m.y), forme;
      if (m.forme === "losange") {
        var t = 8;
        forme = el("polygon", {
          points: [x, y - t, x + t, y, x, y + t, x - t, y].join(" "),
          fill: m.couleur, stroke: "#FFFFFF", "stroke-width": 2
        });
      } else {
        forme = el("circle", { cx: x, cy: y, r: 9, fill: m.couleur, stroke: "#FFFFFF", "stroke-width": 3 });
      }
      if (m.etiquette) forme.appendChild(el("title", {}, m.etiquette));
      svg.appendChild(forme);
      if (m.etiquette && m.forme === "losange") {
        // Étiquette au-dessus du losange, pour ne pas chevaucher celle du répondant
        svg.appendChild(el("text", { x: x, y: y - 13, "text-anchor": "middle", class: "quadrant-etiquette" }, m.etiquette));
      } else if (m.etiquette) {
        // Étiquette du côté où il reste le plus de place
        var aDroite = m.x < 50;
        svg.appendChild(el("text", {
          x: aDroite ? x + 14 : x - 14, y: y + 4,
          "text-anchor": aDroite ? "start" : "end", class: "quadrant-etiquette"
        }, raccourcir(m.etiquette, 22)));
      }
    });

    conteneur.appendChild(svg);
  }

  return { dessiner: dessiner };
})();
