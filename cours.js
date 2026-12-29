/*
  AJOUTER UN COURS : trouvez le chapitre voulu et ajoutez les liens (entre guillemets).
  Liens possibles : cours, exercices, corrige, video, simulation
  Exemple :
    { titre: "Proportionnalité", cours: "cap1-proportionnalite-cours.pdf",
      exercices: "cap1-proportionnalite-exercices.pdf",
      video: "https://www.youtube.com/watch?v=XXXXXXXX" }
  Les fichiers PDF se déposent à la racine du site (même endroit que index.html).
  Un chapitre sans lien affiche "Bientôt disponible".
  Les chapitres ci-dessous sont des exemples : modifiez-les selon votre progression.
*/
window.COURS = {
  cap1: {
    titre: "CAP 1ère année",
    description: "Maths et physique-chimie pour la première année de CAP.",
    matieres: {
      maths: {
        titre: "Mathématiques",
        chapitres: [
          { titre: "Calcul numérique et fractions", description: "Opérations, priorités, fractions." },
          { titre: "Proportionnalité et pourcentages", description: "Tableaux, coefficients, remises et augmentations." },
          { titre: "Grandeurs et conversions", description: "Longueurs, aires, volumes, unités." },
          { titre: "Statistiques", description: "Lire et représenter des données, moyenne." }
        ]
      },
      sciences: {
        titre: "Physique-Chimie",
        chapitres: [
          { titre: "Sécurité au laboratoire et pictogrammes", description: "Risques, étiquettes, gestes de sécurité." },
          { titre: "Mélanges et solutions", description: "Dissolution, concentration, dilution." },
          { titre: "Électricité : circuits simples", description: "Tension, intensité, loi d'Ohm." },
          { titre: "Mouvement et vitesse", description: "Vitesse moyenne, unités." }
        ]
      }
    }
  },
  cap2: {
    titre: "CAP 2ème année",
    description: "Maths et physique-chimie pour la deuxième année de CAP, jusqu'à l'examen.",
    matieres: {
      maths: {
        titre: "Mathématiques",
        chapitres: [
          { titre: "Équations du premier degré", description: "Résoudre et modéliser des situations." },
          { titre: "Fonctions et graphiques", description: "Lire, tracer, interpréter." },
          { titre: "Géométrie : Pythagore et Thalès", description: "Calculs de longueurs." },
          { titre: "Probabilités", description: "Expériences aléatoires, fréquences." }
        ]
      },
      sciences: {
        titre: "Physique-Chimie",
        chapitres: [
          { titre: "Puissance et énergie électrique", description: "P = U × I, consommation." },
          { titre: "Acides et bases, pH", description: "Mesure du pH, produits d'entretien." },
          { titre: "Transformations chimiques", description: "Réactifs, produits, équations." },
          { titre: "Révisions examen CAP", description: "Sujets types et méthode." }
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
          { titre: "Nombres et calculs", description: "Puissances, racines, écriture scientifique." },
          { titre: "Statistiques à une variable", description: "Moyenne, médiane, étendue." },
          { titre: "Fonctions affines", description: "Représentation graphique, équation de droite." },
          { titre: "Géométrie plane et dans l'espace", description: "Aires, volumes, solides usuels." }
        ]
      },
      sciences: {
        titre: "Physique-Chimie",
        chapitres: [
          { titre: "Constitution de la matière", description: "Atomes, molécules, ions." },
          { titre: "Signaux et mesures", description: "Signaux électriques et sonores." },
          { titre: "Mouvement et forces", description: "Modélisation, vecteurs force." },
          { titre: "Chimie et environnement", description: "Combustions, pollution, transformations." }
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
        chapitres: [
          { titre: "Suites numériques", description: "Suites arithmétiques et géométriques." },
          { titre: "Second degré", description: "Fonctions du second degré, équations." },
          { titre: "Probabilités", description: "Arbres, probabilités conditionnelles." },
          { titre: "Trigonométrie", description: "Sinus, cosinus, tangente." }
        ]
      },
      sciences: {
        titre: "Physique-Chimie",
        chapitres: [
          { titre: "Énergie et puissance", description: "Rendement, transferts d'énergie." },
          { titre: "Électricité : régime continu et alternatif", description: "Lois, mesures." },
          { titre: "Solutions et dosages", description: "Concentration, titrage." },
          { titre: "Mécanique", description: "Pression, travail, énergie mécanique." }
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
          { titre: "Fonctions exponentielles et logarithmes", description: "Étude et applications." },
          { titre: "Dérivation", description: "Nombre dérivé, variations." },
          { titre: "Statistiques à deux variables", description: "Nuages de points, ajustement." },
          { titre: "Révisions bac pro", description: "Sujets types et méthode." }
        ]
      },
      sciences: {
        titre: "Physique-Chimie",
        chapitres: [
          { titre: "Ondes et signaux", description: "Ondes sonores et lumineuses." },
          { titre: "Chimie organique et matériaux", description: "Familles de composés, polymères." },
          { titre: "Énergie et transition énergétique", description: "Sources, bilans." },
          { titre: "Révisions bac pro", description: "Sujets types et méthode." }
        ]
      }
    }
  }
};
