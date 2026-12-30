/*
  AJOUTER UN QUIZ : copiez un bloc ci-dessous, changez l'identifiant (ex. "polynome"),
  puis dans cours.js ajoutez au chapitre : quiz: "quiz.html?id=polynome".
  Pour chaque question : q (énoncé), choix (liste de réponses), bonne (numéro de la bonne
  réponse dans "choix", en partant de 0), explication (affichée à la fin).
*/
window.QUIZ = {
  suites: {
    titre: "Quiz : les suites arithmétiques",
    classe: "1ère Bac Pro",
    retour: "niveau-premiere.html",
    questions: [
      {
        q: "Laquelle de ces suites est arithmétique ?",
        choix: ["3 ; 6 ; 12 ; 24", "1 ; 4 ; 9 ; 16", "5 ; 9 ; 13 ; 17", "2 ; 3 ; 5 ; 8"],
        bonne: 2,
        explication: "On ajoute toujours 4."
      },
      {
        q: "Quelle est la raison de la suite 20 ; 17 ; 14 ; 11 ?",
        choix: ["3", "−3", "−2", "20"],
        bonne: 1,
        explication: "r = 17 − 20 = −3."
      },
      {
        q: "U₁ = 7 et r = 5. Que vaut U₂ ?",
        choix: ["35", "17", "2", "12"],
        bonne: 3,
        explication: "U₂ = U₁ + r = 7 + 5 = 12."
      },
      {
        q: "Quelle est la formule du terme général d'une suite arithmétique ?",
        choix: ["Uₙ = U₁ + (n − 1) × r", "Uₙ = U₁ + (n + 1) × r", "Uₙ = r + (n − 1) × U₁", "Uₙ = U₁ × (n − 1) × r"],
        bonne: 0,
        explication: "On ajoute (n − 1) fois la raison au premier terme."
      },
      {
        q: "U₁ = 4 et r = 3. Que vaut U₁₀ ?",
        choix: ["34", "30", "31", "43"],
        bonne: 2,
        explication: "U₁₀ = 4 + 9 × 3 = 31."
      },
      {
        q: "Une suite arithmétique de raison r = −2 est :",
        choix: ["croissante", "décroissante", "constante", "d'abord croissante"],
        bonne: 1,
        explication: "La raison est négative."
      },
      {
        q: "Comment représente-t-on graphiquement une suite ?",
        choix: ["par une courbe continue", "par des segments reliés", "par une droite entière", "par des points non reliés"],
        bonne: 3,
        explication: "n est un nombre entier : les points sont isolés."
      },
      {
        q: "Quelle fonction affine est associée à la suite Uₙ = 5 + 2n ?",
        choix: ["f(x) = 5 + 2x", "f(x) = 2 + 5x", "f(x) = 7 + 2x", "f(x) = 5 − 2x"],
        bonne: 0,
        explication: "On remplace n par x."
      },
      {
        q: "U₁ = 2 et U₅ = 18. Que vaut la somme des 5 premiers termes ?",
        choix: ["100", "40", "50", "20"],
        bonne: 2,
        explication: "S₅ = 5 × (2 + 18) / 2 = 50."
      },
      {
        q: "Tom épargne 50 € le 1er mois. Chaque mois, il dépose 10 € de plus que le mois précédent. Combien dépose-t-il le 6e mois ?",
        choix: ["110 €", "100 €", "60 €", "300 €"],
        bonne: 1,
        explication: "U₆ = 50 + 5 × 10 = 100 €."
      }
    ]
  }
};
