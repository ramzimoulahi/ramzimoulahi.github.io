(function () {
  var racine = document.getElementById("quiz");
  var id = new URLSearchParams(location.search).get("id") || "suites";
  var data = window.QUIZ && window.QUIZ[id];
  if (!racine) return;
  if (!data) {
    racine.innerHTML = '<p>Ce quiz est introuvable. <a href="cours.html">Retour aux cours</a></p>';
    return;
  }

  if (data.cle) document.body.dataset.niveau = data.cle;
  document.title = data.titre + " – Ramzi Moulahi";
  document.getElementById("quiz-titre").textContent = data.titre;
  document.getElementById("quiz-classe").textContent = data.classe;
  var lien = document.getElementById("quiz-retour");
  lien.href = data.retour;
  lien.textContent = data.classe;

  var LETTRES = ["A", "B", "C", "D", "E", "F"];
  var essai, index, reponses;

  function echapper(t) {
    var d = document.createElement("div");
    d.textContent = t;
    return d.innerHTML;
  }

  function image(url, alt, classe) {
    return url ? '<img class="quiz-img ' + (classe || "") + '" src="' + echapper(url).replace(/"/g, "%22") + '" alt="' + echapper(alt) + '" loading="lazy">' : "";
  }

  // Contenu d'une réponse : image éventuelle puis texte
  function reponse(q, orig) {
    return image(q.images && q.images[orig], "Réponse " + LETTRES[orig], "reponse") + (q.choix[orig] ? "<span>" + echapper(q.choix[orig]) + "</span>" : "");
  }

  function melanger(tab) {
    var a = tab.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // Chaque essai mélange l'ordre des questions et celui des réponses
  function demarrer() {
    essai = melanger(data.questions).map(function (q) {
      var ordre = melanger(q.choix.map(function (_, i) { return i; }));
      return { q: q, ordre: ordre };
    });
    index = 0;
    reponses = [];
    afficherQuestion();
  }

  function afficherQuestion() {
    var e = essai[index];
    var total = essai.length;
    var choix = e.ordre.map(function (orig, pos) {
      return '<button type="button" data-orig="' + orig + '" aria-pressed="false"><span class="lettre">' +
        LETTRES[pos] + '</span><span class="contenu">' + reponse(e.q, orig) + "</span></button>";
    }).join("");
    racine.innerHTML =
      '<div class="quiz-carte">' +
      '<div class="quiz-info">Question ' + (index + 1) + " / " + total + "</div>" +
      '<div class="quiz-progres" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + index + '"><span style="width:' + (index / total * 100) + '%"></span></div>' +
      '<p class="quiz-question">' + echapper(e.q.q) + "</p>" + image(e.q.image, "Illustration de la question") +
      '<div class="quiz-choix">' + choix + "</div>" +
      '<div class="quiz-actions"><span></span><button class="btn" id="suivant" type="button" disabled>' +
      (index === total - 1 ? "Voir mon score" : "Question suivante →") + "</button></div></div>";

    var suivant = document.getElementById("suivant");
    racine.querySelectorAll(".quiz-choix button").forEach(function (b) {
      b.addEventListener("click", function () {
        racine.querySelectorAll(".quiz-choix button").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        reponses[index] = Number(b.dataset.orig);
        suivant.disabled = false;
      });
    });
    suivant.addEventListener("click", function () {
      index++;
      if (index < total) afficherQuestion(); else afficherScore();
    });
  }

  function afficherScore() {
    var total = essai.length;
    var score = 0;
    essai.forEach(function (e, i) { if (reponses[i] === e.q.bonne) score++; });

    var classe = "rouge", message = "Je revois la fiche mémo";
    if (score >= 8 * total / 10) { classe = "vert"; message = "Acquis"; }
    else if (score >= 5 * total / 10) { classe = "orange"; message = "En cours d'acquisition"; }

    var corrections = essai.map(function (e, i) {
      var juste = reponses[i] === e.q.bonne;
      return '<div class="corr-item' + (juste ? "" : " faux") + '"><h4>' + (juste ? "✅ " : "❌ ") + (i + 1) + ". " + echapper(e.q.q) + "</h4>" +
        '<p>Ta réponse : <span class="' + (juste ? "ok" : "ko") + '">' + reponse(e.q, reponses[i]) + "</span></p>" +
        (juste ? "" : '<p>Bonne réponse : <span class="ok">' + reponse(e.q, e.q.bonne) + "</span></p>") +
        '<p class="expl">💡 ' + echapper(e.q.explication) + "</p>" + image(e.q.imageExplication, "Illustration de l'explication") + "</div>";
    }).join("");

    racine.innerHTML =
      '<div class="quiz-carte">' +
      '<div class="score-bloc"><div class="quiz-info">Mon score</div><div class="grand">' + score + " / " + total + '</div>' +
      '<span class="niveau ' + classe + '">' + message + "</span></div>" +
      '<div class="quiz-actions" style="justify-content:center"><button class="btn" id="rejouer" type="button">🔁 Recommencer le quiz</button>' +
      '<a class="btn fonce" href="' + data.retour + '">Retour aux cours</a></div>' +
      '<h3 style="margin:1.8rem 0 0;color:#0b2a6f">Correction détaillée</h3>' +
      '<div class="correction">' + corrections + "</div></div>";
    document.getElementById("rejouer").addEventListener("click", function () {
      demarrer();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  demarrer();
})();
