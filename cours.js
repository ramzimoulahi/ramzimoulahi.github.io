/*
  AJOUTER UN COURS : trouvez le chapitre voulu et ajoutez les liens (entre guillemets).
  Liens possibles : cours, exercices, quiz, corrige, video, simulation
  Exemple :
    { titre: "Suites numériques", cours: "premiere-suites-numeriques-fiche.pdf",
      video: "https://www.youtube.com/watch?v=XXXXXXXX" }
  Les fichiers PDF se déposent à la racine du site (même endroit que index.html).
  Un chapitre sans lien affiche "Bientôt disponible".
*/
window.COURS = {
  cap: {
    titre: "CAP",
    description: "Maths et physique-chimie pour le CAP.",
    matieres: {
      maths: {
        titre: "Mathématiques",
        chapitres: [
          { titre: "Calcul numérique et fractions" },
          { titre: "Proportionnalité et pourcentages" },
          { titre: "Grandeurs et conversions" },
          { titre: "Statistiques" },
          { titre: "Équations du premier degré" },
          { titre: "Fonctions et graphiques" },
          { titre: "Géométrie : Pythagore et Thalès" },
          { titre: "Probabilités" }
        ]
      },
      sciences: {
        titre: "Physique-Chimie",
        chapitres: [
          { titre: "Sécurité au laboratoire et pictogrammes" },
          { titre: "Mélanges et solutions" },
          { titre: "Électricité : circuits simples" },
          { titre: "Mouvement et vitesse" },
          { titre: "Puissance et énergie électrique" },
          { titre: "Acides et bases, pH" },
          { titre: "Transformations chimiques" }
        ]
      }
    }
  },
  seconde: {
    titre: "2nde Bac Pro",
    description: "Maths et physique-chimie pour la classe de seconde professionnelle.",
    matieres: {
      maths: {
        titre: "Mathématiques",
        chapitres: [
          { titre: "Proportionnalité et pourcentages" },
          { titre: "Statistiques à une variable" },
          { titre: "Probabilités" },
          { titre: "Équations du premier degré" },
          { titre: "Notion de fonction" },
          { titre: "Aire et volume" },
          { titre: "Fonction affine" },
          { titre: "Fonctions de référence" }
        ]
      },
      sciences: {
        titre: "Physique-Chimie",
        chapitres: [
          { titre: "Constitution de la matière" },
          { titre: "Signaux et mesures" },
          { titre: "Mouvement et forces" },
          { titre: "Chimie et environnement" }
        ]
      }
    }
  },
  premiere: {
    titre: "1ère Bac Pro",
    description: "Maths et physique-chimie pour la classe de première professionnelle.",
    matieres: {
      maths: {
        titre: "Mathématiques",
        numerote: true,
        chapitres: [
          { titre: "Suites numériques", cours: "premiere-suites-numeriques-fiche.pdf", exercices: "premiere-suites-numeriques-exercices.pdf", quiz: "quiz.html?id=suites" },
          { titre: "Résolution graphique d'équations et d'inéquations" },
          { titre: "Statistiques à deux variables" },
          { titre: "Fonctions polynômes de degré 2 (équations du second degré)", cours: "premiere-polynome-degre-2-fiche.pdf" },
          { titre: "Probabilités" },
          { titre: "Trigonométrie" },
          { titre: "Fonction dérivée et fonction inverse" },
          { titre: "Vecteurs du plan" },
          { titre: "Géométrie dans l'espace" }
        ]
      },
      sciences: {
        titre: "Physique-Chimie",
        chapitres: [
          { titre: "Énergie et puissance" },
          { titre: "Électricité : régime continu et alternatif" },
          { titre: "Solutions et dosages" },
          { titre: "Mécanique" }
        ]
      }
    }
  },
  terminale: {
    titre: "Terminale Bac Pro",
    description: "Maths et physique-chimie pour la préparation du baccalauréat professionnel.",
    matieres: {
      maths: {
        titre: "Mathématiques",
        chapitres: [
          { titre: "Statistiques à deux variables" },
          { titre: "Suites géométriques" },
          { titre: "Probabilités" },
          { titre: "Fonction exponentielle" },
          { titre: "Trigonométrie" },
          { titre: "Logarithme décimal" },
          { titre: "Vecteurs" },
          { titre: "Fonction polynôme de degré 3" },
          { titre: "Révisions et préparation CCF" }
        ]
      },
      sciences: {
        titre: "Physique-Chimie",
        chapitres: [
          { titre: "Ondes et signaux" },
          { titre: "Chimie organique et matériaux" },
          { titre: "Énergie et transition énergétique" },
          { titre: "Révisions bac pro" }
        ]
      }
    }
  }
};
