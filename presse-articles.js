/* Bande « Ils parlent de Planteshop » (accueil FR et /de).
 *
 * POUR AJOUTER UN ARTICLE : copier un bloc { ... } ci-dessous, le coller EN HAUT
 * de la liste (le plus récent en premier) et changer journal, titre, date
 * (format AAAA-MM-JJ) et lien. Rien d'autre à modifier.
 * Ne pas recopier le texte des articles : seulement leur titre.
 */
var ARTICLES_PRESSE = [
  {
    journal: "ici Belfort-Montbéliard",
    titre: "Antony a créé une application pour mettre en relation les amoureux des végétaux",
    date: "2026-12-17",
    lien: "https://www.ici.fr/emissions/les-comtois-qui-comptent/antony-a-cree-une-application-pour-mettre-en-relation-les-amoureux-des-vegetaux-7760300"
  },
  {
    journal: "Le Trois",
    titre: "Planteshop : une application pour échanger et vendre des plantes",
    date: "2026-12-07",
    lien: "https://letrois.info/societe/planteshop-une-application-pour-echanger-et-vendre-des-plantes/"
  },
  {
    journal: "L'Est Républicain",
    titre: "Il imagine Planteshop, une application pour échanger ses plantes vertes",
    date: "2026-11-27",
    lien: "https://www.estrepublicain.fr/culture-loisirs/2026/11/26/planteshop-la-petite-application-nee-a-villars-le-sec-et-qui-a-conquis-la-france-et-au-dela"
  }
];

(function () {
  var bande = document.querySelector(".bande-presse");
  if (!bande) return;
  var de = bande.getAttribute("data-lang") === "de";
  var mois = de
    ? ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"]
    : ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  var lire = de ? "Artikel lesen →" : "Lire l'article →";

  function dateLisible(iso) {
    var p = iso.split("-");
    var j = parseInt(p[2], 10), m = mois[parseInt(p[1], 10) - 1];
    return de ? j + ". " + m + " " + p[0] : (j === 1 ? "1er" : j) + " " + m + " " + p[0];
  }

  function carte(a, copie) {
    var el = document.createElement("a");
    el.className = "article";
    el.href = a.lien;
    el.target = "_blank";
    el.rel = "noopener";
    if (de) el.hreflang = "fr";
    if (copie) el.tabIndex = -1;
    var j = document.createElement("span"); j.className = "journal"; j.textContent = a.journal;
    var t = document.createElement("span"); t.className = "titre"; t.textContent = "« " + a.titre + " »";
    if (de) t.lang = "fr";
    var d = document.createElement("span"); d.className = "date"; d.textContent = dateLisible(a.date);
    var l = document.createElement("span"); l.className = "lire"; l.textContent = lire;
    el.append(j, t, d, l);
    return el;
  }

  function serie(copie) {
    var s = document.createElement("div");
    s.className = "serie";
    if (copie) s.setAttribute("aria-hidden", "true");
    ARTICLES_PRESSE.forEach(function (a) { s.appendChild(carte(a, copie)); });
    return s;
  }

  // Assez de cartes pour remplir un grand écran (2560 px), puis tout est doublé
  // pour que la boucle CSS tourne sans saut.
  var parMoitie = Math.max(1, Math.ceil(8 / ARTICLES_PRESSE.length));
  var piste = document.createElement("div");
  piste.className = "piste";
  for (var i = 0; i < parMoitie * 2; i++) piste.appendChild(serie(i > 0));
  piste.style.setProperty("--duree", (parMoitie * ARTICLES_PRESSE.length * 9) + "s");

  var cadre = bande.querySelector(".cadre");
  cadre.textContent = "";
  cadre.appendChild(piste);

  // Pause tant que le doigt est posé sur la bande.
  cadre.addEventListener("touchstart", function () { cadre.classList.add("tenu"); }, { passive: true });
  ["touchend", "touchcancel"].forEach(function (e) {
    cadre.addEventListener(e, function () { cadre.classList.remove("tenu"); }, { passive: true });
  });
})();
