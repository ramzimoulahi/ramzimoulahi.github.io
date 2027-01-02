(function () {
  var EMAIL = "rmoulahi@immac.fr";
  var YOUTUBE = "https://www.youtube.com/@rmoulahi";
  var TIKTOK = "https://www.tiktok.com/@rmoulahi";
  var page = document.body.dataset.page || "";

  var iconeYoutube = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="4.5" width="22" height="15" rx="4.5" fill="#ff0000"/><path d="M10 8.7v6.6l5.6-3.3z" fill="#fff"/></svg>';
  var iconeTiktok = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>';
  var reseaux =
    '<a class="reseau" href="' + YOUTUBE + '" target="_blank" rel="noopener" aria-label="Chaîne YouTube RM MathSciences">' + iconeYoutube + "<span>YouTube</span></a>" +
    '<a class="reseau" href="' + TIKTOK + '" target="_blank" rel="noopener" aria-label="TikTok @rmoulahi">' + iconeTiktok + "<span>TikTok</span></a>";

  // Boutons réseaux sociaux dans les pages (<div class="reseaux" data-reseaux>)
  document.querySelectorAll("[data-reseaux]").forEach(function (el) { el.innerHTML = reseaux; });

  var logoSvg =
    '<svg viewBox="0 0 64 64" aria-hidden="true">' +
    '<path d="M32 10 4 24l28 14 28-14z" fill="#0b2a6f"/>' +
    '<path d="M16 31v12c0 4 7 9 16 9s16-5 16-9V31l-16 8z" fill="#1d4ed8"/>' +
    '<path d="M56 26v16" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>' +
    "</svg>";

  var niveaux = [
    ["cap", "CAP"],
    ["seconde", "2nde Bac Pro"],
    ["premiere", "1ère Bac Pro"],
    ["terminale", "Terminale Bac Pro"]
  ];

  function lien(id, href, texte, extra) {
    var courant = id === page || (id === "cours" && page.indexOf("niveau-") === 0);
    return '<a href="' + href + '"' + (courant ? ' aria-current="page"' : "") + ">" + texte + "</a>" + (extra || "");
  }

  var sousMenu = '<ul class="sous-menu">' + niveaux.map(function (n) {
    return '<li><a href="niveau-' + n[0] + '.html">' + n[1] + "</a></li>";
  }).join("") + "</ul>";

  var entete = document.getElementById("entete");
  if (entete) {
    entete.className = "entete";
    entete.innerHTML =
      '<div class="conteneur">' +
      '<a class="logo" href="index.html">' + logoSvg +
      "<span><strong>Ramzi MOULAHI</strong><small>Apprendre · Réussir · Progresser</small></span></a>" +
      '<button class="bouton-menu" aria-label="Ouvrir le menu" aria-expanded="false">☰</button>' +
      '<ul class="menu">' +
      "<li>" + lien("index", "index.html", "Accueil") + "</li>" +
      "<li>" + lien("cours", "cours.html", "Cours ▾", sousMenu) + "</li>" +
      "<li>" + lien("apropos", "apropos.html", "À propos") + "</li>" +
      "<li>" + lien("contact", "contact.html", "Contact") + "</li>" +
      "</ul>" +
      '<a class="btn-contact" href="contact.html">✉ Me contacter</a></div>';
    var bouton = entete.querySelector(".bouton-menu");
    var ul = entete.querySelector(".menu");
    bouton.addEventListener("click", function () {
      var ouvert = ul.classList.toggle("ouvert");
      bouton.setAttribute("aria-expanded", ouvert);
    });
  }

  var pied = document.getElementById("pied");
  if (pied) {
    pied.className = "pied";
    pied.innerHTML =
      '<div class="conteneur">' +
      "<div>© " + new Date().getFullYear() + " Ramzi Moulahi – Professeur de mathématiques et physique-chimie<br>" +
      'Institution Immaculée Conception · <a href="mailto:' + EMAIL + '">' + EMAIL + "</a></div>" +
      '<div class="pied-droite"><div class="reseaux">' + reseaux + '</div><a href="mentions-legales.html">Mentions légales</a></div></div>';
  }

  // Pages de niveau : affichage des chapitres à partir de cours.js (généré depuis le dossier cours/)
  var cle = document.body.dataset.niveau;
  var conteneur = document.getElementById("niveau");
  if (!cle || !conteneur || !window.COURS) return;

  var niveau = window.COURS[cle];
  if (!niveau) return;

  document.title = niveau.titre + " – Cours de maths et sciences – Ramzi Moulahi";
  document.getElementById("niveau-titre").textContent = niveau.titre;
  document.getElementById("niveau-desc").textContent = niveau.description;

  var ICONES = { cours: "📄", exercices: "✏️", quiz: "🎯", corrige: "✅", video: "🎬", simulation: "🧪" };

  function echapper(t) {
    var d = document.createElement("div");
    d.textContent = t;
    return d.innerHTML;
  }

  function afficher(matiere) {
    var m = niveau.matieres[matiere];
    var couleurs = ["#2563eb", "#0d9488", "#16a34a", "#f97316", "#db2777", "#7c3aed", "#1d4ed8", "#4d7c0f", "#d97706"];
    var html = m.chapitres.map(function (c, i) {
      var actifs = c.ressources || [];
      var num = m.numerote ? '<span class="num" style="background:' + couleurs[i % couleurs.length] + '">' + (i + 1) + "</span>" : "";
      var texte = '<span class="texte"><h3>' + echapper(c.titre) + "</h3>" +
        (c.description ? "<p>" + echapper(c.description) + "</p>" : "") + "</span>";
      var classe = "chapitre " + matiere + (m.numerote ? " numerote" : "");
      if (!actifs.length) {
        return '<div class="' + classe + '">' + num + texte + '<span class="bientot">Bientôt disponible</span></div>';
      }
      var liens = actifs.map(function (r) {
        var quiz = r.type === "quiz";
        var externe = quiz ? "" : ' target="_blank" rel="noopener"';
        var href = echapper(r.url).replace(/"/g, "%22");
        return '<a class="lien item' + (quiz ? " quiz" : "") + '" href="' + href + '"' + externe + ">" + (ICONES[r.type] || "") + " " + echapper(r.label) + "</a>";
      }).join("");
      return '<div class="' + classe + ' accordeon">' +
        '<button type="button" class="chap-tete" aria-expanded="false" aria-controls="chap-' + matiere + "-" + i + '">' + num + texte + '<span class="chevron" aria-hidden="true"></span></button>' +
        '<div class="liens liste" id="chap-' + matiere + "-" + i + '" hidden>' + liens + "</div></div>";
    }).join("") || '<p class="bientot">Bientôt disponible</p>';
    document.getElementById("chapitres").innerHTML = html;
    document.querySelectorAll(".chap-tete").forEach(function (b) {
      b.addEventListener("click", function () {
        var ouvert = b.getAttribute("aria-expanded") === "true";
        b.setAttribute("aria-expanded", !ouvert);
        document.getElementById(b.getAttribute("aria-controls")).hidden = ouvert;
        b.parentNode.classList.toggle("ouvert", !ouvert);
      });
    });
    document.querySelectorAll(".onglet").forEach(function (o) {
      o.setAttribute("aria-selected", o.dataset.matiere === matiere);
    });
  }

  document.getElementById("onglets").innerHTML = Object.keys(niveau.matieres).map(function (k) {
    return '<button class="onglet" role="tab" data-matiere="' + k + '">' + niveau.matieres[k].titre + "</button>";
  }).join("");
  document.getElementById("onglets").addEventListener("click", function (e) {
    if (e.target.dataset.matiere) afficher(e.target.dataset.matiere);
  });

  document.getElementById("autres").innerHTML = Object.keys(window.COURS).filter(function (k) { return k !== cle; }).map(function (k) {
    return '<a class="lien" href="niveau-' + k + '.html">' + window.COURS[k].titre + "</a>";
  }).join("");

  afficher(Object.keys(niveau.matieres)[0]);
})();
